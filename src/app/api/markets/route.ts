import { NextRequest, NextResponse } from 'next/server';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

// Curated list of popular market tickers by category
const MARKET_TICKERS: Record<string, { symbols: string[]; category: string }> = {
    indices: {
        symbols: ['^FCHI', '^GSPC', '^DJI', '^IXIC', '^STOXX50E', '^N225', '^FTSE', '^DAX'],
        category: 'Indice',
    },
    stocks: {
        symbols: [
            'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META',
            'MC.PA', 'OR.PA', 'AI.PA', 'SAN.PA', 'BNP.PA', 'TTE.PA', 'SU.PA',
        ],
        category: 'Action',
    },
    commodities: {
        symbols: ['GC=F', 'SI=F', 'CL=F', 'NG=F'],
        category: 'Matière première',
    },
    crypto: {
        symbols: ['BTC-EUR', 'ETH-EUR', 'SOL-EUR', 'BNB-EUR', 'XRP-EUR', 'ADA-EUR'],
        category: 'Crypto',
    },
};

export interface MarketQuote {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    currency: string;
    marketState: string;
    category: string;
    previousClose: number;
    dayHigh: number | null;
    dayLow: number | null;
}

async function fetchQuote(symbol: string, category: string): Promise<MarketQuote | null> {
    try {
        const quote = await yahooFinance.quote(symbol) as any;

        if (!quote || !quote.regularMarketPrice) return null;

        return {
            symbol: quote.symbol || symbol,
            name: quote.shortName || quote.longName || symbol,
            price: quote.regularMarketPrice || 0,
            change: quote.regularMarketChange || 0,
            changePercent: quote.regularMarketChangePercent || 0,
            currency: quote.currency || 'USD',
            marketState: quote.marketState || 'CLOSED',
            category,
            previousClose: quote.regularMarketPreviousClose || 0,
            dayHigh: quote.regularMarketDayHigh || null,
            dayLow: quote.regularMarketDayLow || null,
        };
    } catch (error) {
        console.warn(`⚠️ Failed to fetch quote for ${symbol}:`, error);
        return null;
    }
}

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const query = searchParams.get('q');

        // If search query provided, search Yahoo Finance
        if (query && query.length >= 2) {
            try {
                const searchResult = await yahooFinance.search(query, {
                    quotesCount: 10,
                    newsCount: 0,
                }) as any;

                if (!searchResult?.quotes || searchResult.quotes.length === 0) {
                    return NextResponse.json([]);
                }

                // Fetch full quotes for search results
                const quotePromises = searchResult.quotes
                    .filter((q: any) => q.symbol)
                    .slice(0, 10)
                    .map(async (q: any) => {
                        const category =
                            q.quoteType === 'INDEX' ? 'Indice' :
                                q.quoteType === 'CRYPTOCURRENCY' ? 'Crypto' :
                                    q.quoteType === 'FUTURE' || q.quoteType === 'COMMODITY' ? 'Matière première' :
                                        'Action';

                        return fetchQuote(q.symbol, category);
                    });

                const results = await Promise.all(quotePromises);
                return NextResponse.json(results.filter(Boolean));
            } catch (error) {
                console.error('Search error:', error);
                return NextResponse.json([]);
            }
        }

        // Fetch all curated tickers
        const allPromises: Promise<MarketQuote | null>[] = [];

        for (const [, config] of Object.entries(MARKET_TICKERS)) {
            for (const symbol of config.symbols) {
                allPromises.push(fetchQuote(symbol, config.category));
            }
        }

        // Process in parallel with a concurrency limit
        const batchSize = 8;
        const allResults: (MarketQuote | null)[] = [];

        for (let i = 0; i < allPromises.length; i += batchSize) {
            const batch = allPromises.slice(i, i + batchSize);
            const batchResults = await Promise.all(batch);
            allResults.push(...batchResults);

            // Small delay between batches to avoid rate limiting
            if (i + batchSize < allPromises.length) {
                await new Promise(resolve => setTimeout(resolve, 150));
            }
        }

        const quotes = allResults.filter(Boolean) as MarketQuote[];
        return NextResponse.json(quotes);

    } catch (error) {
        console.error('Markets API error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
