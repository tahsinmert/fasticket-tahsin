// Modern Ultra Homepage - Like Events Page

import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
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
  HeartIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  MusicIcon,
  GraduationCapIcon,
  PartyPopperIcon,
  TrophyIcon,
  SearchIcon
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

  const featuredEvents = upcomingEvents?.slice(0, 3) || [];
  const otherEvents = upcomingEvents?.slice(3) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Sade Tasarım */}
      <div className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/fasticket-hero-image.png"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 via-pink-500/80 to-orange-500/80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>
        
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="text-center space-y-8">
              {/* Badge - Sade */}
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/30">
                <SparklesIcon className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  Discover Amazing Events
                  </span>
              </div>
              
              {/* Başlık - Sade */}
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                    Experience
                <span className="block mt-2 text-white/90">
                    Everything
                  </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Discover amazing experiences, connect with incredible people, and create memories that last forever.
              </p>
              
              {/* Stats - Yukarıda */}
              <div className="flex items-center justify-center gap-12 pt-8 flex-wrap">
                {[
                  { value: upcomingEvents?.length || 0, label: 'Live Events' },
                  { value: '10K', label: 'Happy Guests' },
                  { value: '500', label: 'Organizers' }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl font-bold text-white mb-1">
                        {stat.value}+
                      </div>
                    <div className="text-white/80 text-sm font-medium">
                        {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* CTA Buttons - Sade */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link href="/events">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                    <RocketIcon className="w-5 h-5 mr-2" />
                    Explore Events
                  </Button>
                </Link>
                <Link href="/organizations/create">
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm">
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Create Event
                  </Button>
                </Link>
              </div>
            </div>
        </div>

        {/* Smooth Curve Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
                  fill="currentColor" 
                  className="text-background drop-shadow-2xl" />
          </svg>
        </div>
      </div>

      {/* Featured Events - Modern Etkinlik Tasarımı */}
      {featuredEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 -mt-12 relative z-20 py-20">
          <div className="mb-16">
            {/* Section Header - Modern */}
            <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                    <TrendingUpIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Trending Now</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-3">
                    Featured Events
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Discover the most exciting events happening around you
                  </p>
              </div>
              
            {/* Asymmetric Grid Layout - Yaratıcı Tasarım */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {featuredEvents.map((event: any, index: number) => {
                const isFirst = index === 0;
                return (
                  <Link
                    key={event.id}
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
                            <div className="flex items-center gap-4 text-white/90 text-sm">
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
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* More Events - Modern Grid Tasarımı */}
      {otherEvents && otherEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 py-20">
          <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-3">
                Explore More Events
                </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Discover a world of experiences waiting for you
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                  {otherEvents.length} amazing events
                </span>
              </div>
            </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherEvents.slice(0, 6).map((event: any) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          {otherEvents.length > 6 && (
            <div className="mt-16 text-center flex gap-4 justify-center flex-wrap">
                <Link href="/events">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg">
                    View All Events
                    <ArrowRightIcon className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/search">
                  <Button size="lg" variant="outline" className="shadow-lg">
                    <SearchIcon className="w-5 h-5 mr-2" />
                    Search Events
                  </Button>
                </Link>
              </div>
          )}
        </div>
      )}

      {/* How It Works - Yaratıcı Timeline Tasarımı */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-50/50 via-pink-50/30 to-orange-50/50 dark:from-purple-950/20 dark:via-pink-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                <ZapIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Simple Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                How It Works
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Get started in three simple steps and join amazing events
              </p>
            </div>

          {/* Timeline Style Layout */}
          <div className="relative">
            {/* Connecting Line - Desktop Only */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-200 via-pink-200 to-orange-200 dark:from-purple-800 dark:via-pink-800 dark:to-orange-800"></div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop', title: 'Discover Events', desc: 'Browse through hundreds of amazing events happening near you or online', gradient: 'from-purple-500 to-purple-600' },
                { image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&h=600&fit=crop', title: 'Book Instantly', desc: 'Secure your spot with just a few clicks. Fast, easy, and completely secure', gradient: 'from-pink-500 to-pink-600' },
                { image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop', title: 'Enjoy Experience', desc: 'Show up and have an amazing time. Your ticket is ready in your profile', gradient: 'from-orange-500 to-orange-600' }
              ].map((step, index) => (
                <div key={index} className="group relative overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl">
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
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories - Modern Card Grid */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Explore Categories
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Find events that match your interests and passions
              </p>
            </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop', title: 'Music', desc: 'Concerts & Festivals', href: '/events?category=music', gradient: 'from-purple-500 to-pink-500' },
              { image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop', title: 'Education', desc: 'Workshops & Seminars', href: '/events?category=education', gradient: 'from-blue-500 to-purple-500' },
              { image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop', title: 'Social', desc: 'Parties & Meetups', href: '/events?category=social', gradient: 'from-pink-500 to-orange-500' },
              { image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop', title: 'Sports', desc: 'Games & Tournaments', href: '/events?category=sports', gradient: 'from-orange-500 to-red-500' }
            ].map((category, index) => (
              <Link key={index} href={category.href} className="group block h-full">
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
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Feature Cards with Icons */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-50/30 to-background dark:via-purple-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                <StarIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose FasTicket?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                The best platform for discovering and managing events
              </p>
            </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', title: 'Lightning Fast', desc: 'Create and publish events in minutes. Our streamlined process gets you live instantly.', gradient: 'from-purple-500 to-pink-500' },
              { image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop', title: 'Secure & Safe', desc: 'Your data and payments are protected with enterprise-grade security.', gradient: 'from-blue-500 to-purple-500' },
              { image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop', title: 'Community First', desc: 'Connect with amazing people and build lasting relationships.', gradient: 'from-pink-500 to-orange-500' }
            ].map((feature, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl">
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
            ))}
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
                { value: upcomingEvents?.length || 0, label: 'Active Events' },
                { value: '10K', label: 'Happy Attendees' },
                { value: '500', label: 'Event Organizers' },
                { value: '50', label: 'Cities Covered' }
              ].map((stat, index) => (
                <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-colors">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}+
                  </div>
                  <div className="text-white/90 font-medium">{stat.label}</div>
                </div>
              ))}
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
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 p-12 md:p-16 text-center">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              </div>
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Create Something Amazing?
                </h2>
              <p className="text-white/90 text-lg">
                Start your journey today and bring people together through unforgettable experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/auth/sign-up">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                    <RocketIcon className="w-5 h-5 mr-2" />
                      Get Started Free
                  </Button>
                  </Link>
                <Link href="/events">
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                    <ZapIcon className="w-5 h-5 mr-2" />
                      Browse All Events
                  </Button>
                  </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
