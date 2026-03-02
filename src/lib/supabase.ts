import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// We export a function or just the client, but for build safety:
// If keys are missing, we still create a client but it won't work for real requests.
// This allows the build to pass.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
