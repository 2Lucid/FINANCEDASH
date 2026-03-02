-- Fix crypto_assets table: remove user_id requirement and update RLS for development
-- Run this in Supabase SQL Editor

-- Make user_id nullable (since the app doesn't use auth yet)
ALTER TABLE public.crypto_assets ALTER COLUMN user_id DROP NOT NULL;

-- Drop the foreign key constraint on user_id
ALTER TABLE public.crypto_assets DROP CONSTRAINT IF EXISTS crypto_assets_user_id_fkey;

-- Drop existing restrictive RLS policies
DROP POLICY IF EXISTS "Users can view their own crypto assets" ON public.crypto_assets;
DROP POLICY IF EXISTS "Users can insert their own crypto assets" ON public.crypto_assets;
DROP POLICY IF EXISTS "Users can update their own crypto assets" ON public.crypto_assets;
DROP POLICY IF EXISTS "Users can delete their own crypto assets" ON public.crypto_assets;

-- Create open access policy for development (matches assets table pattern)
CREATE POLICY "Enable all access for now" ON public.crypto_assets
    FOR ALL USING (true) WITH CHECK (true);
