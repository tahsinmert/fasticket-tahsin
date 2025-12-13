import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { MagazineEventCard } from "@/components/events/magazine-event-card";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import Image from "next/image";
import { 
  TrendingUpIcon, 
  ZapIcon,
  StarIcon,
  CalendarIcon,
  ArrowRightIcon,
  SparklesIcon,
  FlameIcon,
  ClockIcon,
  MapPinIcon,
  UsersIcon,
  DollarSignIcon,
  BarChart3Icon,
  TrendingDownIcon,
  AwardIcon,
  RocketIcon,
  EyeIcon,
  HeartIcon
} from "lucide-react";
import { TrendingFilters } from "@/components/trending/trending-filters";
import { TrendingStats } from "@/components/trending/trending-stats";

interface PageProps {
  searchParams: Promise<{
    period?: "today" | "week" | "month" | "all";
    category?: "booked" | "selling" | "capacity" | "recent" | "upcoming" | "revenue";
    location?: string;
    price?: "free" | "paid" | "all";
  }>;
}

export default async function TrendingPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const supabase = await createClient();
  
  const period = params.period || "all";
  const category = params.category || "booked";
  const location = params.location || "";
  const price = params.price || "all";

  // Calculate date ranges based on period
  const now = new Date();
  let startDate: Date | null = null;
  
  if (period === "today") {
    startDate = new Date(now.setHours(0, 0, 0, 0));
  } else if (period === "week") {
    startDate = new Date(now);
    startDate.setDate(now.getDate() - 7);
  } else if (period === "month") {
    startDate = new Date(now);
    startDate.setMonth(now.getMonth() - 1);
  }

  // Get all bookings with date filtering
  let bookingsQuery = supabase
    .from("bookings")
    .select("event_id, created_at, total_price, quantity")
    .eq("status", "confirmed");

  if (startDate) {
    bookingsQuery = bookingsQuery.gte("created_at", startDate.toISOString());
  }

  const { data: bookings } = await bookingsQuery;

  // Count bookings per event and calculate metrics
  const eventMetrics: Record<string, {
    bookingCount: number;
    totalRevenue: number;
    totalTickets: number;
    recentBookings: number;
  }> = {};

  bookings?.forEach((booking) => {
    if (!eventMetrics[booking.event_id]) {
      eventMetrics[booking.event_id] = {
        bookingCount: 0,
        totalRevenue: 0,
        totalTickets: 0,
        recentBookings: 0,
      };
    }
    eventMetrics[booking.event_id].bookingCount += 1;
    eventMetrics[booking.event_id].totalRevenue += Number(booking.total_price) || 0;
    eventMetrics[booking.event_id].totalTickets += booking.quantity || 0;
    
    // Recent bookings (last 24 hours)
    const bookingDate = new Date(booking.created_at);
    const hoursAgo = (now.getTime() - bookingDate.getTime()) / (1000 * 60 * 60);
    if (hoursAgo <= 24) {
      eventMetrics[booking.event_id].recentBookings += 1;
    }
  });

  // Get all published upcoming events
  let eventsQuery = supabase
    .from("events")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("status", "published")
    .gt("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(200);

  // Apply location filter
  if (location) {
    eventsQuery = eventsQuery.ilike("location", `%${location}%`);
  }

  // Apply price filter
  if (price === "free") {
    eventsQuery = eventsQuery.eq("is_free", true);
  } else if (price === "paid") {
    eventsQuery = eventsQuery.eq("is_free", false);
  }

  const { data: allEvents } = await eventsQuery;

  // Enrich events with metrics
  const enrichedEvents = allEvents?.map((event) => {
    const metrics = eventMetrics[event.id] || {
      bookingCount: 0,
      totalRevenue: 0,
      totalTickets: 0,
      recentBookings: 0,
    };
    
    const capacityUsage = event.total_capacity > 0 
      ? ((event.total_capacity - event.available_capacity) / event.total_capacity) * 100 
      : 0;
    
    const daysUntilEvent = Math.ceil(
      (new Date(event.start_date).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    const salesVelocity = metrics.recentBookings > 0 
      ? metrics.recentBookings / Math.max(daysUntilEvent, 1)
      : 0;

    return {
      ...event,
      ...metrics,
      capacityUsage,
      daysUntilEvent,
      salesVelocity,
    };
  }) || [];

  // Calculate overall statistics
  const totalEvents = enrichedEvents.length;
  const totalBookings = enrichedEvents.reduce((sum, e) => sum + e.bookingCount, 0);
  const totalRevenue = enrichedEvents.reduce((sum, e) => sum + e.totalRevenue, 0);
  const totalTickets = enrichedEvents.reduce((sum, e) => sum + e.totalTickets, 0);
  const avgCapacityUsage = enrichedEvents.length > 0
    ? enrichedEvents.reduce((sum, e) => sum + e.capacityUsage, 0) / enrichedEvents.length
    : 0;

  // Sort events based on category
  let sortedEvents: typeof enrichedEvents = [];
  
  if (category === "booked") {
    sortedEvents = [...enrichedEvents].sort((a, b) => b.bookingCount - a.bookingCount);
  } else if (category === "selling") {
    sortedEvents = [...enrichedEvents].sort((a, b) => b.salesVelocity - a.salesVelocity);
  } else if (category === "capacity") {
    sortedEvents = [...enrichedEvents].sort((a, b) => b.capacityUsage - a.capacityUsage);
  } else if (category === "recent") {
    sortedEvents = [...enrichedEvents].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  } else if (category === "upcoming") {
    sortedEvents = [...enrichedEvents].sort((a, b) => a.daysUntilEvent - b.daysUntilEvent);
  } else if (category === "revenue") {
    sortedEvents = [...enrichedEvents].sort((a, b) => b.totalRevenue - a.totalRevenue);
  }

  // Get top events for different sections
  const topBooked = sortedEvents.slice(0, 6);
  const fastestSelling = [...enrichedEvents]
    .sort((a, b) => b.salesVelocity - a.salesVelocity)
    .slice(0, 6);
  const highestCapacity = [...enrichedEvents]
    .sort((a, b) => b.capacityUsage - a.capacityUsage)
    .slice(0, 6);
  const recentlyAdded = [...enrichedEvents]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 6);
  const upcomingSoon = [...enrichedEvents]
    .filter(e => e.daysUntilEvent <= 7)
    .sort((a, b) => a.daysUntilEvent - b.daysUntilEvent)
    .slice(0, 6);
  const topRevenue = [...enrichedEvents]
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 6);

  // Featured event (top booked)
  const featuredEvent = topBooked[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Massive Gradient */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/image.png"
            alt="Trending Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/85 via-red-500/85 to-pink-500/85 dark:from-orange-900/85 dark:via-red-900/85 dark:to-pink-900/85"></div>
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
                <FlameIcon className="w-4 h-4 text-white animate-pulse" />
                <span className="text-white text-sm font-medium">Hot Right Now</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight">
                Trending
                <br />
                <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                  Events
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
                Discover the most popular events everyone's talking about. Real-time insights and trending analytics.
              </p>

              {/* Advanced Stats */}
              <TrendingStats 
                totalEvents={totalEvents}
                totalBookings={totalBookings}
                totalRevenue={totalRevenue}
                avgCapacityUsage={avgCapacityUsage}
              />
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
        {/* Advanced Filters */}
        <FadeIn delay={0.2}>
          <div className="mb-12">
            <TrendingFilters 
              currentPeriod={period}
              currentCategory={category}
              currentLocation={location}
              currentPrice={price}
            />
          </div>
        </FadeIn>

        {/* Featured Event - Hero Card */}
        {featuredEvent && (
          <FadeIn delay={0.3}>
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <AwardIcon className="w-8 h-8 text-yellow-500" />
                <h2 className="text-4xl font-bold">Featured Trending Event</h2>
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 text-lg px-4 py-1">
                  #1 Trending
                </Badge>
              </div>
              
              <Link href={`/events/${featuredEvent.slug}`}>
                <Card className="group relative overflow-hidden border-2 border-yellow-500/50 hover:border-yellow-500 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/30">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image Side */}
                    <div className="relative h-[400px] md:h-auto overflow-hidden">
                      {featuredEvent.cover_image_url ? (
                        <Image
                          src={featuredEvent.cover_image_url}
                          alt={featuredEvent.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500"></div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
                      
                      {/* Stats Overlay */}
                      <div className="absolute top-6 left-6 flex flex-col gap-3">
                        <Badge className="bg-yellow-500 text-white border-0 text-base px-4 py-2">
                          <TrendingUpIcon className="w-4 h-4 mr-2" />
                          {featuredEvent.bookingCount} Bookings
                        </Badge>
                        {featuredEvent.capacityUsage > 80 && (
                          <Badge className="bg-red-500 text-white border-0 text-base px-4 py-2">
                            <ZapIcon className="w-4 h-4 mr-2" />
                            {Math.round(featuredEvent.capacityUsage)}% Full
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-background to-muted/30">
                      <div className="space-y-6">
                        <div>
                          <Badge variant="outline" className="mb-4">
                            {featuredEvent.organization.name}
                          </Badge>
                          <h3 className="text-4xl md:text-5xl font-black mb-4 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                            {featuredEvent.title}
                          </h3>
                          {featuredEvent.description && (
                            <p className="text-muted-foreground text-lg line-clamp-3">
                              {featuredEvent.description}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-muted/50">
                            <div className="flex items-center gap-2 mb-2">
                              <CalendarIcon className="w-5 h-5 text-purple-600" />
                              <span className="text-sm text-muted-foreground">Date</span>
                            </div>
                            <p className="font-bold">
                              {new Date(featuredEvent.start_date).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </p>
                          </div>
                          
                          {featuredEvent.location && (
                            <div className="p-4 rounded-xl bg-muted/50">
                            <div className="flex items-center gap-2 mb-2">
                              <MapPinIcon className="w-5 h-5 text-pink-600" />
                              <span className="text-sm text-muted-foreground">Location</span>
                            </div>
                            <p className="font-bold line-clamp-1">{featuredEvent.location}</p>
                          </div>
                          )}

                          <div className="p-4 rounded-xl bg-muted/50">
                            <div className="flex items-center gap-2 mb-2">
                              <UsersIcon className="w-5 h-5 text-orange-600" />
                              <span className="text-sm text-muted-foreground">Capacity</span>
                            </div>
                            <p className="font-bold">
                              {featuredEvent.available_capacity}/{featuredEvent.total_capacity}
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-muted/50">
                            <div className="flex items-center gap-2 mb-2">
                              <DollarSignIcon className="w-5 h-5 text-green-600" />
                              <span className="text-sm text-muted-foreground">Revenue</span>
                            </div>
                            <p className="font-bold">
                              ${featuredEvent.totalRevenue.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                          <Button size="lg" className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                            View Event Details
                            <ArrowRightIcon className="w-4 h-4 ml-2" />
                          </Button>
                          {featuredEvent.is_free ? (
                            <Badge className="bg-green-500 text-white text-lg px-6 py-2">
                              FREE
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-lg px-6 py-2">
                              ${featuredEvent.ticket_price}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </FadeIn>
        )}

        {/* Category-based Sections */}
        <div className="space-y-16">
          {/* Most Booked Events */}
          {category === "booked" && topBooked.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <TrendingUpIcon className="w-8 h-8 text-orange-600" />
                    <h2 className="text-4xl font-bold">Most Booked Events</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {topBooked.length} Events
                    </Badge>
                  </div>
                  <Link href="/events">
                    <Button variant="outline" size="lg">
                      View All
                      <ArrowRightIcon className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topBooked.map((event: any, index: number) => (
                    <StaggerItem key={event.id}>
                      <div className="relative">
                        <EventCard event={event} />
                        {index === 0 && (
                          <Badge className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 z-10">
                            <StarIcon className="w-3 h-3 mr-1" />
                            #1
                          </Badge>
                        )}
                        {event.bookingCount > 0 && (
                          <Badge className="absolute top-4 left-4 bg-orange-500 text-white border-0 z-10">
                            <TrendingUpIcon className="w-3 h-3 mr-1" />
                            {event.bookingCount}
                          </Badge>
                        )}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* Fastest Selling Events */}
          {category === "selling" && fastestSelling.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <RocketIcon className="w-8 h-8 text-pink-600" />
                    <h2 className="text-4xl font-bold">Fastest Selling Events</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Hot Tickets
                    </Badge>
                  </div>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {fastestSelling.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <div className="relative">
                        <EventCard event={event} />
                        <Badge className="absolute top-4 right-4 bg-pink-500 text-white border-0 z-10">
                          <ZapIcon className="w-3 h-3 mr-1" />
                          {event.recentBookings} today
                        </Badge>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* Highest Capacity Usage */}
          {category === "capacity" && highestCapacity.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <BarChart3Icon className="w-8 h-8 text-red-600" />
                    <h2 className="text-4xl font-bold">Filling Fast</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Limited Spots
                    </Badge>
                  </div>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {highestCapacity.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <div className="relative">
                        <EventCard event={event} />
                        {event.capacityUsage > 80 && (
                          <Badge className="absolute top-4 right-4 bg-red-500 text-white border-0 z-10">
                            <FlameIcon className="w-3 h-3 mr-1" />
                            {Math.round(event.capacityUsage)}% full
                          </Badge>
                        )}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* Recently Added */}
          {category === "recent" && recentlyAdded.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <ClockIcon className="w-8 h-8 text-blue-600" />
                    <h2 className="text-4xl font-bold">Just Added</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Fresh Events
                    </Badge>
                  </div>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentlyAdded.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <EventCard event={event} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* Upcoming Soon */}
          {category === "upcoming" && upcomingSoon.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="w-8 h-8 text-purple-600" />
                    <h2 className="text-4xl font-bold">Upcoming Soon</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Next 7 Days
                    </Badge>
                  </div>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingSoon.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <div className="relative">
                        <EventCard event={event} />
                        <Badge className="absolute top-4 right-4 bg-purple-500 text-white border-0 z-10">
                          <ClockIcon className="w-3 h-3 mr-1" />
                          {event.daysUntilEvent}d left
                        </Badge>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* Top Revenue */}
          {category === "revenue" && topRevenue.length > 0 && (
            <FadeIn delay={0.4}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <DollarSignIcon className="w-8 h-8 text-green-600" />
                    <h2 className="text-4xl font-bold">Top Revenue Generators</h2>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      High Value
                    </Badge>
                  </div>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topRevenue.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <div className="relative">
                        <EventCard event={event} />
                        {event.totalRevenue > 0 && (
                          <Badge className="absolute top-4 right-4 bg-green-500 text-white border-0 z-10">
                            <DollarSignIcon className="w-3 h-3 mr-1" />
                            ${(event.totalRevenue / 1000).toFixed(0)}k
                          </Badge>
                        )}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}

          {/* All Categories Grid View */}
          {sortedEvents.length > 0 && (
            <FadeIn delay={0.5}>
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-bold">All Trending Events</h2>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {sortedEvents.length} Events
                  </Badge>
                </div>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedEvents.slice(0, 12).map((event: any) => (
                    <StaggerItem key={event.id}>
                      <EventCard event={event} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          )}
        </div>

        {/* Empty State */}
        {sortedEvents.length === 0 && (
          <FadeIn delay={0.3}>
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-4">
                <TrendingUpIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold mb-2">No trending events found</p>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or check back later
              </p>
              <Link href="/events">
                <Button size="lg">
                  Browse All Events
                  <ArrowRightIcon className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        )}

        {/* Bottom CTA Section */}
        {sortedEvents.length > 0 && (
          <FadeIn delay={0.6}>
            <div className="mt-20 mb-20 relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 p-12 text-center">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
              
              <div className="relative z-10 space-y-4">
                <h3 className="text-4xl font-black text-white">Want to see your event trending?</h3>
                <p className="text-xl text-white/90">Create your own amazing event and join the trending list</p>
                <div className="pt-4">
                  <Link 
                    href="/organizations/create"
                    className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all hover:scale-105"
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
