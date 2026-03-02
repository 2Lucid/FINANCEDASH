
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function check() {
    console.log('Checking for assets...');
    const { data, error } = await supabase
        .from('assets')
        .select('*')
        .ilike('isin', 'FONDS_EURO%');

    if (error) {
        console.error('Error:', error);
    } else {
        console.log('Euro Funds found:', data?.length);
        if (data?.length > 0) {
            console.log(data);
        } else {
            console.log('No Euro Funds found. Listing all assets to see what is there...');
            const { data: allAssets } = await supabase.from('assets').select('isin, name, quantity, current_value');
            console.log('Total assets:', allAssets?.length);
            // console.log(allAssets);
        }
    }
}

check();
