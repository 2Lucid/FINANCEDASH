// Script to create the Lucid startup account
// Run with: node create_lucid_user.js

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jepzzzadrzhpstwxvysp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplcHp6emFkcnpocHN0d3h2eXNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDAwNTUsImV4cCI6MjA4NjMxNjA1NX0.BlwOthgu4i1fAPAa5w7qPFLqv-rAEqSIbGdK7XNcm_8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createLucidUser() {
    console.log('Creating Lucid startup account...');

    const email = 'lucid-account@linxea-dashboard.com';
    console.log(`Creating Lucid startup account with email: ${email}`);

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: 'Moule2008',
        options: {
            data: {
                full_name: 'Lucid Startup',
            }
        }
    });

    if (error) {
        console.error(`Error creating user: ${error.message}`);
        return;
    }

    console.log(`User created! ID: ${data.user?.id}`);

    // Update the profile to set account_type = 'startup'
    if (data.user?.id) {
        const { error: updateError } = await supabase
            .from('profiles')
            .update({ account_type: 'startup' })
            .eq('id', data.user.id);

        if (updateError) {
            console.error(`Error updating profile: ${updateError.message}`);
        } else {
            console.log('Profile updated with account_type = startup');
        }
    }
}

createLucidUser().then(() => {
    console.log('\nDone! You can now login with:');
    console.log('  lucid@linxea-dashboard.com / Moule2008');
});
