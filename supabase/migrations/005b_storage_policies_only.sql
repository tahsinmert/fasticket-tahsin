-- Storage RLS Policies for profiles bucket
-- Run this AFTER creating the 'profiles' bucket in Supabase Dashboard
-- Supabase Dashboard > Storage > New bucket > Name: profiles > Public: Yes

-- ============================================
-- STORAGE RLS POLICIES
-- ============================================

-- Drop existing policies if they exist (for idempotency)
DROP POLICY IF EXISTS "Users can upload their own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own avatar" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view avatars" ON storage.objects;

-- Allow authenticated users to upload their own avatar
-- File path format: avatars/{user_id}-{timestamp}.{ext}
CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'profiles' 
  AND name LIKE 'avatars/' || auth.uid()::text || '-%'
);

-- Allow users to update their own avatar
CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'profiles' 
  AND name LIKE 'avatars/' || auth.uid()::text || '-%'
)
WITH CHECK (
  bucket_id = 'profiles' 
  AND name LIKE 'avatars/' || auth.uid()::text || '-%'
);

-- Allow users to delete their own avatar
CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'profiles' 
  AND name LIKE 'avatars/' || auth.uid()::text || '-%'
);

-- Anyone can view avatars (public bucket)
CREATE POLICY "Anyone can view avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'profiles');


