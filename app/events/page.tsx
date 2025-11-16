// RFC-005: Events Listing Page - Modern Ultra Design

import { createClient } from "@/lib/supabase/server";
import { EventCard } from "@/components/events/event-card";
import { EventFilters } from "@/components/events/event-filters";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { CalendarIcon, MapPinIcon, TrendingUpIcon, SparklesIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  searchParams: Promise<{
    filter?: "upcoming" | "ongoing" | "past";
    search?: string;
  }>;
}

export default async function EventsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  
  const filter = params.filter || "upcoming";
  const search = params.search || "";

  // Get user's organizations if logged in
  let userOrganizationIds: string[] = [];
  if (user) {
    const { data: userOrgs } = await supabase
      .from("organization_members")
      .select("organization_id")
      .eq("user_id", user.id);
    
    if (userOrgs) {
      userOrganizationIds = userOrgs.map((org: any) => org.organization_id);
    }
  }

  let query = supabase
    .from("events")
    .select(`
      *,
      organization:organizations(id, name, slug, logo_url)
    `)
    .eq("status", "published");

  // Apply time filters
  const now = new Date().toISOString();
  if (filter === "upcoming") {
    query = query.gt("start_date", now);
  } else if (filter === "ongoing") {
    query = query.lte("start_date", now).gt("end_date", now);
  } else if (filter === "past") {
    query = query.lte("end_date", now);
  }

  // Apply search filter
  if (search) {
    query = query.ilike("title", `%${search}%`);
  }

  query = query.order("start_date", {
    ascending: filter !== "past",
  });

  const { data: events, error } = await query;

  // Separate user's organization events from others
  const userOrgEvents = events?.filter((event: any) => 
    userOrganizationIds.includes(event.organization.id)
  ) || [];
  
  const otherEvents = events?.filter((event: any) => 
    !userOrganizationIds.includes(event.organization.id)
  ) || [];

  // Featured events (first 3 from all events)
  const featuredEvents = events?.slice(0, 3) || [];
  const regularEvents = events?.slice(3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Massive Gradient */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/ticket.png"
            alt="Events Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 via-pink-500/80 to-orange-500/80 dark:from-purple-900/80 dark:via-pink-900/80 dark:to-orange-900/80"></div>
        </div>
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30">
                <SparklesIcon className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Discover Amazing Experiences</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight">
                Unforgettable
                <br />
                <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                  Events Await
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
                Join thousands of people discovering and experiencing the best events in your city
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{events?.length || 0}+</div>
                  <div className="text-white/80 text-sm">Live Events</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">50K+</div>
                  <div className="text-white/80 text-sm">Happy Attendees</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">500+</div>
                  <div className="text-white/80 text-sm">Organizers</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
                  fill="currentColor" 
                  className="text-background" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20">
        {/* Modern Glassmorphic Filter Bar */}
        <FadeIn delay={0.2}>
          <div className="mb-12">
            <EventFilters currentFilter={filter} searchQuery={search} />
          </div>
        </FadeIn>

        {error && (
          <FadeIn delay={0.3}>
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full mb-4">
                <ZapIcon className="w-10 h-10 text-red-600 dark:text-red-400" />
              </div>
              <p className="text-xl text-destructive font-semibold">Failed to load events</p>
              <p className="text-muted-foreground mt-2">Please try again later</p>
            </div>
          </FadeIn>
        )}

        {!error && events && events.length === 0 && (
          <FadeIn delay={0.3}>
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-4">
                <CalendarIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold mb-2">No events found</p>
              <p className="text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          </FadeIn>
        )}

        {!error && events && events.length > 0 && (
          <>
            {/* My Organizations Events Section */}
            {user && userOrgEvents.length > 0 && (
              <FadeIn delay={0.3}>
                <div className="mb-16">
                  <div className="flex items-center gap-3 mb-8">
                    <SparklesIcon className="w-8 h-8 text-purple-600" />
                    <h2 className="text-4xl font-bold">My Organizations Events</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {userOrgEvents.length} Events
                    </Badge>
                  </div>
                  
                  <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userOrgEvents.map((event: any) => (
                      <StaggerItem key={event.id}>
                        <EventCard event={event} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeIn>
            )}

            {/* Featured Events - Bento Grid Style */}
            {featuredEvents.length > 0 && (
              <FadeIn delay={0.3}>
                <div className="mb-16">
                  <div className="flex items-center gap-3 mb-8">
                    <TrendingUpIcon className="w-8 h-8 text-purple-600" />
                    <h2 className="text-4xl font-bold">Featured Events</h2>
                  </div>
                  
                  {/* Bento Grid Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {featuredEvents.map((event: any, index: number) => (
                      <Link 
                        key={event.id} 
                        href={`/events/${event.slug}`}
                        className={`group relative overflow-hidden rounded-3xl ${
                          index === 0 ? 'md:col-span-2 md:row-span-2 min-h-[600px]' : 'min-h-[290px]'
                        }`}
                      >
                        {/* Background Image */}
                        <div className="absolute inset-0">
                          {event.cover_image_url ? (
                            <img 
                              src={event.cover_image_url} 
                              alt={event.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500"></div>
                          )}
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                          <div className="space-y-4">
                            {/* Badge */}
                            <div className="flex items-center gap-2">
                              <Badge className="bg-white/20 backdrop-blur-md border-white/30 text-white">
                                {event.is_free ? 'Free' : `$${event.ticket_price}`}
                              </Badge>
                              {index === 0 && (
                                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
                                  <SparklesIcon className="w-3 h-3 mr-1" />
                                  Featured
                                </Badge>
                              )}
                            </div>

                            {/* Title */}
                            <h3 className={`font-black text-white transition-transform duration-300 group-hover:translate-x-2 ${
                              index === 0 ? 'text-5xl' : 'text-2xl'
                            }`}>
                              {event.title}
                            </h3>

                            {/* Meta Info */}
                            <div className="flex items-center gap-4 text-white/90">
                              <div className="flex items-center gap-1.5">
                                <CalendarIcon className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                  {new Date(event.start_date).toLocaleDateString('en-US', { 
                                    month: 'short', 
                                    day: 'numeric' 
                                  })}
                                </span>
                              </div>
                              {event.location && (
                                <>
                                  <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                                  <div className="flex items-center gap-1.5">
                                    <MapPinIcon className="w-4 h-4" />
                                    <span className="text-sm font-medium line-clamp-1">
                                      {event.location}
                                    </span>
                                  </div>
                                </>
                              )}
                            </div>

                            {/* Organization */}
                            <p className="text-white/70 text-sm">
                              by <span className="font-semibold text-white">{event.organization.name}</span>
                            </p>
                          </div>
                        </div>

                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-purple-500/20 via-transparent to-transparent"></div>
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )}

            {/* All Events Grid */}
            {regularEvents.length > 0 && (
              <>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-bold">All Events</h2>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {regularEvents.length} Events
                  </Badge>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularEvents.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <EventCard event={event} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </>
            )}
          </>
        )}

        {/* Bottom CTA Section */}
        {events && events.length > 0 && (
          <FadeIn delay={0.5}>
            <div className="mt-20 mb-20 relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 text-center">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
              
              <div className="relative z-10 space-y-4">
                <h3 className="text-4xl font-black text-white">Can't find what you're looking for?</h3>
                <p className="text-xl text-white/90">Create your own amazing event and bring people together</p>
                <div className="pt-4">
                  <Link 
                    href="/organizations/create"
                    className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all hover:scale-105"
                  >
                    <SparklesIcon className="w-5 h-5" />
                    Create Your Event
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}

