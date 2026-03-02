// Script to create demo users
// Run with: node create_demo_users.js

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jepzzzadrzhpstwxvysp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplcHp6emFkcnpocHN0d3h2eXNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NDAwNTUsImV4cCI6MjA4NjMxNjA1NX0.BlwOthgu4i1fAPAa5w7qPFLqv-rAEqSIbGdK7XNcm_8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createDemoUsers() {
    const users = [
        { email: 'client1@linxea-dashboard.com', password: 'Demo1234!' },
        { email: 'client2@linxea-dashboard.com', password: 'Demo1234!' },
    ];

    for (const user of users) {
        console.log(`Creating user: ${user.email}...`);
        const { data, error } = await supabase.auth.signUp({
            email: user.email,
            password: user.password,
            options: {
                data: {
                    full_name: user.email.split('@')[0],
                }
            }
        });

        if (error) {
            console.error(`  Error: ${error.message}`);
        } else {
            console.log(`  Success! User ID: ${data.user?.id}`);
        }
    }
}

createDemoUsers().then(() => {
    console.log('\nDone! You can now login with:');
    console.log('  client1@linxea-dashboard.com / Demo1234!');
    console.log('  client2@linxea-dashboard.com / Demo1234!');
});
