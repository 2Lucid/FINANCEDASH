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

        const { data: assets, error } = await supabase
            .from('crypto_assets')
            .select('*')
            .order('purchase_date', { ascending: true });

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        if (!assets || assets.length === 0) {
            return NextResponse.json([]);
        }

        // Find earliest purchase date
        const earliestDate = new Date(
            Math.min(...assets.map(a => new Date(a.purchase_date).getTime()))
        );
        // Set to start of day
        earliestDate.setHours(0, 0, 0, 0);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Get unique symbols
        const uniqueSymbols = [...new Set(assets.map(a => a.symbol))];

        // Fetch historical prices for each symbol
        const historicalPrices = new Map<string, Map<string, number>>();

        for (const symbol of uniqueSymbols) {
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
                historicalPrices.set(symbol, priceMap);
            } catch (err) {
                console.warn(`Failed to fetch history for ${symbol}:`, err);
                historicalPrices.set(symbol, new Map());
            }

            // Small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        // Build daily time series
        const timeline: HistoricalPoint[] = [];
        const currentDate = new Date(earliestDate);

        // Track last known prices for filling gaps
        const lastKnownPrice = new Map<string, number>();

        while (currentDate <= today) {
            const dateStr = currentDate.toISOString().split('T')[0];

            // Update last known prices
            for (const symbol of uniqueSymbols) {
                const priceMap = historicalPrices.get(symbol);
                const price = priceMap?.get(dateStr);
                if (price !== undefined) {
                    lastKnownPrice.set(symbol, price);
                }
            }

            // Sum portfolio value for this day
            let dayValue = 0;
            let dayInvested = 0;

            for (const asset of assets) {
                const purchaseDate = new Date(asset.purchase_date);
                purchaseDate.setHours(0, 0, 0, 0);

                // Only count asset if purchased on or before this date
                if (purchaseDate <= currentDate) {
                    const quantity = Number(asset.quantity);
                    const purchasePrice = Number(asset.purchase_price);
                    const fees = Number(asset.fees) || 0;
                    const price = lastKnownPrice.get(asset.symbol);

                    if (price !== undefined) {
                        dayValue += quantity * price;
                    }
                    dayInvested += (quantity * purchasePrice) + fees;
                }
            }

            // Only add point if we have at least one price
            if (dayValue > 0 || dayInvested > 0) {
                timeline.push({
                    date: dateStr,
                    value: Math.round(dayValue * 100) / 100,
                    invested: Math.round(dayInvested * 100) / 100
                });
            }

            // Next day
            currentDate.setDate(currentDate.getDate() + 1);
        }

        return NextResponse.json(timeline);

    } catch (error) {
        console.error('Error fetching crypto history:', error);
        return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 });
    }
}
