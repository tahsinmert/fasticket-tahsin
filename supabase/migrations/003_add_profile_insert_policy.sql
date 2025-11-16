-- Add INSERT policy for profiles so users can create their own profile if missing
-- This handles cases where the trigger didn't fire or user was created before trigger
-- Run this in your Supabase SQL Editor

-- Check if policy already exists
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
    AND tablename = 'profiles' 
    AND policyname = 'Users can insert own profile'
  ) THEN
    -- Create the policy
    CREATE POLICY "Users can insert own profile" 
      ON public.profiles FOR INSERT 
      WITH CHECK (auth.uid() = id);
    
    RAISE NOTICE '✓ INSERT policy created for profiles';
  ELSE
    RAISE NOTICE '✓ INSERT policy already exists for profiles';
  END IF;
END $$;

COMMENT ON POLICY "Users can insert own profile" ON public.profiles IS 
  'Allows users to create their own profile if it was not created by the trigger';
