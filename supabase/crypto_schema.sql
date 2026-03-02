-- Create the crypto_assets table
CREATE TABLE IF NOT EXISTS public.crypto_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) NOT NULL,
    symbol TEXT NOT NULL,
    name TEXT,
    quantity NUMERIC NOT NULL,
    purchase_price NUMERIC NOT NULL,
    purchase_date TIMESTAMPTZ DEFAULT now(),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Add RLS policies
ALTER TABLE public.crypto_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own crypto assets"
ON public.crypto_assets
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own crypto assets"
ON public.crypto_assets
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own crypto assets"
ON public.crypto_assets
FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own crypto assets"
ON public.crypto_assets
FOR DELETE
USING (auth.uid() = user_id);
