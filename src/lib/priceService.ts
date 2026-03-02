import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

export interface PriceResult {
    price: number | null;
    source: 'yahoo' | 'cached' | 'fallback';
    success: boolean;
}

/**
 * Smart price fetcher with fallback strategies
 */
export async function fetchPrice(identifier: string, cachedPrice?: number, lastUpdate?: Date, isCrypto: boolean = false): Promise<PriceResult> {
    // If we have a recent price (< 4 hours), use it
    if (cachedPrice && lastUpdate) {
        const hoursSinceUpdate = (Date.now() - new Date(lastUpdate).getTime()) / (1000 * 60 * 60);
        if (hoursSinceUpdate < 4) {
            return {
                price: cachedPrice,
                source: 'cached',
                success: true
            };
        }
    }

    // Try Yahoo Finance
    try {
        let symbol = identifier;

        // If not crypto (ISIN), try to find the symbol first
        if (!isCrypto) {
            // For ETFs (usually have ticker symbols), try direct ISIN search
            const searchResult = await yahooFinance.search(identifier, {
                quotesCount: 3,
                newsCount: 0
            }) as any;

            if (searchResult?.quotes && searchResult.quotes.length > 0) {
                symbol = searchResult.quotes[0].symbol;
            } else {
                console.warn(`⚠️ No Yahoo symbol found for ISIN ${identifier}, using fallback price`);
                return {
                    price: cachedPrice || null,
                    source: cachedPrice ? 'fallback' : 'fallback',
                    success: false
                };
            }
        }

        try {
            const quote = await yahooFinance.quote(symbol) as any;
            const price = quote?.regularMarketPrice;

            if (price && price > 0) {
                return {
                    price,
                    source: 'yahoo',
                    success: true
                };
            }
        } catch (quoteError) {
            console.warn(`Quote fetch failed for ${symbol}:`, quoteError);
        }

    } catch (error) {
        console.warn(`Price fetch failed for ${identifier}:`, error);
    }

    // Fallback: use cached price if available
    if (cachedPrice) {
        return {
            price: cachedPrice,
            source: 'fallback',
            success: false
        };
    }

    return {
        price: null,
        source: 'fallback',
        success: false
    };
}

/**
 * Fetch prices for multiple assets in parallel with rate limiting
 */
export async function fetchPricesBatch(
    assets: Array<{ identifier: string; cachedPrice?: number; lastUpdate?: Date; isCrypto?: boolean }>
): Promise<Map<string, PriceResult>> {
    const results = new Map<string, PriceResult>();

    // Process in batches of 5 to avoid rate limiting
    const batchSize = 5;
    for (let i = 0; i < assets.length; i += batchSize) {
        const batch = assets.slice(i, i + batchSize);
        const batchPromises = batch.map(async (asset) => {
            const result = await fetchPrice(asset.identifier, asset.cachedPrice, asset.lastUpdate, asset.isCrypto);
            return { identifier: asset.identifier, result };
        });

        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(({ identifier, result }) => {
            results.set(identifier, result);
        });

        // Small delay between batches
        if (i + batchSize < assets.length) {
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }

    return results;
}
