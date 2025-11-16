-- Add policy to allow users to view their own organization memberships
-- This ensures users can see organizations they belong to on their profile page

DROP POLICY IF EXISTS "Users can view their own memberships" ON public.organization_members;
CREATE POLICY "Users can view their own memberships" 
  ON public.organization_members FOR SELECT 
  USING (auth.uid() = user_id);

COMMENT ON POLICY "Users can view their own memberships" ON public.organization_members IS 
  'Allows users to view their own organization memberships, ensuring they appear on profile page';

-- Also ensure the trigger function can insert memberships even if INSERT policy fails
-- The trigger uses SECURITY DEFINER so it should work, but let's verify the function exists
-- (The function is already created in 001c_organization_members.sql, this is just a reminder)

