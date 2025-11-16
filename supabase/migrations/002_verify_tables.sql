-- Verification Script - Run this after migration to verify all tables exist
-- This script checks if all required tables and types are created

-- Check if profiles table exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'profiles') THEN
        RAISE EXCEPTION 'profiles table does not exist';
    END IF;
    RAISE NOTICE '✓ profiles table exists';
END $$;

-- Check if organizations table exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'organizations') THEN
        RAISE EXCEPTION 'organizations table does not exist';
    END IF;
    RAISE NOTICE '✓ organizations table exists';
END $$;

-- Check if organization_members table exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'organization_members') THEN
        RAISE EXCEPTION 'organization_members table does not exist';
    END IF;
    RAISE NOTICE '✓ organization_members table exists';
END $$;

-- Check if events table exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'events') THEN
        RAISE EXCEPTION 'events table does not exist';
    END IF;
    RAISE NOTICE '✓ events table exists';
END $$;

-- Check if bookings table exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'bookings') THEN
        RAISE EXCEPTION 'bookings table does not exist';
    END IF;
    RAISE NOTICE '✓ bookings table exists';
END $$;

-- Check if types exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM pg_type WHERE typname = 'organization_role') THEN
        RAISE EXCEPTION 'organization_role type does not exist';
    END IF;
    RAISE NOTICE '✓ organization_role type exists';
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM pg_type WHERE typname = 'event_status') THEN
        RAISE EXCEPTION 'event_status type does not exist';
    END IF;
    RAISE NOTICE '✓ event_status type exists';
END $$;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM pg_type WHERE typname = 'booking_status') THEN
        RAISE EXCEPTION 'booking_status type does not exist';
    END IF;
    RAISE NOTICE '✓ booking_status type exists';
END $$;

SELECT 'Migration verification complete! All tables and types are created.' AS status;

