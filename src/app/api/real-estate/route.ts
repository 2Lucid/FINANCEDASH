import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
    try {
        const supabase = await createClient();
        const { data: assets, error } = await supabase
            .from('real_estate_assets')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json(assets);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const supabase = await createClient();
        const body = await request.json();
        const { name, purchase_price, purchase_date, estimated_value, description } = body;

        // Basic validation
        if (!name || !purchase_price || !purchase_date || !estimated_value) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('real_estate_assets')
            .insert([
                {
                    name,
                    purchase_price,
                    purchase_date,
                    estimated_value,
                    description
                }
            ])
            .select()
            .single();

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
        }

        const { error } = await supabase
            .from('real_estate_assets')
            .delete()
            .eq('id', id);

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const supabase = await createClient();
        const body = await request.json();
        const { id, name, purchase_price, purchase_date, estimated_value, description } = body;

        if (!id) {
            return NextResponse.json({ error: 'Missing id' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('real_estate_assets')
            .update({
                name,
                purchase_price,
                purchase_date,
                estimated_value,
                description,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .select()
            .single();

        if (error) {
            return NextResponse.json({ error: 'Database error', details: error }, { status: 500 });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
