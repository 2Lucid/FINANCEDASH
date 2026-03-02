-- Add current_value column to assets table
ALTER TABLE public.assets ADD COLUMN IF NOT EXISTS current_value NUMERIC DEFAULT 0;
