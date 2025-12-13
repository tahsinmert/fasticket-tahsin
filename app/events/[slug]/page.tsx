// RFC-005: Event Detail Page - Modern Ultra Design

import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { 
  CalendarIcon, 
  MapPinIcon, 
  ClockIcon, 
  UsersIcon, 
  BuildingIcon,
  SparklesIcon,
  TicketIcon,
  InfoIcon,
  TrendingUpIcon 
} from "lucide-react";
import Link from "next/link";
import { BookEventButton } from "@/components/events/book-event-button";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { FavoriteButton } from "@/components/events/favorite-button";
import { CalendarShare } from "@/components/events/calendar-share";
import { EventLocationMap } from "@/components/events/event-location-map";
import { EventReviews } from "@/components/events/event-reviews";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get event
  const { data: event, error } = await supabase
    .from("events")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("slug", slug)
    .single();

  if (error || !event || event.status !== "published") {
    notFound();
  }

  // Check if user already booked
  let userBooking = null;
  let isFavorited = false;
  let favoritesCount = 0;
  let reviewsCount = 0;
  let averageRating = 0;

  if (user) {
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .eq("event_id", event.id)
      .eq("user_id", user.id)
      .eq("status", "confirmed")
      .single();
    userBooking = data;

    // Check if favorited
    const { data: favorite } = await supabase
      .from("favorites")
      .select("id")
      .eq("event_id", event.id)
      .eq("user_id", user.id)
      .single();
    isFavorited = !!favorite;
  }

  // Get favorites count
  const { count: favCount } = await supabase
    .from("favorites")
    .select("*", { count: "exact", head: true })
    .eq("event_id", event.id);
  favoritesCount = favCount || 0;

  // Get reviews stats
  const { data: reviews, count: revCount } = await supabase
    .from("event_reviews")
    .select("rating", { count: "exact" })
    .eq("event_id", event.id);
  
  reviewsCount = revCount || 0;
  if (reviews && reviews.length > 0) {
    averageRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  }

  const isUpcoming = new Date(event.start_date) > new Date();
  const isPast = new Date(event.end_date) < new Date();
  const isOngoing =
    new Date(event.start_date) <= new Date() &&
    new Date(event.end_date) > new Date();
  const isSoldOut = event.available_capacity === 0;

  return (
    <div className="min-h-screen">
      {/* Hero Section with Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900">
        {event.cover_image_url ? (
          <>
            <div className="absolute inset-0">
              <img
                src={event.cover_image_url}
                alt={event.title}
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>
        )}

        <div className="container mx-auto max-w-7xl px-4 py-20 md:py-32 relative z-10">
          <FadeIn delay={0.1}>
            <div className="max-w-4xl">
              {/* Badges */}
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                {isOngoing && (
                  <Badge className="bg-green-500 text-white border-0 px-4 py-2 text-sm font-bold">
                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                    Live Now
                  </Badge>
                )}
                {isPast && (
                  <Badge className="bg-gray-500 text-white border-0 px-4 py-2 text-sm font-bold">
                    Past Event
                  </Badge>
                )}
                {!isPast && (
                  <Badge className="bg-white/20 backdrop-blur-md border-white/30 text-white px-4 py-2 text-sm font-bold">
                    {event.is_free ? 'Free Event' : `$${event.ticket_price}`}
                  </Badge>
                )}
              </div>

              {/* Title */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight flex-1">
                  {event.title}
                </h1>
                {user && (
                  <FavoriteButton
                    eventId={event.id}
                    initialIsFavorited={isFavorited}
                    variant="outline"
                    size="icon"
                    className="bg-white/10 border-white/30 text-white hover:bg-white/20 mt-2 flex-shrink-0"
                  />
                )}
              </div>

              {/* Organization */}
              <Link
                href={`/organizations/${event.organization.slug}`}
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/30 hover:bg-white/20 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  {event.organization.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-white/70 text-xs">Organized by</p>
                  <p className="text-white font-semibold group-hover:underline">
                    {event.organization.name}
                  </p>
                </div>
              </Link>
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
        <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Event Details Cards */}
          <SlideUp delay={0.2}>
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Date & Time Card */}
              <Card className="border-2 hover:border-purple-500/50 transition-colors bg-gradient-to-br from-card to-muted/30">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <CalendarIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Date & Time</p>
                      <p className="font-bold text-lg mb-1">
                        {new Date(event.start_date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.start_date).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })} - {new Date(event.end_date).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Location Card */}
              {event.location && (
                <Card className="border-2 hover:border-pink-500/50 transition-colors bg-gradient-to-br from-card to-muted/30">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                        <MapPinIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Location</p>
                        {event.venue_name && (
                          <p className="font-bold text-lg mb-1">{event.venue_name}</p>
                        )}
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {event.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </SlideUp>

          {/* Description Card */}
          {event.description && (
            <SlideUp delay={0.3}>
              <Card className="border-2 hover:border-purple-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <InfoIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-2xl">About This Event</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            </SlideUp>
          )}

          {/* Additional Info */}
          <SlideUp delay={0.4}>
            <Card className="border-2 hover:border-orange-500/50 transition-colors bg-gradient-to-br from-orange-50/50 to-pink-50/50 dark:from-orange-950/20 dark:to-pink-950/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                      <UsersIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase">Total Capacity</p>
                      <p className="text-2xl font-black">{event.total_capacity}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {event.available_capacity} Available
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </SlideUp>

          {/* Location Map */}
          {event.location && (
            <SlideUp delay={0.5}>
              <EventLocationMap location={event.location} venueName={event.venue_name} />
            </SlideUp>
          )}

          {/* Reviews Section */}
          <SlideUp delay={0.6}>
            <div>
              <h2 className="text-3xl font-bold mb-6">Reviews & Ratings</h2>
              <EventReviews eventId={event.id} userId={user?.id} />
            </div>
          </SlideUp>
        </div>

        {/* Sidebar */}
        <div className="lg:w-96 space-y-6">
          {/* Ticket Booking Card */}
          <FadeIn delay={0.5}>
            <Card className="border-2 border-purple-200/50 dark:border-purple-800/50 overflow-hidden sticky top-4">
              {/* Header with Gradient */}
              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <TicketIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/80 text-xs font-medium">Ticket Price</p>
                    <p className="text-4xl font-black">
                      {event.is_free ? "Free" : `$${event.ticket_price}`}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/80">Availability</span>
                    <span className="font-bold">
                      {event.available_capacity} / {event.total_capacity}
                    </span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-white rounded-full h-3 transition-all duration-500"
                      style={{
                        width: `${
                          (event.available_capacity / event.total_capacity) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {userBooking ? (
                  <div className="space-y-3">
                    <Badge className="w-full justify-center py-3 text-base bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-0 text-white">
                      <SparklesIcon className="w-4 h-4 mr-2" />
                      You're Registered!
                    </Badge>
                    <Button asChild variant="outline" size="lg" className="w-full">
                      <Link href="/my-tickets">View My Tickets</Link>
                    </Button>
                  </div>
                ) : (
                  <BookEventButton
                    event={event}
                    disabled={isSoldOut || isPast || !isUpcoming}
                    isAuthenticated={!!user}
                  />
                )}

                {isSoldOut && (
                  <div className="bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-800 rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Image 
                        src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&h=100&fit=crop"
                        alt="Sold Out"
                        width={20}
                        height={20}
                        className="w-5 h-5 object-cover rounded"
                      />
                      <p className="text-red-600 dark:text-red-400 font-semibold">
                        This event is sold out
                      </p>
                    </div>
                  </div>
                )}
                {isPast && (
                  <div className="bg-muted border-2 rounded-xl p-4 text-center">
                    <p className="text-muted-foreground font-semibold">
                      This event has ended
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Organization Card */}
          <FadeIn delay={0.6}>
            <Card className="border-2 hover:border-blue-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <BuildingIcon className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-lg">Organized by</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/organizations/${event.organization.slug}`}
                  className="block group"
                >
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {event.organization.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-lg group-hover:text-purple-600 transition-colors">
                        {event.organization.name}
                      </p>
                      {event.organization.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {event.organization.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Calendar & Share Card */}
          <FadeIn delay={0.7}>
            <Card className="border-2 hover:border-orange-500/50 transition-colors bg-gradient-to-br from-orange-50/50 to-pink-50/50 dark:from-orange-950/20 dark:to-pink-950/20">
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground mb-4 text-center">
                  Add to calendar or share with friends!
                </p>
                <CalendarShare event={event} />
                {user && (
                  <div className="mt-4 pt-4 border-t">
                    <FavoriteButton
                      eventId={event.id}
                      initialIsFavorited={isFavorited}
                      variant="outline"
                      className="w-full"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          {/* Stats Card */}
          <FadeIn delay={0.8}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Event Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Favorites</span>
                  <Badge variant="secondary">{favoritesCount}</Badge>
                </div>
                {reviewsCount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Average Rating</span>
                    <Badge variant="secondary">
                      {averageRating.toFixed(1)} ⭐ ({reviewsCount} reviews)
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </FadeIn>
        </div>
        </div>
      </div>
    </div>
  );
}

