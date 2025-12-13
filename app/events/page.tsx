// RFC-005: Events Listing Page - Modern Ultra Design with Advanced Features

import { createClient } from "@/lib/supabase/server";
import { EventCard } from "@/components/events/event-card";
import { AdvancedEventFilters } from "@/components/events/advanced-event-filters";
import { EventListView } from "@/components/events/event-list-view";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { 
  CalendarIcon, 
  MapPinIcon, 
  TrendingUpIcon, 
  SparklesIcon, 
  ZapIcon,
  UsersIcon,
  DollarSignIcon,
  ClockIcon,
  BarChart3Icon
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  searchParams: Promise<{
    filter?: "upcoming" | "ongoing" | "past";
    search?: string;
    category?: string;
    priceRange?: string;
    sort?: string;
    view?: "grid" | "list";
    page?: string;
  }>;
}

const categories = [
  { id: "music", keywords: ["music", "concert", "festival", "band", "dj", "live", "sound", "audio", "song", "musician", "gig", "performance"] },
  { id: "education", keywords: ["workshop", "seminar", "course", "training", "learn", "education", "class", "lesson", "tutorial", "study", "academic"] },
  { id: "party", keywords: ["party", "celebration", "social", "gathering", "networking", "meetup", "get-together", "festivity"] },
  { id: "sports", keywords: ["sport", "fitness", "marathon", "race", "competition", "game", "athletic", "exercise", "workout", "training", "match"] },
  { id: "entertainment", keywords: ["theater", "comedy", "show", "performance", "drama", "play", "entertainment", "stage", "theatre"] },
  { id: "food", keywords: ["food", "dining", "culinary", "cooking", "restaurant", "cuisine", "tasting", "chef", "kitchen", "gastronomy", "meal"] },
  { id: "business", keywords: ["business", "networking", "conference", "startup", "entrepreneur", "professional", "corporate", "career", "industry"] },
  { id: "wellness", keywords: ["wellness", "health", "yoga", "meditation", "mindfulness", "fitness", "therapy", "healing", "spa", "retreat"] },
  { id: "tech", keywords: ["tech", "technology", "coding", "programming", "hackathon", "software", "developer", "innovation", "digital", "ai", "code"] },
];

function categorizeEvent(event: any, categoryId: string): boolean {
  if (categoryId === "all") return true;
  const category = categories.find(c => c.id === categoryId);
  if (!category) return true;
  
  const text = `${event.title} ${event.description || ""} ${event.location || ""}`.toLowerCase();
  return category.keywords.some(keyword => text.includes(keyword));
}

function filterByPriceRange(event: any, priceRange: string): boolean {
  if (priceRange === "all") return true;
  if (priceRange === "free") return event.is_free;
  
  const [min, max] = priceRange.split("-").map(p => {
    if (p.includes("+")) return Infinity;
    return parseFloat(p);
  });
  
  if (max === Infinity) {
    return !event.is_free && event.ticket_price >= min;
  }
  return !event.is_free && event.ticket_price >= min && event.ticket_price <= max;
}

function sortEvents(events: any[], sortBy: string) {
  const sorted = [...events];
  
  switch (sortBy) {
    case "date-asc":
      return sorted.sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
    case "date-desc":
      return sorted.sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
    case "price-asc":
      return sorted.sort((a, b) => {
        if (a.is_free && !b.is_free) return -1;
        if (!a.is_free && b.is_free) return 1;
        return a.ticket_price - b.ticket_price;
      });
    case "price-desc":
      return sorted.sort((a, b) => {
        if (a.is_free && !b.is_free) return 1;
        if (!a.is_free && b.is_free) return -1;
        return b.ticket_price - a.ticket_price;
      });
    case "popularity":
      // Sort by capacity utilization (most booked first)
      return sorted.sort((a, b) => {
        const aUtilization = (a.total_capacity - a.available_capacity) / a.total_capacity;
        const bUtilization = (b.total_capacity - b.available_capacity) / b.total_capacity;
        return bUtilization - aUtilization;
      });
    default:
      return sorted;
  }
}

