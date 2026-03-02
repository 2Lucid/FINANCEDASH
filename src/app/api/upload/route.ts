import { NextRequest, NextResponse } from 'next/server';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { createClient } from '@/lib/supabase/server';
import { LinxeaRow } from '@/types';

export async function POST(req: NextRequest) {
    try {
        const supabase = await createClient();
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const arrayBuffer = await file.arrayBuffer();

        let rows: LinxeaRow[] = [];

        // Check file type or just try parsing
        const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');

        if (isExcel) {
            const workbook = XLSX.read(arrayBuffer, { type: 'buffer' });
            // Assume data is in the first sheet
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];

            // Convert to JSON
            const jsonData = XLSX.utils.sheet_to_json(worksheet);

            // Map Excel keys to LinxeaRow keys if necessary, or assume they match
            // XLSX.utils.sheet_to_json uses the first row as keys by default
            // We might need to cast or map manually if headers are different, 
            // but typically Linxea export headers are consistent.
            rows = jsonData as LinxeaRow[];

        } else {
            // Fallback to CSV
            const text = new TextDecoder().decode(arrayBuffer);
            const result = Papa.parse<LinxeaRow>(text, {
                header: true,
                skipEmptyLines: true,
                dynamicTyping: false,
            });

            if (result.errors.length > 0) {
                console.error('CSV Parsing errors:', result.errors);
                // We continue if we have some data, otherwise error out?
                // Let's just log for now
            }
            rows = result.data;
        }

        console.log('📊 Parsed rows:', rows.length);
        console.log('📝 First row sample:', rows[0]);

        const upsertData = [];

        for (const row of rows) {
            // Support both formats:
            // Old test format: "Code ISIN", "Libellé du support", "Quantité", "Prix de revient"
            // Real Linxea format: "ISIN", "Nom du support", "Nbre de parts", "Prix de Revient Moyen"


            let isin = row['ISIN'] || row['Code ISIN'];
            const name = row['Nom du support'] || row['Libellé du support'];
            const category = row['Catégorie'] || row['category'] || null;

            // Handle Euro Funds / Liquidity which might not have ISIN
            if (!isin && name) {
                if (name.includes('Fonds en euros') || category?.includes('Fonds euro')) {
                    // Create a synthetic ISIN for Euro funds to allow upsert
                    isin = `FONDS_EURO_${name.replace(/\s+/g, '_').toUpperCase()}`;
                }
            }

            if (!isin || !name) {
                console.warn('⚠️ Skipping row - missing ISIN or name:', row);
                continue;
            }

            // Clean and parse numbers
            const parseFrenchNumber = (val: any) => {
                if (!val) return 0;
                if (typeof val === 'number') return val;
                if (typeof val === 'string') {
                    // Remove spaces (start/end and internal thousand separators)
                    // Check if comma is used as decimal separator
                    const clean = val.replace(/\s/g, '').replace(',', '.');
                    return parseFloat(clean) || 0;
                }
                return 0;
            };


            let quantity = parseFrenchNumber(row['Nbre de parts'] || row['Quantité']);
            const averagePrice = parseFrenchNumber(row['Prix de Revient Moyen'] || row['Prix de revient']);
            const currentValue = parseFrenchNumber(row['Somme en Compte'] || row['Valeur atteinte']);

            // If quantity is 0 but we have a value (e.g. Euro Fund), set quantity to 1 and price to value
            if (quantity === 0 && currentValue > 0) {
                quantity = 1;
            }

            // category is already defined above

            upsertData.push({
                isin,
                name,
                quantity,
                average_price: averagePrice || currentValue, // Fallback to current value if avg price is missing (common for Euro funds)
                current_value: currentValue,
                category,
                updated_at: new Date().toISOString(),
            });
        }

        console.log('💾 Data to upsert:', upsertData.length, 'items');
        console.log('📋 Sample data:', upsertData[0]);

        if (upsertData.length === 0) {
            return NextResponse.json({ message: 'No valid data found to update' });
        }

        // Deduplicate by ISIN and aggregate quantities
        const aggregatedData = upsertData.reduce((acc, curr) => {
            const existing = acc.find(item => item.isin === curr.isin);
            if (existing) {
                // Combine quantities and values
                existing.quantity += curr.quantity;
                existing.current_value = (existing.current_value || 0) + (curr.current_value || 0);
                // Recalculate weighted average price
                const totalQuantity = existing.quantity;
                const totalCost = (existing.quantity * existing.average_price) + (curr.quantity * curr.average_price);
                existing.average_price = totalQuantity > 0 ? totalCost / totalQuantity : 0;
                console.log(`🔄 Merged duplicate ISIN ${curr.isin}: ${curr.name}`);
            } else {
                acc.push(curr);
            }
            return acc;
        }, [] as typeof upsertData);

        console.log('✅ After deduplication:', aggregatedData.length, 'unique items');

        // Perform Upsert
        console.log('🚀 Attempting Supabase upsert...');
        const { data, error } = await supabase
            .from('assets')
            .upsert(aggregatedData, { onConflict: 'isin' })
            .select();

        if (error) {
            console.error('❌ Supabase Upsert Error:', error);
            return NextResponse.json({ error: 'Database update failed', details: error }, { status: 500 });
        }

        console.log('✅ Supabase upsert successful!', data);
        return NextResponse.json({ message: 'Assets updated successfully', count: aggregatedData.length });

    } catch (error) {
        console.error('Upload handler error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
