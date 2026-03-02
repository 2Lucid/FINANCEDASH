import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { fetchPricesBatch } from '@/lib/priceService';
import { Asset } from '@/types';

export async function GET() {
    try {
        const supabase = await createClient();
        // 1. Fetch assets from DB
        const { data: assets, error } = await supabase
            .from('assets')
            .select('*');

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        if (!assets || assets.length === 0) {
            return NextResponse.json([]);
        }

        // 2. Fetch prices in batch with smart caching
        const priceRequests = assets.map((asset: Asset) => ({
            identifier: asset.isin,
            cachedPrice: asset.last_price,
            lastUpdate: asset.last_price_update ? new Date(asset.last_price_update) : undefined
        }));

        const priceResults = await fetchPricesBatch(priceRequests);

        // 3. Update prices in database and enrich assets
        const updatePromises: Promise<any>[] = [];
        const enrichedAssets = assets.map((asset: Asset) => {
            const priceResult = priceResults.get(asset.isin);
            const quantity = Number(asset.quantity);
            const averagePrice = Number(asset.average_price);
            const storedCurrentValue = asset.current_value ? Number(asset.current_value) : null;

            let currentPrice: number | null = null;
            let totalValue: number = 0;
            let priceSource: 'yahoo' | 'manual' | 'estimated' | 'cached' = asset.price_source || 'manual';

            if (priceResult?.price && priceResult.price > 0) {
                currentPrice = priceResult.price;
                totalValue = quantity * currentPrice;
                priceSource = priceResult.source === 'fallback' ? 'manual' : priceResult.source;

                // Update database if price is fresh (not from cache)
                if (priceResult.source === 'yahoo' && priceResult.success) {
                    const updatePromise = supabase
                        .from('assets')
                        .update({
                            last_price: currentPrice,
                            last_price_update: new Date().toISOString(),
                            price_source: 'yahoo'
                        })
                        .eq('isin', asset.isin);

                    updatePromises.push(updatePromise as any);
                }
            } else {
                // Fallback: use stored current_value from Linxea file
                currentPrice = asset.last_price || averagePrice;
                totalValue = storedCurrentValue !== null ? storedCurrentValue : (quantity * averagePrice);
            }

            const investedValue = quantity * averagePrice;
            const performance = investedValue > 0 ? ((totalValue - investedValue) / investedValue) * 100 : 0;
            const diff = totalValue - investedValue;

            return {
                ...asset,
                current_price: currentPrice,
                total_value: totalValue,
                performance_percent: performance,
                performance_value: diff,
                price_source: priceSource
            };
        });

        // Execute all database updates
        if (updatePromises.length > 0) {
            await Promise.all(updatePromises);
            console.log(`✅ Updated ${updatePromises.length} prices in database`);
        }

        // 4. Return enriched data
        return NextResponse.json(enrichedAssets);

    } catch (error) {
        console.error('Assets API error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
