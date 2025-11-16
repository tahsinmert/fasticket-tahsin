-- Quick check: Which tables exist?
-- Run this in Supabase SQL Editor to see current state

SELECT 
    table_name,
    CASE 
        WHEN table_name = 'profiles' THEN '✓'
        WHEN table_name = 'organizations' THEN '✓'
        WHEN table_name = 'organization_members' THEN '✓'
        WHEN table_name = 'events' THEN '✓'
        WHEN table_name = 'bookings' THEN '✓'
        ELSE ''
    END as status
FROM information_schema.tables 
WHERE table_schema = 'public' 
    AND table_name IN ('profiles', 'organizations', 'organization_members', 'events', 'bookings')
ORDER BY 
    CASE table_name
        WHEN 'profiles' THEN 1
        WHEN 'organizations' THEN 2
        WHEN 'organization_members' THEN 3
        WHEN 'events' THEN 4
        WHEN 'bookings' THEN 5
    END;

-- Check if organization_members exists
SELECT 
    CASE 
        WHEN EXISTS (
            SELECT 1 FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = 'organization_members'
        ) THEN 'organization_members table EXISTS ✓'
        ELSE 'organization_members table DOES NOT EXIST ✗'
    END as check_result;

