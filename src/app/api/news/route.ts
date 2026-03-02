import { NextRequest, NextResponse } from 'next/server';
import { fetchFinanceNews, NewsCategory } from '@/lib/newsService';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const category = (searchParams.get('category') || 'all') as NewsCategory;

        const news = await fetchFinanceNews(category);

        return NextResponse.json({
            success: true,
            data: news,
            count: news.length,
            category
        });
    } catch (error) {
        console.error('Error in news API route:', error);

        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch news',
                data: []
            },
            { status: 500 }
        );
    }
}
