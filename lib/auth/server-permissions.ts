// RFC-002: Server-Side Authorization Helpers

import { createClient } from '@/lib/supabase/server';

export async function requireAuth() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    throw new Error('Unauthorized');
  }
  
  return user;
}

export async function requireOrganizer(organizationId: string) {
  const user = await requireAuth();
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('organization_members')
    .select('role')
    .eq('organization_id', organizationId)
    .eq('user_id', user.id)
    .eq('role', 'organizer')
    .single();

  if (error || !data) {
    throw new Error('Forbidden: Organizer role required');
  }

  return user;
}

export async function isOrganizerServer(userId: string, organizationId: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('organization_members')
    .select('role')
    .eq('organization_id', organizationId)
    .eq('user_id', userId)
    .eq('role', 'organizer')
    .single();

  return !error && !!data;
}

export async function getUserOrganizationsServer(userId: string) {
  const supabase = await createClient();
  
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
  return data || [];
}

