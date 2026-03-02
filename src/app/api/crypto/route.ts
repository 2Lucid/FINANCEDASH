import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { fetchPricesBatch } from '@/lib/priceService';

export const dynamic = 'force-dynamic';

// Crypto name mapping for display
const CRYPTO_NAMES: Record<string, string> = {
    'BTC-EUR': 'Bitcoin',
    'ETH-EUR': 'Ethereum',
    'SOL-EUR': 'Solana',
    'ADA-EUR': 'Cardano',
    'DOT-EUR': 'Polkadot',
    'AVAX-EUR': 'Avalanche',
    'MATIC-EUR': 'Polygon',
    'LINK-EUR': 'Chainlink',
    'UNI-EUR': 'Uniswap',
    'ATOM-EUR': 'Cosmos',
    'XRP-EUR': 'Ripple',
    'DOGE-EUR': 'Dogecoin',
    'SHIB-EUR': 'Shiba Inu',
    'LTC-EUR': 'Litecoin',
    'BNB-EUR': 'Binance Coin',
};

function getYahooSymbol(symbol: string): string {
    // If user typed just "BTC", convert to "BTC-EUR"
    const upper = symbol.toUpperCase().trim();
    if (!upper.includes('-')) {
        return `${upper}-EUR`;
    }
    return upper;
}

function getCryptoName(symbol: string): string {
    return CRYPTO_NAMES[symbol] || symbol.replace('-EUR', '');
}

export async function GET() {
    try {
        const supabase = await createClient();
        const { data: assets, error } = await supabase
            .from('crypto_assets')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        if (!assets || assets.length === 0) {
            return NextResponse.json([]);
        }

        // Deduplicate symbols for price fetching
        const uniqueSymbols = [...new Set(assets.map(a => a.symbol))];
        const assetsForPriceFetch = uniqueSymbols.map(symbol => ({
            identifier: symbol,
            isCrypto: true
        }));

        const priceMap = await fetchPricesBatch(assetsForPriceFetch);

        // Enrich assets with price data
        const enrichedAssets = assets.map(asset => {
            const priceData = priceMap.get(asset.symbol);
            const currentPrice = priceData?.success ? priceData.price : null;

            const quantity = Number(asset.quantity);
            const purchasePrice = Number(asset.purchase_price);

            const totalValue = currentPrice ? (currentPrice * quantity) : 0;
            const fees = Number(asset.fees) || 0;
            const totalInvested = (quantity * purchasePrice) + fees;
            const performanceValue = totalValue - totalInvested;
            const performancePercent = totalInvested > 0 ? (performanceValue / totalInvested) * 100 : 0;

            return {
                ...asset,
                name: asset.name || getCryptoName(asset.symbol),
                current_price: currentPrice,
                total_value: totalValue,
                performance_value: performanceValue,
                performance_percent: performancePercent,
                price_source: priceData?.source
            };
        });

        return NextResponse.json(enrichedAssets);

    } catch (error) {
        console.error('Error fetching crypto assets:', error);
        return NextResponse.json({ error: 'Failed to fetch crypto assets' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        const body = await request.json();
        const { symbol, quantity, purchase_price, purchase_date, fees } = body;

        // Basic validation
        if (!symbol || !quantity || !purchase_price) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Format the symbol for Yahoo Finance
        const yahooSymbol = getYahooSymbol(symbol);
        const name = getCryptoName(yahooSymbol);

        const { data, error } = await supabase
            .from('crypto_assets')
            .insert([
                {
                    symbol: yahooSymbol,
                    name,
                    quantity,
                    purchase_price,
                    fees: fees || 0,
                    purchase_date: purchase_date || new Date().toISOString()
                }
            ])
            .select()
            .single();

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error('Error creating crypto asset:', error);
        return NextResponse.json({ error: 'Failed to create crypto asset' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
        }

        const { error } = await supabase
            .from('crypto_assets')
            .delete()
            .eq('id', id);

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Error deleting crypto asset:', error);
        return NextResponse.json({ error: 'Failed to delete crypto asset' }, { status: 500 });
    }
}
