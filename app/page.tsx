// Modern Ultra Homepage - Enhanced & Detailed

import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { EventCountdown } from "@/components/events/event-countdown";
import { HomeSearchBar } from "@/components/home/search-bar";
import { AnimatedHero } from "@/components/home/animated-hero";
import { AnimatedSection, StaggerItem } from "@/components/home/animated-section";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { MagneticHover } from "@/components/animations/magnetic-hover";
import { FloatingElement } from "@/components/animations/floating-elements";
import { GlowEffect } from "@/components/animations/glow-effect";
import { GradientShimmer } from "@/components/animations/gradient-shimmer";
import Image from "next/image";
import { 
  ArrowRightIcon, 
  CalendarIcon, 
  SparklesIcon, 
  MapPinIcon,
  TrendingUpIcon,
  RocketIcon,
  ZapIcon,
  StarIcon,
  ShieldCheckIcon,
  TrophyIcon,
  SearchIcon,
  UsersIcon,
  Building2Icon,
  TicketIcon,
  MailIcon,
  ChevronDownIcon,
  MessageSquareIcon,
  HelpCircleIcon
} from "lucide-react";

export default async function HomePage() {
  const supabase = await createClient();

  // Get upcoming events
  const { data: upcomingEvents } = await supabase
    .from("events")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("status", "published")
    .gt("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(12);

  // Get real statistics
  const { count: totalEvents } = await supabase
    .from("events")
    .select("*", { count: "exact", head: true })
    .eq("status", "published")
    .gt("start_date", new Date().toISOString());

  const { count: totalBookings } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("status", "confirmed");

  const { count: totalOrganizations } = await supabase
    .from("organizations")
    .select("*", { count: "exact", head: true });

  // Get events with booking counts for trending
  const { data: allEvents } = await supabase
    .from("events")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("status", "published")
    .gt("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(50);

  // Get booking counts for each event
  const eventIds = allEvents?.map(e => e.id) || [];
  const { data: bookings } = await supabase
    .from("bookings")
    .select("event_id, quantity")
    .eq("status", "confirmed")
    .in("event_id", eventIds);

  const bookingCounts: Record<string, number> = {};
  bookings?.forEach(b => {
    bookingCounts[b.event_id] = (bookingCounts[b.event_id] || 0) + (b.quantity || 1);
  });

  // Enrich events with booking counts and sort by popularity
  const enrichedEvents = allEvents?.map(event => ({
    ...event,
    bookingCount: bookingCounts[event.id] || 0
  })).sort((a, b) => b.bookingCount - a.bookingCount) || [];

  const featuredEvents = enrichedEvents.slice(0, 3);
  const trendingEvents = enrichedEvents.slice(0, 6);
  const otherEvents = upcomingEvents?.slice(3) || [];

  // Get popular organizations
  const { data: organizations } = await supabase
    .from("organizations")
    .select(`
      *,
      events:events!inner(id)
    `)
    .eq("events.status", "published")
    .limit(6);

  const featuredEventsOriginal = upcomingEvents?.slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Animated */}
      <AnimatedHero 
        totalEvents={totalEvents}
        totalBookings={totalBookings}
        totalOrganizations={totalOrganizations}
      />

      {/* Featured Events - Modern Etkinlik Tasarımı */}
      {featuredEventsOriginal.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 -mt-12 relative z-20 py-20">
          <div className="mb-16">
            {/* Section Header - Modern */}
            <FadeIn delay={0.2}>
              <div className="text-center mb-12">
                <FloatingElement delay={0} duration={3}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                    <TrendingUpIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Trending Now</span>
                  </div>
                </FloatingElement>
                <SlideUp delay={0.3}>
                  <h2 className="text-4xl md:text-5xl font-bold mb-3">
                    Featured Events
                  </h2>
                </SlideUp>
                <FadeIn delay={0.4}>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Discover the most exciting events happening around you
                  </p>
                </FadeIn>
              </div>
            </FadeIn>
              
            {/* Asymmetric Grid Layout - Yaratıcı Tasarım */}
            <StaggerContainer staggerDelay={0.15}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {featuredEventsOriginal.map((event: any, index: number) => {
                const isFirst = index === 0;
                const eventWithBookings = enrichedEvents.find(e => e.id === event.id);
                return (
                  <StaggerItem key={event.id}>
                    <MagneticHover strength={0.2}>
                      <Link
                        href={`/events/${event.slug}`}
                        className={`group relative overflow-hidden rounded-3xl block ${
                          isFirst 
                            ? 'md:col-span-7 md:row-span-2 min-h-[500px]' 
                            : index === 1
                            ? 'md:col-span-5 min-h-[300px]'
                            : 'md:col-span-5 min-h-[300px]'
                        }`}
                      >
                      <div className="relative h-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-2xl">
                        {/* Background Image with Overlay */}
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
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                      </div>

                        {/* Decorative Corner Element */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-600/20 to-transparent rounded-bl-full"></div>

                        {/* Countdown Timer */}
                        {isFirst && (
                          <div className="absolute top-6 left-6 z-10">
                            <div className="bg-black/60 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
                              <div className="text-xs text-white/80 mb-1">Starts in</div>
                              <EventCountdown startDate={event.start_date} />
                            </div>
                          </div>
                        )}

                        {/* Content */}
                        <div className={`absolute inset-0 p-6 ${isFirst ? 'md:p-10' : 'p-6'} flex flex-col justify-end`}>
                          <div className="space-y-4">
                            {/* Badges - Modern Style */}
                            <div className="flex items-center gap-2 flex-wrap">
                              {isFirst && (
                                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg">
                                  Featured
                                </Badge>
                              )}
                              {eventWithBookings && eventWithBookings.bookingCount > 0 && (
                                <Badge className="bg-orange-500 text-white border-0">
                                  {eventWithBookings.bookingCount} Booked
                                </Badge>
                              )}
                              <Badge className="bg-white/95 dark:bg-gray-900/95 text-gray-900 dark:text-white backdrop-blur-sm">
                                {event.is_free ? 'Free Entry' : `$${event.ticket_price}`}
                              </Badge>
                          </div>

                            {/* Title with Accent Line */}
                            <div className="space-y-2">
                              <div className="w-12 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                              <h3 className={`font-bold text-white leading-tight ${
                                isFirst ? 'text-3xl md:text-4xl' : 'text-2xl'
                              }`}>
                            {event.title}
                          </h3>
                            </div>

                            {/* Meta Info - Modern Layout */}
                            <div className="flex items-center gap-4 text-white/90 text-sm flex-wrap">
                              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full">
                                <CalendarIcon className="w-4 h-4" />
                                <span className="font-medium">
                                  {new Date(event.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                              </div>
                              {event.location && (
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full">
                                  <MapPinIcon className="w-4 h-4" />
                                  <span className="font-medium line-clamp-1">{event.location}</span>
                              </div>
                            )}
                          </div>

                            {/* Organization - Subtle */}
                            <div className="pt-2 border-t border-white/10">
                              <p className="text-white/70 text-sm font-medium">
                                Organized by <span className="text-white font-semibold">{event.organization.name}</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Hover Overlay Effect */}
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/0 via-transparent to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                      </div>
                    </Link>
                  </MagneticHover>
                </StaggerItem>
              );
            })}
              </div>
            </StaggerContainer>
          </div>
        </div>
      )}

      {/* Trending Events - Most Booked */}
      {trendingEvents.length > 0 && (
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-50/30 to-background dark:via-purple-950/10"></div>
          <div className="container mx-auto max-w-7xl px-4 relative z-10">
            <FadeIn delay={0.2}>
              <div className="text-center mb-16">
                <FloatingElement delay={0} duration={3}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-4">
                    <TrophyIcon className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">Most Popular</span>
                  </div>
                </FloatingElement>
                <SlideUp delay={0.3}>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Trending Events
                  </h2>
                </SlideUp>
                <FadeIn delay={0.4}>
                  <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                    The most booked events everyone is talking about
                  </p>
                </FadeIn>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {trendingEvents.map((event: any) => (
                  <StaggerItem key={event.id}>
                    <MagneticHover strength={0.15}>
                      <Link href={`/events/${event.slug}`} className="group">
                  <Card className="h-full overflow-hidden border-2 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20">
                    <div className="relative aspect-video overflow-hidden">
                      {event.cover_image_url ? (
                        <img 
                          src={event.cover_image_url} 
                          alt={event.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500"></div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-orange-500 text-white border-0 font-bold">
                          {event.bookingCount || 0} Booked
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <EventCountdown startDate={event.start_date} />
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {event.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarIcon className="w-4 h-4" />
                        {new Date(event.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        {event.location && (
                          <>
                            <span>•</span>
                            <MapPinIcon className="w-4 h-4" />
                            <span className="line-clamp-1">{event.location}</span>
                          </>
                        )}
                      </div>
                    </CardHeader>
                  </Card>
                    </Link>
                  </MagneticHover>
                </StaggerItem>
              ))}
              </div>
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* More Events - Modern Grid Tasarımı */}
      {otherEvents && otherEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 py-20">
          <FadeIn delay={0.2}>
            <div className="text-center mb-12">
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold mb-3">
                  Explore More Events
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                  Discover a world of experiences waiting for you
                </p>
              </FadeIn>
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                  <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                    {otherEvents.length} amazing events
                  </span>
                </div>
              </FloatingElement>
            </div>
          </FadeIn>
          
          <StaggerContainer staggerDelay={0.1}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherEvents.slice(0, 6).map((event: any) => (
                <StaggerItem key={event.id}>
                  <MagneticHover strength={0.1}>
                    <EventCard event={event} />
                  </MagneticHover>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
          
          {otherEvents.length > 6 && (
            <FadeIn delay={0.6}>
              <div className="mt-16 text-center flex gap-4 justify-center flex-wrap">
                <GlowEffect color="rgba(147, 51, 234, 0.4)">
                  <Link href="/events">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg">
                      View All Events
                      <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </GlowEffect>
                <GlowEffect color="rgba(147, 51, 234, 0.2)">
                  <Link href="/search">
                    <Button size="lg" variant="outline" className="shadow-lg">
                      <SearchIcon className="w-5 h-5 mr-2" />
                      Search Events
                    </Button>
                  </Link>
                </GlowEffect>
              </div>
            </FadeIn>
          )}
        </div>
      )}

      {/* Popular Organizers */}
      {organizations && organizations.length > 0 && (
        <section className="py-24 md:py-32">
          <div className="container mx-auto max-w-7xl px-4">
            <FadeIn delay={0.2}>
              <div className="text-center mb-16">
                <FloatingElement delay={0} duration={3}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                    <Building2Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Top Organizers</span>
                  </div>
                </FloatingElement>
                <SlideUp delay={0.3}>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Popular Organizers
                  </h2>
                </SlideUp>
                <FadeIn delay={0.4}>
                  <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                    Trusted organizers creating amazing experiences
                  </p>
                </FadeIn>
              </div>
            </FadeIn>

            <StaggerContainer staggerDelay={0.1}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {organizations.slice(0, 6).map((org: any) => (
                  <StaggerItem key={org.id}>
                    <MagneticHover strength={0.15}>
                      <Link href={`/organizations/${org.slug}`} className="group">
                  <Card className="h-full overflow-hidden border-2 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        {org.logo_url ? (
                          <img 
                            src={org.logo_url} 
                            alt={org.name}
                            className="w-16 h-16 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                            {org.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="flex-1">
                          <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {org.name}
                          </CardTitle>
                          {org.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                              {org.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          <span>Events</span>
                        </div>
                        <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                    </Link>
                  </MagneticHover>
                </StaggerItem>
              ))}
              </div>
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* How It Works - Yaratıcı Timeline Tasarımı */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-50/50 via-pink-50/30 to-orange-50/50 dark:from-purple-950/20 dark:via-pink-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                  <ZapIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Simple Process</span>
                </div>
              </FloatingElement>
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  How It Works
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Get started in three simple steps and join amazing events
                </p>
              </FadeIn>
            </div>
          </FadeIn>

          {/* Timeline Style Layout */}
          <div className="relative">
            {/* Connecting Line - Desktop Only */}
            <FadeIn delay={0.5}>
              <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-200 via-pink-200 to-orange-200 dark:from-purple-800 dark:via-pink-800 dark:to-orange-800"></div>
            </FadeIn>
            
            <StaggerContainer staggerDelay={0.2}>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop', title: 'Discover Events', desc: 'Browse through hundreds of amazing events happening near you or online', gradient: 'from-purple-500 to-purple-600' },
                  { image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&h=600&fit=crop', title: 'Book Instantly', desc: 'Secure your spot with just a few clicks. Fast, easy, and completely secure', gradient: 'from-pink-500 to-pink-600' },
                  { image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop', title: 'Enjoy Experience', desc: 'Show up and have an amazing time. Your ticket is ready in your profile', gradient: 'from-orange-500 to-orange-600' }
                ].map((step, index) => (
                  <StaggerItem key={index}>
                    <MagneticHover strength={0.2}>
                      <div className="group relative overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image 
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>
                  </div>

                  {/* Step Number Circle */}
                  <div className="absolute -top-4 -right-4 z-10">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg border-4 border-background`}>
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 min-h-[300px] flex flex-col justify-end">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                      </div>
                    </MagneticHover>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Event Categories - Modern Card Grid */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto max-w-7xl px-4">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Explore Categories
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Find events that match your interests and passions
                </p>
              </FadeIn>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.15}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop', title: 'Music', desc: 'Concerts & Festivals', href: '/events?category=music', gradient: 'from-purple-500 to-pink-500' },
                { image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop', title: 'Education', desc: 'Workshops & Seminars', href: '/events?category=education', gradient: 'from-blue-500 to-purple-500' },
                { image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop', title: 'Social', desc: 'Parties & Meetups', href: '/events?category=social', gradient: 'from-pink-500 to-orange-500' },
                { image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop', title: 'Sports', desc: 'Games & Tournaments', href: '/events?category=sports', gradient: 'from-orange-500 to-red-500' }
              ].map((category, index) => (
                <StaggerItem key={index}>
                  <MagneticHover strength={0.2}>
                    <GradientShimmer>
                      <Link href={category.href} className="group block h-full">
                <div className="relative h-64 overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image 
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"></div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-6 flex flex-col justify-end">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${category.gradient} text-white text-xs font-semibold mb-3 w-fit`}>
                      <span>{category.title}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.title}
                    </h3>
                    <p className="text-white/90 text-sm">{category.desc}</p>
                    
                    {/* Hover Arrow */}
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRightIcon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                      </Link>
                    </GradientShimmer>
                  </MagneticHover>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Us - Feature Cards with Icons */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-50/30 to-background dark:via-purple-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                  <StarIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Why Choose Us</span>
                </div>
              </FloatingElement>
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Why Choose FasTicket?
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  The best platform for discovering and managing events
                </p>
              </FadeIn>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.15}>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', title: 'Lightning Fast', desc: 'Create and publish events in minutes. Our streamlined process gets you live instantly.', gradient: 'from-purple-500 to-pink-500' },
                { image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop', title: 'Secure & Safe', desc: 'Your data and payments are protected with enterprise-grade security.', gradient: 'from-blue-500 to-purple-500' },
                { image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop', title: 'Community First', desc: 'Connect with amazing people and build lasting relationships.', gradient: 'from-pink-500 to-orange-500' }
              ].map((feature, index) => (
                <StaggerItem key={index}>
                  <MagneticHover strength={0.2}>
                    <div className="group relative overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image 
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>
                </div>

                {/* Content */}
                <div className="relative p-8 min-h-[350px] flex flex-col justify-end">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${feature.gradient} text-white text-xs font-semibold mb-4 w-fit`}>
                    <span>Feature</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/90 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
                    </div>
                  </MagneticHover>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-pink-50/20 to-background dark:via-pink-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.2}>
            <div className="text-center mb-16">
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 dark:bg-pink-900/30 rounded-full mb-4">
                  <StarIcon className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                  <span className="text-sm font-semibold text-pink-600 dark:text-pink-400">What People Say</span>
                </div>
              </FloatingElement>
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Loved by Thousands
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Join thousands of happy event-goers and organizers
                </p>
              </FadeIn>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.15}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
              {
                name: "Sarah Johnson",
                role: "Event Organizer",
                content: "FasTicket has transformed how I manage events. The platform is intuitive, and ticket sales have increased by 300%!",
                rating: 5,
                avatar: "SJ"
              },
              {
                name: "Michael Chen",
                role: "Music Festival Attendee",
                content: "Found the perfect concert tickets in minutes. The booking process was seamless, and I loved the QR code entry system.",
                rating: 5,
                avatar: "MC"
              },
              {
                name: "Emily Rodriguez",
                role: "Workshop Host",
                content: "As a workshop organizer, FasTicket makes it so easy to create and promote events. My attendees love the experience!",
                rating: 5,
                avatar: "ER"
              }
            ].map((testimonial, index) => (
              <StaggerItem key={index}>
                <MagneticHover strength={0.15}>
                  <Card className="border-2 hover:border-pink-500/50 transition-all duration-300 hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <div className="text-4xl text-pink-500/30 font-serif leading-none flex-shrink-0">"</div>
                    <p className="text-muted-foreground italic leading-relaxed">
                      {testimonial.content}
                    </p>
                  </div>
                </CardContent>
                  </Card>
                </MagneticHover>
              </StaggerItem>
            ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/ticket-image.png"
            alt="Newsletter Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-pink-500/90 to-orange-500/90"></div>
        </div>
        <div className="absolute inset-0">
          <FloatingElement delay={0} duration={4} distance={30}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          </FloatingElement>
          <FloatingElement delay={2} duration={5} distance={25}>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          </FloatingElement>
        </div>
        <div className="container mx-auto max-w-4xl px-4 relative z-10">
          <FadeIn delay={0.2}>
            <div className="text-center space-y-6">
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                  <MailIcon className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-medium">Stay Updated</span>
                </div>
              </FloatingElement>
              <SlideUp delay={0.3}>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Never Miss an Event
                </h2>
              </SlideUp>
              <FadeIn delay={0.4}>
                <p className="text-white/90 text-lg max-w-2xl mx-auto">
                  Subscribe to our newsletter and get notified about the hottest events, exclusive deals, and early access to tickets.
                </p>
              </FadeIn>
              <FadeIn delay={0.5}>
                <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto pt-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-6 py-4 rounded-xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-white/20 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                  />
                  <GlowEffect color="rgba(255, 255, 255, 0.3)">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="bg-white text-purple-600 hover:bg-white/90 px-8"
                    >
                      Subscribe
                      <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Button>
                  </GlowEffect>
                </form>
              </FadeIn>
              <FadeIn delay={0.6}>
                <p className="text-white/70 text-sm">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </FadeIn>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
              <HelpCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Got Questions?</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Everything you need to know about FasTicket
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "How do I book tickets for an event?",
                answer: "Simply browse our events, select the one you want to attend, choose the number of tickets, and complete the booking. You'll receive a confirmation email with your QR code ticket."
              },
              {
                question: "Can I create my own events?",
                answer: "Yes! First, create an organization, then you can start creating and publishing events. Our platform makes it easy to manage tickets, attendees, and event details."
              },
              {
                question: "What payment methods are accepted?",
                answer: "We support various payment methods including credit cards, debit cards, and digital wallets. All transactions are secure and encrypted."
              },
              {
                question: "Can I cancel my booking?",
                answer: "Yes, you can cancel your booking from your profile page. Please note that cancellation policies may vary depending on the event organizer's terms."
              },
              {
                question: "How do I access my tickets?",
                answer: "After booking, you'll receive a confirmation email with your ticket. You can also access all your tickets from the 'My Tickets' section in your profile. Each ticket has a unique QR code for entry."
              },
              {
                question: "Is there a mobile app?",
                answer: "FasTicket is fully responsive and works great on mobile browsers. We're working on native mobile apps for iOS and Android, coming soon!"
              }
            ].map((faq, index) => (
              <Card key={index} className="border-2 hover:border-purple-500/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{faq.question}</span>
                    <ChevronDownIcon className="w-5 h-5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Still have questions?
            </p>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                <MessageSquareIcon className="w-5 h-5 mr-2" />
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-24 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/ticket-image.png"
            alt="Stats Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 via-pink-500/80 to-orange-500/80"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <div className="relative">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Join Thousands of Happy Users
                </h2>
                <p className="text-white/90 max-w-2xl mx-auto">
                  Be part of the fastest-growing event community
                </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  value: totalEvents || 0, 
                  label: 'Active Events',
                  icon: CalendarIcon,
                  description: 'Events happening now'
                },
                { 
                  value: totalBookings ? (totalBookings > 1000 ? `${(totalBookings / 1000).toFixed(1)}K` : totalBookings) : '0', 
                  label: 'Total Bookings',
                  icon: TicketIcon,
                  description: 'Tickets sold'
                },
                { 
                  value: totalOrganizations || 0, 
                  label: 'Organizers',
                  icon: Building2Icon,
                  description: 'Active organizers'
                },
                { 
                  value: '24/7', 
                  label: 'Support',
                  icon: ShieldCheckIcon,
                  description: 'Always here to help'
                }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-center mb-3">
                      <Icon className="w-8 h-8 text-white/80" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                      {stat.value}{typeof stat.value === 'number' ? '+' : ''}
                    </div>
                    <div className="text-white/90 font-medium mb-1">{stat.label}</div>
                    <div className="text-white/70 text-xs">{stat.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Empty State */}
      {(!upcomingEvents || upcomingEvents.length === 0) && (
        <section className="py-32 md:py-40">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-2xl text-center space-y-6">
                <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
                  <CalendarIcon className="h-10 w-10 text-muted-foreground" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold">
                  No Events Yet
                </h2>
                <p className="text-lg text-muted-foreground">
                  Be the first to create an amazing event and start building your community.
                </p>
                <Button asChild size="lg">
                  <Link href="/organizations/create">
                    Create Your First Event
                  </Link>
                </Button>
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      {upcomingEvents && upcomingEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 py-20">
          <FadeIn delay={0.2}>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 p-12 md:p-16 text-center">
              <div className="absolute inset-0">
                <FloatingElement delay={0} duration={4} distance={20}>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                </FloatingElement>
                <FloatingElement delay={2} duration={5} distance={15}>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                </FloatingElement>
              </div>
              <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                <SlideUp delay={0.3}>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    Ready to Create Something Amazing?
                  </h2>
                </SlideUp>
                <FadeIn delay={0.4}>
                  <p className="text-white/90 text-lg">
                    Start your journey today and bring people together through unforgettable experiences.
                  </p>
                </FadeIn>
                <FadeIn delay={0.5}>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <GlowEffect color="rgba(255, 255, 255, 0.3)">
                      <Link href="/auth/sign-up">
                        <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                          <RocketIcon className="w-5 h-5 mr-2" />
                          Get Started Free
                        </Button>
                      </Link>
                    </GlowEffect>
                    <GlowEffect color="rgba(255, 255, 255, 0.2)">
                      <Link href="/events">
                        <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                          <ZapIcon className="w-5 h-5 mr-2" />
                          Browse All Events
                        </Button>
                      </Link>
                    </GlowEffect>
                  </div>
                </FadeIn>
              </div>
            </div>
          </FadeIn>
        </div>
      )}
    </div>
  );
}
