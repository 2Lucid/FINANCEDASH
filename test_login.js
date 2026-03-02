// Script to test login
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jepzzzadrzhpstwxvysp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplcHp6emFkcnpocHN0d3h2eXNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDAwNTUsImV4cCI6MjA4NjMxNjA1NX0.BlwOthgu4i1fAPAa5w7qPFLqv-rAEqSIbGdK7XNcm_8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testLogin() {
    console.log('Converting client2@linxea-dashboard.com to Lucid account...');

    // Login with current password
    const { data, error } = await supabase.auth.signInWithPassword({
        email: 'client2@linxea-dashboard.com',
        password: 'Demo1234!',
    });

    if (error) {
        console.error('Login failed:', error);
    } else {
        console.log('Login successful! User ID:', data.user.id);

        // Update password to Moule2008
        console.log('Updating password to Moule2008...');
        const { error: updateError } = await supabase.auth.updateUser({
            password: 'Moule2008',
            data: { full_name: 'Lucid' } // Also update metadata
        });

        if (updateError) {
            console.error('Password update failed:', updateError);
        } else {
            console.log('Password and profile updated successfully! You can now login with Moule2008.');
        }

        // Verify profile fetch
        const { data: profile } = await supabase
            .from('profiles')
            .select('account_type, full_name')
            .eq('id', data.user.id)
            .single();
        console.log('Updated Profile:', profile);
    }
}

testLogin();
