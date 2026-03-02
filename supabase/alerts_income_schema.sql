-- Create Alerts Table
CREATE TABLE IF NOT EXISTS public.alerts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL, -- Link to auth.users if possible, but matching existing loose schema
    type TEXT NOT NULL CHECK (type IN ('price', 'diversification', 'opportunity', 'weekly_report')),
    target_asset_symbol TEXT, -- For price alerts (e.g., 'BTC', 'AAPL')
    condition_type TEXT CHECK (condition_type IN ('above', 'below', 'percent_change_24h')),
    threshold_value NUMERIC,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Alerts
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own alerts" ON public.alerts
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own alerts" ON public.alerts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own alerts" ON public.alerts
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own alerts" ON public.alerts
    FOR DELETE USING (auth.uid() = user_id);


-- Create Passive Income Events Table (Transactions/Payouts)
CREATE TABLE IF NOT EXISTS public.passive_income_events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL,
    asset_type TEXT NOT NULL CHECK (asset_type IN ('real_estate', 'stock', 'crypto')),
    asset_identifier TEXT, -- Name or Symbol
    amount NUMERIC NOT NULL,
    payment_date DATE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for Passive Income Events
ALTER TABLE public.passive_income_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own income events" ON public.passive_income_events
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own income events" ON public.passive_income_events
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own income events" ON public.passive_income_events
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own income events" ON public.passive_income_events
    FOR DELETE USING (auth.uid() = user_id);


-- Update Real Estate Assets
ALTER TABLE public.real_estate_assets 
ADD COLUMN IF NOT EXISTS monthly_rent NUMERIC DEFAULT 0;

-- Update Crypto Assets
ALTER TABLE public.crypto_assets 
ADD COLUMN IF NOT EXISTS apy NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_staked BOOLEAN DEFAULT FALSE;

-- Update Standard Assets (Stocks/ETFs)
ALTER TABLE public.assets 
ADD COLUMN IF NOT EXISTS dividend_yield NUMERIC DEFAULT 0,
ADD COLUMN IF NOT EXISTS dividend_frequency TEXT CHECK (dividend_frequency IN ('monthly', 'quarterly', 'annually', 'irregular'));
