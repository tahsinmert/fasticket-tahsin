import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { FadeIn } from "@/components/animations/fade-in";
import Image from "next/image";
import { 
  TrendingUpIcon, 
  ZapIcon,
  StarIcon,
  CalendarIcon,
  ArrowRightIcon,
  SparklesIcon
} from "lucide-react";

export default async function TrendingPage() {
  const supabase = await createClient();

  // Get trending events (events with most bookings)
  const { data: bookings } = await supabase
    .from("bookings")
    .select("event_id")
    .eq("status", "confirmed");

  // Count bookings per event
  const eventBookingCounts: Record<string, number> = {};
  bookings?.forEach((booking) => {
    eventBookingCounts[booking.event_id] = (eventBookingCounts[booking.event_id] || 0) + 1;
  });

  // Get all published upcoming events
  const { data: allEvents } = await supabase
    .from("events")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("status", "published")
    .gt("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(100);

  // Sort by booking count and get top events
  const trendingEvents = allEvents
    ?.map((event) => ({
      ...event,
      bookingCount: eventBookingCounts[event.id] || 0,
    }))
    .sort((a, b) => b.bookingCount - a.bookingCount)
    .slice(0, 12) || [];

  // Get most popular (by capacity usage)
  const popularEvents = allEvents
    ?.map((event) => ({
      ...event,
      capacityUsage: event.total_capacity > 0 
        ? ((event.total_capacity - event.available_capacity) / event.total_capacity) * 100 
        : 0,
    }))
    .sort((a, b) => b.capacityUsage - a.capacityUsage)
    .slice(0, 6) || [];

  // Get recently added events
  const recentEvents = allEvents
    ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 6) || [];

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
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/80 via-red-500/80 to-pink-500/80 dark:from-orange-900/80 dark:via-red-900/80 dark:to-pink-900/80"></div>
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
                <ZapIcon className="w-4 h-4 text-white" />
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
                Discover the most popular events everyone's talking about
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{trendingEvents.length}</div>
                  <div className="text-white/80 text-sm">Trending Now</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{popularEvents.length}</div>
                  <div className="text-white/80 text-sm">Filling Fast</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{recentEvents.length}</div>
                  <div className="text-white/80 text-sm">Just Added</div>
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
      {/* Trending Events */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUpIcon className="w-6 h-6 text-orange-600" />
              <h2 className="text-3xl font-bold">Most Booked Events</h2>
            </div>
            <Link href="/events">
              <Button variant="outline">
                View All Events
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {trendingEvents.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {trendingEvents.map((event: any) => (
                <div key={event.id} className="relative">
                  <EventCard event={event} />
                  {event.bookingCount > 0 && (
                    <Badge 
                      className="absolute top-4 right-4 bg-orange-500 text-white"
                    >
                      <ZapIcon className="w-3 h-3 mr-1" />
                      {event.bookingCount} booked
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No trending events found</p>
            </div>
          )}

          {/* Popular Events (by capacity) */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-8">
              <StarIcon className="w-6 h-6 text-yellow-600" />
              <h2 className="text-3xl font-bold">Filling Fast</h2>
            </div>
          </div>

          {popularEvents.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {popularEvents.map((event: any) => (
                <div key={event.id} className="relative">
                  <EventCard event={event} />
                  {event.capacityUsage > 50 && (
                    <Badge 
                      className="absolute top-4 right-4 bg-red-500 text-white"
                    >
                      {Math.round(event.capacityUsage)}% full
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          ) : null}

          {/* Recently Added */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-8">
              <CalendarIcon className="w-6 h-6 text-blue-600" />
              <h2 className="text-3xl font-bold">Just Added</h2>
            </div>
          </div>

          {recentEvents.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentEvents.map((event: any) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : null}
        </div>
      </section>
      </div>
    </div>
  );
}

