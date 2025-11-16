-- Step 1F: Migrate Existing Users (Optional)
-- Run this after all other migrations if you have existing users

-- Function: Migrate existing users to profiles table
CREATE OR REPLACE FUNCTION public.migrate_existing_users_to_profiles()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.profiles (id, fullname, created_at, updated_at)
  SELECT 
    u.id,
    COALESCE(
      u.raw_user_meta_data->>'fullname',
      split_part(u.email, '@', 1),
      'User'
    ),
    NOW(),
    NOW()
  FROM auth.users u
  WHERE NOT EXISTS (
    SELECT 1 FROM public.profiles p WHERE p.id = u.id
  );
END;
$$;

-- Uncomment the line below to migrate existing users
-- SELECT public.migrate_existing_users_to_profiles();

