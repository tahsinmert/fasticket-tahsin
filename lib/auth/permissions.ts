// RFC-002: Client-Side Authorization Helpers

import { createClient } from '@/lib/supabase/client';

export type Permission = 
  | 'create_organization'
  | 'manage_organization'
  | 'create_event'
  | 'manage_event'
  | 'view_bookings'
  | 'invite_members';

export async function checkPermission(
  permission: Permission,
  resourceId?: string
): Promise<boolean> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return false;

  switch (permission) {
    case 'create_organization':
      // Any authenticated user can create an organization
      return true;

    case 'manage_organization':
    case 'create_event':
    case 'manage_event':
    case 'invite_members':
      // Must be an organizer of the specific organization
      if (!resourceId) return false;
      return await isOrganizer(user.id, resourceId);

    case 'view_bookings':
      // Must be an organizer of the organization that owns the event
      if (!resourceId) return false;
      return await canViewEventBookings(user.id, resourceId);

    default:
      return false;
  }
}

export async function isOrganizer(
  userId: string,
  organizationId: string
): Promise<boolean> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('organization_members')
    .select('role')
    .eq('organization_id', organizationId)
    .eq('user_id', userId)
    .eq('role', 'organizer')
    .single();

  return !error && !!data;
}

export async function getUserOrganizations(userId: string) {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('organization_members')
    .select(`
      role,
      joined_at,
      organization:organizations (
        id,
        name,
        slug,
        logo_url
      )
    `)
    .eq('user_id', userId);

  if (error) return [];
  return data;
}

export async function getOrganizerOrganizations(userId: string) {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('organization_members')
    .select(`
      organization:organizations (
        id,
        name,
        slug,
        logo_url,
        created_at
      )
    `)
    .eq('user_id', userId)
    .eq('role', 'organizer');

  if (error) return [];
  return data.map((d: any) => d.organization);
}

async function canViewEventBookings(
  userId: string,
  eventId: string
): Promise<boolean> {
  const supabase = createClient();
  
  // Get event's organization
  const { data: event } = await supabase
    .from('events')
    .select('organization_id')
    .eq('id', eventId)
    .single();

  if (!event) return false;

  // Check if user is organizer of that organization
  return await isOrganizer(userId, event.organization_id);
}

