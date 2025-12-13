// RFC-001: Database Type Definitions

export type OrganizationRole = 'organizer' | 'member';
export type EventStatus = 'draft' | 'published' | 'cancelled';
export type BookingStatus = 'confirmed' | 'cancelled';

export interface Profile {
  id: string;
  fullname: string;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: OrganizationRole;
  invited_by: string | null;
  joined_at: string;
}

export interface Event {
  id: string;
  organization_id: string;
  title: string;
  slug: string;
  description: string | null;
  cover_image_url: string | null;
  location: string | null;
  venue_name: string | null;
  start_date: string;
  end_date: string;
  ticket_price: number;
  is_free: boolean;
  total_capacity: number;
  available_capacity: number;
  status: EventStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  event_id: string;
  user_id: string;
  quantity: number;
  total_price: number;
  status: BookingStatus;
  booking_code: string;
  created_at: string;
  cancelled_at: string | null;
}

// Extended types with relations
export interface EventWithOrganization extends Event {
  organization: Organization;
}

export interface OrganizationWithMembers extends Organization {
  members: (OrganizationMember & { profile: Profile })[];
  member_count: number;
  organizer_count: number;
}

export interface BookingWithEvent extends Booking {
  event: Event & { organization: Organization };
}

export interface ProfileWithStats extends Profile {
  booking_count?: number;
  organization_count?: number;
}

export interface Favorite {
  id: string;
  user_id: string;
  event_id: string;
  created_at: string;
}

export interface EventReview {
  id: string;
  event_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  updated_at: string;
}

// Extended types
export interface EventReviewWithProfile extends EventReview {
  profile: Profile;
}

export interface EventWithDetails extends EventWithOrganization {
  favorites_count?: number;
  reviews_count?: number;
  average_rating?: number;
  is_favorited?: boolean;
}