export default async function EventsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  
  const filter = params.filter || "upcoming";
  const search = params.search || "";
  const category = params.category || "all";
  const priceRange = params.priceRange || "all";
  const sort = params.sort || "date-asc";
  const view = params.view || "grid";
  const page = parseInt(params.page || "1");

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

  // Get bookings count for popularity calculation
  const { data: bookings } = await supabase
    .from("bookings")
    .select("event_id, quantity")
    .eq("status", "confirmed");

  const bookingsCount = new Map();
  bookings?.forEach((booking: any) => {
    bookingsCount.set(booking.event_id, (bookingsCount.get(booking.event_id) || 0) + booking.quantity);
  });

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
    query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%,location.ilike.%${search}%`);
  }

  const { data: events, error } = await query;

  // Apply client-side filters
  let filteredEvents = events?.filter((event: any) => {
    // Category filter
    if (!categorizeEvent(event, category)) return false;
    
    // Price range filter
    if (!filterByPriceRange(event, priceRange)) return false;
    
    return true;
  }) || [];

  // Add booking count to events
  filteredEvents = filteredEvents.map((event: any) => ({
    ...event,
    bookingCount: bookingsCount.get(event.id) || 0,
  }));

  // Sort events
  filteredEvents = sortEvents(filteredEvents, sort);

  // Separate user's organization events from others
  const userOrgEvents = filteredEvents.filter((event: any) => 
    userOrganizationIds.includes(event.organization.id)
  );
  
  const otherEvents = filteredEvents.filter((event: any) => 
    !userOrganizationIds.includes(event.organization.id)
  );

  // Get trending events (events with most bookings, limited to upcoming)
  const trendingEvents = filteredEvents
    .filter((e: any) => new Date(e.start_date) > new Date(now))
    .sort((a: any, b: any) => b.bookingCount - a.bookingCount)
    .slice(0, 6);

  // Get statistics
  const stats = {
    totalEvents: filteredEvents.length,
    freeEvents: filteredEvents.filter((e: any) => e.is_free).length,
    totalCapacity: filteredEvents.reduce((sum: number, e: any) => sum + e.total_capacity, 0),
    availableCapacity: filteredEvents.reduce((sum: number, e: any) => sum + e.available_capacity, 0),
    totalBookings: Array.from(bookingsCount.values()).reduce((sum: number, count: number) => sum + count, 0),
  };

  // Pagination
  const eventsPerPage = 12;
  const totalPages = Math.ceil(otherEvents.length / eventsPerPage);
  const paginatedEvents = otherEvents.slice((page - 1) * eventsPerPage, page * eventsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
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

              {/* Enhanced Stats */}
              <div className="flex items-center justify-center gap-8 pt-8 flex-wrap">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{stats.totalEvents}+</div>
                  <div className="text-white/80 text-sm">Live Events</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{stats.totalBookings}+</div>
                  <div className="text-white/80 text-sm">Total Bookings</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{stats.freeEvents}</div>
                  <div className="text-white/80 text-sm">Free Events</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{stats.availableCapacity}</div>
                  <div className="text-white/80 text-sm">Available Tickets</div>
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

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20 pb-20">
        {/* Advanced Filters */}
        <FadeIn delay={0.2}>
          <div className="mb-12">
            <AdvancedEventFilters 
              currentFilter={filter}
              searchQuery={search}
              currentView={view}
              currentSort={sort}
              currentCategory={category}
              currentPriceRange={priceRange}
            />
          </div>
        </FadeIn>

        {/* Statistics Cards */}
        <FadeIn delay={0.25}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card className="border-2 hover:border-purple-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.totalEvents}</div>
                    <div className="text-sm text-muted-foreground">Total Events</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-purple-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <UsersIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.totalBookings}</div>
                    <div className="text-sm text-muted-foreground">Total Bookings</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-purple-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <DollarSignIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.freeEvents}</div>
                    <div className="text-sm text-muted-foreground">Free Events</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-purple-500/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <BarChart3Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stats.availableCapacity}</div>
                    <div className="text-sm text-muted-foreground">Available</div>
                  </div>
                </div>
              </CardContent>
            </Card>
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

        {!error && filteredEvents.length === 0 && (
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

        {!error && filteredEvents.length > 0 && (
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
                  
                  {view === "grid" ? (
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {userOrgEvents.map((event: any) => (
                        <StaggerItem key={event.id}>
                          <EventCard event={event} />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  ) : (
                    <div className="space-y-4">
                      {userOrgEvents.map((event: any, index: number) => (
                        <EventListView key={event.id} event={event} index={index} />
                      ))}
                    </div>
                  )}
                </div>
              </FadeIn>
            )}

            {/* Trending Events Section */}
            {trendingEvents.length > 0 && filter === "upcoming" && (
              <FadeIn delay={0.35}>
                <div className="mb-16">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <TrendingUpIcon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-4xl font-bold">Trending Now</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Most Popular
                    </Badge>
                  </div>
                  
                  <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trendingEvents.slice(0, 3).map((event: any) => (
                      <StaggerItem key={event.id}>
                        <EventCard event={event} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeIn>
            )}

            {/* All Events Section */}
            {paginatedEvents.length > 0 && (
              <FadeIn delay={0.4}>
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-4xl font-bold">All Events</h2>
                      <p className="text-muted-foreground mt-2">
                        Showing {((page - 1) * eventsPerPage) + 1} - {Math.min(page * eventsPerPage, otherEvents.length)} of {otherEvents.length} events
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {otherEvents.length} Events
                    </Badge>
                  </div>

                  {view === "grid" ? (
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {paginatedEvents.map((event: any) => (
                        <StaggerItem key={event.id}>
                          <EventCard event={event} />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  ) : (
                    <div className="space-y-4">
                      {paginatedEvents.map((event: any, index: number) => (
                        <EventListView key={event.id} event={event} index={index} />
                      ))}
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <Link
                        href={`/events?${new URLSearchParams({
                          ...(filter && { filter }),
                          ...(search && { search }),
                          ...(category !== "all" && { category }),
                          ...(priceRange !== "all" && { priceRange }),
                          ...(sort && { sort }),
                          ...(view && { view }),
                          page: String(Math.max(1, page - 1)),
                        }).toString()}`}
                        className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                          page === 1
                            ? "border-gray-200 text-gray-400 cursor-not-allowed"
                            : "border-purple-200 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/20"
                        }`}
                      >
                        Previous
                      </Link>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                        .map((p, idx, arr) => (
                          <div key={p} className="flex items-center gap-2">
                            {idx > 0 && arr[idx - 1] !== p - 1 && (
                              <span className="px-2">...</span>
                            )}
                            <Link
                              href={`/events?${new URLSearchParams({
                                ...(filter && { filter }),
                                ...(search && { search }),
                                ...(category !== "all" && { category }),
                                ...(priceRange !== "all" && { priceRange }),
                                ...(sort && { sort }),
                                ...(view && { view }),
                                page: String(p),
                              }).toString()}`}
                              className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                                p === page
                                  ? "border-purple-500 bg-purple-500 text-white"
                                  : "border-gray-200 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/20"
                              }`}
                            >
                              {p}
                            </Link>
                          </div>
                        ))}
                      
                      <Link
                        href={`/events?${new URLSearchParams({
                          ...(filter && { filter }),
                          ...(search && { search }),
                          ...(category !== "all" && { category }),
                          ...(priceRange !== "all" && { priceRange }),
                          ...(sort && { sort }),
                          ...(view && { view }),
                          page: String(Math.min(totalPages, page + 1)),
                        }).toString()}`}
                        className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                          page === totalPages
                            ? "border-gray-200 text-gray-400 cursor-not-allowed"
                            : "border-purple-200 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/20"
                        }`}
                      >
                        Next
                      </Link>
                    </div>
                  )}
                </div>
              </FadeIn>
            )}
          </>
        )}

        {/* Bottom CTA Section */}
        {filteredEvents.length > 0 && (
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
