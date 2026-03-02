export interface NewsItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    source: string;
    category: 'finance' | 'crypto';
}

export type NewsCategory = 'all' | 'finance' | 'crypto';

const RSS_FEEDS: { url: string; source: string; category: 'finance' | 'crypto' }[] = [
    // Finance classique
    {
        url: 'https://finance.yahoo.com/news/rssindex',
        source: 'Yahoo Finance',
        category: 'finance'
    },
    // Crypto
    {
        url: 'https://cointelegraph.com/rss',
        source: 'CoinTelegraph',
        category: 'crypto'
    },
    {
        url: 'https://www.coindesk.com/arc/outboundfeeds/rss/',
        source: 'CoinDesk',
        category: 'crypto'
    },
];

/**
 * Fetch finance news from multiple free RSS feeds
 */
export async function fetchFinanceNews(category: NewsCategory = 'all'): Promise<NewsItem[]> {
    const feeds = category === 'all'
        ? RSS_FEEDS
        : RSS_FEEDS.filter(f => f.category === category);

    const results = await Promise.allSettled(
        feeds.map(feed => fetchFeed(feed.url, feed.source, feed.category))
    );

    const allNews: NewsItem[] = [];

    for (const result of results) {
        if (result.status === 'fulfilled') {
            allNews.push(...result.value);
        }
    }

    // Sort by date, newest first
    allNews.sort((a, b) => {
        try {
            return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
        } catch {
            return 0;
        }
    });

    // If no results at all, return fallback
    if (allNews.length === 0) {
        return getFallbackNews(category);
    }

    return allNews.slice(0, 30);
}

/**
 * Fetch a single RSS feed
 */
async function fetchFeed(url: string, source: string, category: 'finance' | 'crypto'): Promise<NewsItem[]> {
    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; NewsBot/1.0)',
            },
            next: { revalidate: 300 }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch ${source}: ${response.status}`);
        }

        const xmlText = await response.text();
        return parseRSSFeed(xmlText, source, category);
    } catch (error) {
        console.error(`Error fetching ${source}:`, error);
        return [];
    }
}

/**
 * Parse RSS XML feed to extract news items
 */
function parseRSSFeed(xmlText: string, source: string, category: 'finance' | 'crypto'): NewsItem[] {
    const items: NewsItem[] = [];

    try {
        const itemMatches = xmlText.matchAll(/<item[^>]*>([\s\S]*?)<\/item>/g);

        for (const match of itemMatches) {
            const itemXml = match[1];

            const title = extractTag(itemXml, 'title');
            const link = extractTag(itemXml, 'link');
            const description = extractTag(itemXml, 'description');
            const pubDate = extractTag(itemXml, 'pubDate');

            if (title && link) {
                items.push({
                    title: cleanHtml(title),
                    link,
                    description: cleanHtml(description).substring(0, 200),
                    pubDate,
                    source,
                    category
                });
            }
        }
    } catch (error) {
        console.error('Error parsing RSS feed:', error);
    }

    return items;
}

/**
 * Extract content from XML tag
 */
function extractTag(xml: string, tagName: string): string {
    const regex = new RegExp(`<${tagName}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tagName}>|<${tagName}[^>]*>([\\s\\S]*?)</${tagName}>`, 'i');
    const match = xml.match(regex);
    return match ? (match[1] || match[2] || '').trim() : '';
}

/**
 * Clean HTML entities and tags from text
 */
function cleanHtml(text: string): string {
    return text
        .replace(/<[^>]+>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .trim();
}

/**
 * Fallback news data
 */
function getFallbackNews(category: NewsCategory): NewsItem[] {
    const finance: NewsItem[] = [
        {
            title: 'Les marchés mondiaux réagissent aux données économiques',
            link: '#',
            description: 'Les marchés financiers mondiaux répondent aux derniers indicateurs économiques.',
            pubDate: new Date().toISOString(),
            source: 'Finance News',
            category: 'finance'
        },
        {
            title: 'Le secteur tech mène la hausse des marchés',
            link: '#',
            description: 'Le secteur technologique affiche de solides performances.',
            pubDate: new Date(Date.now() - 3600000).toISOString(),
            source: 'Finance News',
            category: 'finance'
        },
    ];

    const crypto: NewsItem[] = [
        {
            title: 'Bitcoin atteint de nouveaux sommets historiques',
            link: '#',
            description: 'Le Bitcoin dépasse les résistances alors que l\'adoption institutionnelle progresse.',
            pubDate: new Date().toISOString(),
            source: 'Crypto News',
            category: 'crypto'
        },
        {
            title: 'Ethereum : la mise à jour majeure approche',
            link: '#',
            description: 'La communauté Ethereum se prépare aux prochains changements du réseau.',
            pubDate: new Date(Date.now() - 7200000).toISOString(),
            source: 'Crypto News',
            category: 'crypto'
        },
    ];

    if (category === 'finance') return finance;
    if (category === 'crypto') return crypto;
    return [...finance, ...crypto];
}
