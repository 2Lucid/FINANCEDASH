import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

export const dynamic = 'force-dynamic';

interface HistoricalPoint {
    date: string;
    value: number;
    invested: number;
}

export async function GET() {
    try {
        const supabase = await createClient();

        // Fetch all asset classes in parallel
        const [assetsRes, cryptoRes, realEstateRes] = await Promise.all([
            supabase.from('assets').select('*'),
            supabase.from('crypto_assets').select('*').order('purchase_date', { ascending: true }),
            supabase.from('real_estate_assets').select('*')
        ]);

        const assets = assetsRes.data || [];
        const cryptoAssets = cryptoRes.data || [];
        const realEstateAssets = realEstateRes.data || [];

        if (assets.length === 0 && cryptoAssets.length === 0 && realEstateAssets.length === 0) {
            return NextResponse.json([]);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // --- Determine earliest date across all asset classes ---
        const dates: number[] = [];

        // For financial assets, we don't have purchase_date, so use created_at or default to 6 months ago
        if (assets.length > 0) {
            const assetDates = assets
                .map(a => a.created_at ? new Date(a.created_at).getTime() : null)
                .filter((d): d is number => d !== null);
            if (assetDates.length > 0) {
                dates.push(Math.min(...assetDates));
            } else {
                // Default: 6 months ago
                const sixMonthsAgo = new Date();
                sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
                dates.push(sixMonthsAgo.getTime());
            }
        }

        if (cryptoAssets.length > 0) {
            dates.push(
                Math.min(...cryptoAssets.map(a => new Date(a.purchase_date).getTime()))
            );
        }

        if (realEstateAssets.length > 0) {
            dates.push(
                Math.min(...realEstateAssets.map(a => new Date(a.purchase_date).getTime()))
            );
        }

        const earliestDate = new Date(Math.min(...dates));
        earliestDate.setHours(0, 0, 0, 0);

        // --- Fetch historical prices for financial assets (ISIN → Yahoo symbol) ---
        const financialHistoricalPrices = new Map<string, Map<string, number>>();

        for (const asset of assets) {
            try {
                // Search for Yahoo symbol from ISIN
                const searchResult = await yahooFinance.search(asset.isin, {
                    quotesCount: 3,
                    newsCount: 0
                }) as any;

                if (searchResult?.quotes && searchResult.quotes.length > 0) {
                    const symbol = searchResult.quotes[0].symbol;

                    const history = await yahooFinance.historical(symbol, {
                        period1: earliestDate,
                        period2: today,
                        interval: '1d'
                    }) as any[];

                    const priceMap = new Map<string, number>();
                    if (Array.isArray(history)) {
                        for (const entry of history) {
                            const dateStr = new Date(entry.date).toISOString().split('T')[0];
                            priceMap.set(dateStr, entry.close);
                        }
                    }
                    financialHistoricalPrices.set(asset.isin, priceMap);
                } else {
                    console.warn(`⚠️ No Yahoo symbol for ISIN ${asset.isin}`);
                    financialHistoricalPrices.set(asset.isin, new Map());
                }
            } catch (err) {
                console.warn(`Failed to fetch history for ${asset.isin}:`, err);
                financialHistoricalPrices.set(asset.isin, new Map());
            }
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        // --- Fetch historical prices for crypto assets ---
        const uniqueCryptoSymbols = [...new Set(cryptoAssets.map(a => a.symbol))];
        const cryptoHistoricalPrices = new Map<string, Map<string, number>>();

        for (const symbol of uniqueCryptoSymbols) {
            try {
                const history = await yahooFinance.historical(symbol, {
                    period1: earliestDate,
                    period2: today,
                    interval: '1d'
                }) as any[];

                const priceMap = new Map<string, number>();
                if (Array.isArray(history)) {
                    for (const entry of history) {
                        const dateStr = new Date(entry.date).toISOString().split('T')[0];
                        priceMap.set(dateStr, entry.close);
                    }
                }
                cryptoHistoricalPrices.set(symbol, priceMap);
            } catch (err) {
                console.warn(`Failed to fetch crypto history for ${symbol}:`, err);
                cryptoHistoricalPrices.set(symbol, new Map());
            }
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        // --- Build daily timeline ---
        const timeline: HistoricalPoint[] = [];
        const currentDate = new Date(earliestDate);

        // Track last known prices
        const lastKnownFinancialPrice = new Map<string, number>();
        const lastKnownCryptoPrice = new Map<string, number>();

        while (currentDate <= today) {
            const dateStr = currentDate.toISOString().split('T')[0];

            // Update last known financial prices
            for (const asset of assets) {
                const priceMap = financialHistoricalPrices.get(asset.isin);
                const price = priceMap?.get(dateStr);
                if (price !== undefined) {
                    lastKnownFinancialPrice.set(asset.isin, price);
                }
            }

            // Update last known crypto prices
            for (const symbol of uniqueCryptoSymbols) {
                const priceMap = cryptoHistoricalPrices.get(symbol);
                const price = priceMap?.get(dateStr);
                if (price !== undefined) {
                    lastKnownCryptoPrice.set(symbol, price);
                }
            }

            let dayValue = 0;
            let dayInvested = 0;

            // --- Financial assets ---
            for (const asset of assets) {
                const quantity = Number(asset.quantity);
                const averagePrice = Number(asset.average_price);
                const createdAt = new Date(asset.created_at);
                createdAt.setHours(0, 0, 0, 0);

                if (createdAt <= currentDate) {
                    const price = lastKnownFinancialPrice.get(asset.isin);
                    if (price !== undefined) {
                        dayValue += quantity * price;
                    } else {
                        // Fallback: use average_price or current_value
                        dayValue += asset.current_value ? Number(asset.current_value) : quantity * averagePrice;
                    }
                    dayInvested += quantity * averagePrice;
                }
            }

            // --- Crypto assets ---
            for (const asset of cryptoAssets) {
                const purchaseDate = new Date(asset.purchase_date);
                purchaseDate.setHours(0, 0, 0, 0);

                if (purchaseDate <= currentDate) {
                    const quantity = Number(asset.quantity);
                    const purchasePrice = Number(asset.purchase_price);
                    const fees = Number(asset.fees) || 0;
                    const price = lastKnownCryptoPrice.get(asset.symbol);

                    if (price !== undefined) {
                        dayValue += quantity * price;
                    }
                    dayInvested += (quantity * purchasePrice) + fees;
                }
            }

            // --- Real estate assets (linear interpolation) ---
            for (const asset of realEstateAssets) {
                const purchaseDate = new Date(asset.purchase_date);
                purchaseDate.setHours(0, 0, 0, 0);

                if (purchaseDate <= currentDate) {
                    const purchasePrice = Number(asset.purchase_price);
                    const estimatedValue = Number(asset.estimated_value);
                    const totalDays = Math.max(1, (today.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24));
                    const elapsedDays = (currentDate.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24);
                    const progress = Math.min(elapsedDays / totalDays, 1);

                    dayValue += purchasePrice + (estimatedValue - purchasePrice) * progress;
                    dayInvested += purchasePrice;
                }
            }

            if (dayValue > 0 || dayInvested > 0) {
                timeline.push({
                    date: dateStr,
                    value: Math.round(dayValue * 100) / 100,
                    invested: Math.round(dayInvested * 100) / 100
                });
            }

            currentDate.setDate(currentDate.getDate() + 1);
        }

        return NextResponse.json(timeline);

    } catch (error) {
        console.error('Error fetching portfolio history:', error);
        return NextResponse.json({ error: 'Failed to fetch portfolio history' }, { status: 500 });
    }
}
