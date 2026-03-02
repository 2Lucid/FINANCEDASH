-- Create assets table
CREATE TABLE IF NOT EXISTS public.assets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID, -- For future auth support, can be null for now or linked to auth.users
    isin TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    quantity NUMERIC NOT NULL DEFAULT 0,
    average_price NUMERIC,
    category TEXT, -- e.g., 'Equity', 'Bond', 'ETF'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all actions for now (for development)
-- Ideally, you'd restrict this to authenticated users based on user_id
CREATE POLICY "Enable all access for now" ON public.assets
    FOR ALL USING (true) WITH CHECK (true);
