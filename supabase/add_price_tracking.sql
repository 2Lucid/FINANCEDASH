-- Add columns for price tracking
ALTER TABLE public.assets 
  ADD COLUMN IF NOT EXISTS last_price NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_price_update TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS price_source TEXT; -- 'yahoo', 'manual', 'estimated'
