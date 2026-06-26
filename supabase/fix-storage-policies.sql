-- Fix Supabase storage upload permissions for shop-assets bucket
-- Run this in Supabase SQL Editor if admin image uploads are blocked by RLS

-- Ensure bucket exists and is public
INSERT INTO storage.buckets (id, name, public)
VALUES ('shop-assets', 'shop-assets', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Admin upload shop assets" ON storage.objects;
CREATE POLICY "Admin upload shop assets" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'shop-assets');

DROP POLICY IF EXISTS "Admin update shop assets" ON storage.objects;
CREATE POLICY "Admin update shop assets" ON storage.objects
FOR UPDATE USING (bucket_id = 'shop-assets');

DROP POLICY IF EXISTS "Admin delete shop assets" ON storage.objects;
CREATE POLICY "Admin delete shop assets" ON storage.objects
FOR DELETE USING (bucket_id = 'shop-assets');
