// Modern Ultra Homepage - Like Events Page

import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { 
  ArrowRightIcon, 
  CalendarIcon, 
  SparklesIcon, 
  MapPinIcon,
  TrendingUpIcon,
  RocketIcon,
  ZapIcon,
  StarIcon,
  UsersIcon,
  HeartIcon,
  ShieldCheckIcon,
  ClockIcon,
  CheckCircleIcon,
  MusicIcon,
  GraduationCapIcon,
  PartyPopperIcon,
  TrophyIcon
} from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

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
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-orange-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-gray-950">
      {/* Ultra Vibrant Hero Section */}
      <div className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Dynamic Gradient Background with Animation */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 opacity-95"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        </div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large Circles */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-yellow-400/30 to-orange-400/30 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '6s' }}></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-400/30 to-purple-400/30 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
          
          {/* Floating Squares */}
          <div className="absolute top-40 right-40 w-32 h-32 bg-gradient-to-br from-pink-400/40 to-orange-400/40 rotate-45 rounded-3xl animate-pulse" style={{ animationDuration: '3s' }}></div>
          <div className="absolute bottom-40 left-40 w-24 h-24 bg-gradient-to-br from-purple-400/40 to-pink-400/40 rotate-12 rounded-2xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '0.5s' }}></div>
          
          {/* Small Floating Dots */}
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-white/60 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-yellow-300/60 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-pink-300/60 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}></div>
        </div>

        {/* Diagonal Lines Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)' }}></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 relative z-10">
            <FadeIn delay={0.1}>
            <div className="text-center space-y-10">
              {/* Ultra Vibrant Floating Badge */}
              <div className="inline-flex relative group animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-full opacity-75 blur-xl group-hover:opacity-100 transition-all animate-pulse"></div>
                <div className="relative inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-2xl border-2 border-yellow-400/50">
                  <SparklesIcon className="w-5 h-5 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
                  <span className="font-black text-base bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                    ✨ Experience The Extraordinary
                  </span>
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              {/* Explosive 3D Text with Glow */}
              <div className="relative">
                <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none">
                  <span className="block text-white animate-pulse" style={{ 
                    textShadow: '0 0 40px rgba(255,255,255,0.5), 0 0 80px rgba(168,85,247,0.8), 0 20px 60px rgba(0,0,0,0.4)',
                    animationDuration: '2s'
                  }}>
                    Experience
                  </span>
                  <span className="block mt-4 bg-gradient-to-r from-yellow-300 via-pink-300 via-orange-300 to-yellow-300 bg-clip-text text-transparent animate-pulse" style={{ 
                    filter: 'drop-shadow(0 0 30px rgba(255,200,100,0.8))',
                    animationDuration: '3s',
                    animationDelay: '0.5s'
                  }}>
                    Everything
                  </span>
              </h1>
                {/* Sparkle Effects */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-yellow-400/40 rounded-full blur-2xl animate-ping"></div>
                <div className="absolute -bottom-10 -right-10 w-16 h-16 bg-pink-400/40 rounded-full blur-2xl animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>
              
              <p className="text-2xl md:text-3xl text-white font-bold max-w-4xl mx-auto leading-relaxed" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                🎉 Discover <span className="text-yellow-300">amazing experiences</span>, connect with <span className="text-pink-300">incredible people</span>, and create <span className="text-orange-300">memories</span> that last forever! 🚀
              </p>
              
              {/* Ultra Vibrant CTA Buttons with Animations */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <Link href="/events" className="group relative inline-flex transform hover:scale-110 transition-all duration-300">
                  <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-full blur-lg group-hover:blur-xl transition-all animate-pulse"></div>
                  <div className="relative inline-flex items-center gap-3 px-10 py-5 bg-white text-purple-600 font-black text-lg rounded-full shadow-2xl">
                    <RocketIcon className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    Explore Events
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                    </span>
                  </div>
                </Link>
                <Link href="/organizations/create" className="group relative inline-flex transform hover:scale-110 transition-all duration-300">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 rounded-full blur-lg group-hover:blur-xl transition-all"></div>
                  <div className="relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black text-lg rounded-full shadow-2xl border-2 border-white/50">
                    <SparklesIcon className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                    Create Event
                  </div>
                </Link>
              </div>

              {/* Explosive 3D Stats Cards */}
              <div className="flex items-center justify-center gap-8 pt-20 flex-wrap">
                {[
                  { value: upcomingEvents?.length || 0, label: 'Live Events', gradient: 'from-purple-500 via-pink-500 to-purple-500', icon: '🎪', color: 'purple' },
                  { value: '10K', label: 'Happy Guests', gradient: 'from-pink-500 via-orange-500 to-pink-500', icon: '🎉', color: 'pink' },
                  { value: '500', label: 'Organizers', gradient: 'from-orange-500 via-yellow-500 to-orange-500', icon: '⭐', color: 'orange' }
                ].map((stat, index) => (
                  <div key={index} className="group relative transform hover:scale-110 hover:-translate-y-2 transition-all duration-300">
                    <div className={`absolute -inset-2 bg-gradient-to-br ${stat.gradient} rounded-3xl blur-2xl group-hover:blur-3xl transition-all opacity-75 animate-pulse`}></div>
                    <div className="relative px-10 py-8 bg-white/95 backdrop-blur-2xl rounded-3xl border-4 border-white shadow-2xl">
                      <div className="text-6xl mb-2">{stat.icon}</div>
                      <div className={`text-6xl font-black bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                        {stat.value}+
                      </div>
                      <div className="text-gray-700 dark:text-gray-300 text-sm font-black tracking-wider uppercase">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </FadeIn>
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

      {/* Ultra Vibrant Featured Events - Next Gen Bento Grid */}
      {featuredEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 -mt-12 relative z-20">
            <FadeIn delay={0.3}>
            <div className="mb-20">
              {/* Vibrant Section Header */}
              <div className="flex items-center gap-4 mb-12">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-60"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                    <TrendingUpIcon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                    Featured Events
                  </h2>
                  <p className="text-lg text-muted-foreground font-semibold">🔥 Hottest events right now</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredEvents.map((event: any, index: number) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.slug}`}
                    className={`group relative overflow-hidden rounded-[2.5rem] transform hover:scale-[1.02] transition-all duration-500 ${
                      index === 0 ? 'md:col-span-2 md:row-span-2 min-h-[650px]' : 'min-h-[320px]'
                    }`}
                  >
                    {/* 3D Glow Effect */}
                    <div className={`absolute -inset-1 bg-gradient-to-br ${
                      index === 0 
                        ? 'from-yellow-400 via-pink-400 to-purple-400' 
                        : index === 1 
                        ? 'from-pink-400 via-orange-400 to-yellow-400'
                        : 'from-purple-400 via-pink-400 to-orange-400'
                    } rounded-[2.5rem] blur-xl opacity-60 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 animate-pulse`}></div>
                    
                    {/* Glassmorphic Container */}
                    <div className="relative h-full bg-white/10 dark:bg-gray-900/10 backdrop-blur-2xl rounded-[2.5rem] border-2 border-white/20 overflow-hidden">
                      {/* Background Image with Parallax Effect */}
                      <div className="absolute inset-0">
                        {event.cover_image_url ? (
                          <img 
                            src={event.cover_image_url} 
                            alt={event.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                          />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${
                            index === 0 
                              ? 'from-purple-500 via-pink-500 to-orange-500' 
                              : index === 1 
                              ? 'from-pink-500 via-orange-500 to-yellow-500'
                              : 'from-orange-500 via-purple-500 to-pink-500'
                          }`}></div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>
                        {/* Animated Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-transparent to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>

                      {/* Floating Content */}
                      <div className={`absolute inset-0 p-8 ${index === 0 ? 'md:p-12' : 'p-6'} flex flex-col justify-end`}>
                        <div className="space-y-4 transform group-hover:translate-y-[-8px] transition-transform duration-500">
                          {/* Ultra Vibrant Badges */}
                          <div className="flex items-center gap-3 flex-wrap">
                            {index === 0 && (
                              <div className="relative group/badge">
                                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-md opacity-75"></div>
                                <Badge className="relative bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white font-black text-sm px-4 py-2 shadow-2xl">
                                  <StarIcon className="w-4 h-4 mr-1.5 fill-current animate-pulse" />
                                  ⭐ Featured
                                </Badge>
                              </div>
                            )}
                            <div className="relative">
                              <div className="absolute -inset-0.5 bg-white rounded-full blur-sm"></div>
                              <Badge className="relative bg-white/95 backdrop-blur-xl text-purple-600 font-black text-sm px-4 py-2 border-2 border-white/50 shadow-xl">
                                {event.is_free ? '🆓 FREE' : `💰 $${event.ticket_price}`}
                              </Badge>
                            </div>
                          </div>

                          {/* Explosive Title */}
                          <h3 className={`font-black text-white leading-tight ${
                            index === 0 ? 'text-5xl md:text-6xl' : 'text-3xl'
                          }`} style={{ 
                            textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 40px rgba(255,255,255,0.2)'
                          }}>
                            {event.title}
                          </h3>

                          {/* Enhanced Meta Info */}
                          <div className="flex items-center gap-4 text-white/95 flex-wrap">
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                              <CalendarIcon className="w-4 h-4" />
                              <span className="text-sm font-bold">
                                {new Date(event.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                            </div>
                            {event.location && (
                              <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                                <MapPinIcon className="w-4 h-4" />
                                <span className="text-sm font-bold line-clamp-1">{event.location}</span>
                              </div>
                            )}
                          </div>

                          {/* Organization with Avatar */}
                          <div className="flex items-center gap-3 pt-2">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-black text-sm border-2 border-white/50">
                              {event.organization.name.charAt(0).toUpperCase()}
                            </div>
                            <p className="text-white/90 font-bold">
                              by <span className="text-white">{event.organization.name}</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Animated Corner Accent */}
                      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${
                        index === 0 
                          ? 'from-yellow-400/30 to-orange-400/30' 
                          : 'from-pink-400/30 to-purple-400/30'
                      } rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      )}

      {/* Ultra Vibrant More Events Grid */}
      {otherEvents && otherEvents.length > 0 && (
        <div className="container mx-auto max-w-7xl px-4 pb-24">
          <FadeIn delay={0.4}>
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">
                  More Events
                </h2>
                <p className="text-lg text-muted-foreground font-semibold">✨ Discover what else is happening</p>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-60"></div>
                <Badge className="relative text-lg px-6 py-3 bg-white/95 backdrop-blur-xl border-2 border-purple-200 font-black shadow-xl">
                  {otherEvents.length} Events 🎉
                </Badge>
              </div>
            </div>
          </FadeIn>
          
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherEvents.slice(0, 6).map((event: any) => (
              <StaggerItem key={event.id}>
                <div className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-3xl blur-lg opacity-50 group-hover:opacity-100 group-hover:blur-xl transition-all duration-500"></div>
                  <div className="relative">
                    <EventCard event={event} />
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          
          {otherEvents.length > 6 && (
            <FadeIn delay={0.5}>
              <div className="mt-16 text-center">
                <Link href="/events" className="group relative inline-flex">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 rounded-full blur-xl group-hover:blur-2xl transition-all opacity-60"></div>
                  <div className="relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black text-lg rounded-full shadow-2xl hover:scale-105 transition-all">
                    View All Events
                    <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Link>
              </div>
            </FadeIn>
          )}
        </div>
      )}

      {/* Ultra Vibrant How It Works */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-50/50 via-pink-50/30 to-orange-50/50 dark:from-purple-950/20"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center mb-20">
              <div className="inline-flex relative group mb-6">
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-60"></div>
                <Badge className="relative bg-white px-6 py-2 border-2 border-purple-200 font-black text-sm">
                  <ZapIcon className="w-4 h-4 mr-2 text-yellow-500 animate-pulse" />
                  Simple Process
                </Badge>
              </div>
              <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
                How It Works
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-semibold">
                Get started in three simple steps 🚀
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: CalendarIcon, title: 'Discover Events', desc: 'Browse through hundreds of amazing events happening near you or online', gradient: 'from-purple-500 to-pink-500', emoji: '🔍' },
              { icon: CheckCircleIcon, title: 'Book Instantly', desc: 'Secure your spot with just a few clicks. Fast, easy, and completely secure', gradient: 'from-blue-500 to-purple-500', emoji: '⚡' },
              { icon: StarIcon, title: 'Enjoy Experience', desc: 'Show up and have an amazing time. Your ticket is ready in your profile', gradient: 'from-orange-500 to-pink-500', emoji: '🎉' }
            ].map((step, index) => (
              <FadeIn key={index} delay={0.2 + (index * 0.1)}>
                <div className="group relative">
                  <div className={`absolute -inset-2 bg-gradient-to-br ${step.gradient} rounded-3xl blur-xl opacity-50 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500`}></div>
                  <div className="relative text-center space-y-6 p-8 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl border-2 border-purple-100 dark:border-purple-900 shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="relative inline-flex">
                      <div className={`absolute -inset-2 bg-gradient-to-br ${step.gradient} rounded-full blur-lg opacity-60`}></div>
                      <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-2xl`}>
                        <step.icon className="w-12 h-12 text-white" />
                      </div>
                      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-black text-lg shadow-xl border-4 border-white">
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-black mb-3 flex items-center justify-center gap-2">
                        <span>{step.emoji}</span>
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed font-medium">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Vibrant Event Categories */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-50/30 to-background dark:via-purple-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
                Explore Categories
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-semibold">
                🎯 Find events that match your interests
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MusicIcon, title: 'Music', desc: 'Concerts & Festivals', gradient: 'from-purple-500 via-pink-500 to-purple-500', emoji: '🎵', href: '/events?category=music' },
              { icon: GraduationCapIcon, title: 'Education', desc: 'Workshops & Seminars', gradient: 'from-blue-500 via-indigo-500 to-blue-500', emoji: '📚', href: '/events?category=education' },
              { icon: PartyPopperIcon, title: 'Social', desc: 'Parties & Meetups', gradient: 'from-orange-500 via-red-500 to-orange-500', emoji: '🎉', href: '/events?category=social' },
              { icon: TrophyIcon, title: 'Sports', desc: 'Games & Tournaments', gradient: 'from-green-500 via-emerald-500 to-green-500', emoji: '🏆', href: '/events?category=sports' }
            ].map((category, index) => (
              <StaggerItem key={index}>
                <Link href={category.href} className="group block h-full">
                  <div className="relative h-72 overflow-hidden rounded-[2rem] transform hover:scale-105 hover:-translate-y-2 transition-all duration-500">
                    {/* 3D Glow Effect */}
                    <div className={`absolute -inset-2 bg-gradient-to-br ${category.gradient} rounded-[2rem] blur-xl opacity-60 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500`}></div>
                    
                    {/* Glassmorphic Card */}
                    <div className={`relative h-full bg-gradient-to-br ${category.gradient} p-8 rounded-[2rem] border-2 border-white/20 overflow-hidden`}>
                      {/* Pattern Overlay */}
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L2c+PC9zdmc+')] opacity-20"></div>
                      
                      {/* Content */}
                      <div className="relative flex flex-col justify-between h-full">
                        <div className="relative">
                          <div className="absolute -inset-4 bg-white/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                          <div className="relative w-20 h-20 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-2xl group-hover:scale-110 transition-transform">
                            <category.icon className="w-10 h-10 text-white" />
                          </div>
                        </div>
                        <div>
                          <div className="text-5xl mb-3">{category.emoji}</div>
                          <h3 className="text-4xl font-black text-white mb-2" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                            {category.title}
                          </h3>
                          <p className="text-white/90 font-bold text-lg">{category.desc}</p>
                        </div>
                      </div>
                      
                      {/* Hover Accent */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Ultra Vibrant Why Choose Us */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-pink-50/20 to-background dark:via-pink-950/10"></div>
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
                Why Choose FasTicket?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-semibold">
                ⚡ The best platform for discovering and managing events
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: RocketIcon, title: 'Lightning Fast', desc: 'Create and publish events in minutes. Our streamlined process gets you live instantly.', gradient: 'from-purple-500 to-pink-500', bgGradient: 'from-purple-50 to-pink-50', borderColor: 'border-purple-200', emoji: '⚡' },
              { icon: ShieldCheckIcon, title: 'Secure & Safe', desc: 'Your data and payments are protected with enterprise-grade security.', gradient: 'from-blue-500 to-purple-500', bgGradient: 'from-blue-50 to-purple-50', borderColor: 'border-blue-200', emoji: '🔒' },
              { icon: HeartIcon, title: 'Community First', desc: 'Connect with amazing people and build lasting relationships.', gradient: 'from-orange-500 to-pink-500', bgGradient: 'from-orange-50 to-pink-50', borderColor: 'border-orange-200', emoji: '❤️' }
            ].map((feature, index) => (
              <FadeIn key={index} delay={0.2 + (index * 0.1)}>
                <div className="group relative">
                  <div className={`absolute -inset-2 bg-gradient-to-br ${feature.gradient} rounded-[2rem] blur-xl opacity-50 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500`}></div>
                  <div className={`relative overflow-hidden rounded-[2rem] p-10 bg-gradient-to-br ${feature.bgGradient} dark:from-gray-900/50 dark:to-gray-800/50 border-4 ${feature.borderColor} dark:border-purple-800/50 shadow-2xl hover:scale-105 transition-all duration-300`}>
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-200/50 to-pink-200/50 dark:from-purple-700/20 dark:to-pink-700/20 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="relative">
                      <div className="relative inline-flex mb-6">
                        <div className={`absolute -inset-2 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-lg opacity-60`}></div>
                        <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-2xl`}>
                          <feature.icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                      <h3 className="text-3xl font-black mb-4 flex items-center gap-2">
                        <span>{feature.emoji}</span>
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed font-medium text-lg">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Vibrant Stats Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 p-12 md:p-20 shadow-2xl">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-400/30 to-orange-400/30 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-10"></div>
            
            <div className="relative z-10">
              <FadeIn delay={0.1}>
                <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-full border border-white/30 mb-6">
                    <StarIcon className="w-5 h-5 text-yellow-300 animate-pulse" />
                    <span className="text-white font-black text-sm">Join The Community</span>
                  </div>
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6" style={{ textShadow: '0 4px 40px rgba(0,0,0,0.3)' }}>
                    Join Thousands of
                    <span className="block mt-2 bg-gradient-to-r from-yellow-200 via-pink-200 to-orange-200 bg-clip-text text-transparent">
                      Happy Users
                    </span>
                  </h2>
                  <p className="text-2xl text-white/95 max-w-2xl mx-auto font-semibold">
                    🚀 Be part of the fastest-growing event community
                  </p>
                </div>
              </FadeIn>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { value: upcomingEvents?.length || 0, label: 'Active Events', icon: '🎪', gradient: 'from-purple-400 to-pink-400' },
                  { value: '10K', label: 'Happy Attendees', icon: '🎉', gradient: 'from-pink-400 to-orange-400' },
                  { value: '500', label: 'Event Organizers', icon: '⭐', gradient: 'from-orange-400 to-yellow-400' },
                  { value: '50', label: 'Cities Covered', icon: '🌍', gradient: 'from-yellow-400 to-purple-400' }
                ].map((stat, index) => (
                  <FadeIn key={index} delay={0.2 + (index * 0.1)}>
                    <div className="group relative text-center">
                      <div className={`absolute -inset-2 bg-gradient-to-br ${stat.gradient} rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-all`}></div>
                      <div className="relative px-6 py-8 bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-white/20 hover:border-white/40 transition-all hover:scale-105">
                        <div className="text-5xl mb-3">{stat.icon}</div>
                        <div className={`text-6xl md:text-7xl font-black bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                          {stat.value}+
                        </div>
                        <div className="text-white/90 font-bold text-lg tracking-wide">{stat.label}</div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Empty State */}
      {(!upcomingEvents || upcomingEvents.length === 0) && (
        <section className="py-32 md:py-40">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-2xl text-center space-y-6">
              <FadeIn delay={0.1}>
                <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
                  <CalendarIcon className="h-10 w-10 text-muted-foreground" />
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <h2 className="text-4xl md:text-5xl font-bold">
                  No Events Yet
                </h2>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="text-lg text-muted-foreground">
                  Be the first to create an amazing event and start building your community.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <Button asChild size="lg">
                  <Link href="/organizations/create">
                    Create Your First Event
                  </Link>
                </Button>
              </FadeIn>
            </div>
          </div>
        </section>
      )}

      {/* Ultra Vibrant Bottom CTA */}
      {upcomingEvents && upcomingEvents.length > 0 && (
        <FadeIn delay={0.5}>
          <div className="container mx-auto max-w-7xl px-4 pb-24">
            <div className="mt-24 mb-24 relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 p-12 md:p-20 text-center shadow-2xl">
              {/* Explosive Background Effects */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-400/40 to-orange-400/40 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-400/40 to-purple-400/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
              
              {/* Diagonal Pattern */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(255,255,255,.1) 50px, rgba(255,255,255,.1) 100px)' }}></div>
              
              <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                {/* Ultra Vibrant Badge */}
                <div className="inline-flex relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-pink-400 to-orange-400 rounded-full blur-xl opacity-75 animate-pulse"></div>
                  <Badge className="relative bg-white px-8 py-4 border-4 border-yellow-400/50 shadow-2xl">
                    <SparklesIcon className="w-5 h-5 mr-2 text-purple-600 animate-spin" style={{ animationDuration: '3s' }} />
                    <span className="font-black text-base bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                      ✨ Join The Movement
                    </span>
                  </Badge>
                </div>
                
                {/* Explosive Heading */}
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight" style={{ 
                  textShadow: '0 0 60px rgba(255,255,255,0.5), 0 10px 40px rgba(0,0,0,0.3)'
                }}>
                  Ready to Create
                  <span className="block mt-4 bg-gradient-to-r from-yellow-200 via-pink-200 via-orange-200 to-yellow-200 bg-clip-text text-transparent animate-pulse" style={{ 
                    filter: 'drop-shadow(0 0 40px rgba(255,200,100,0.8))',
                    animationDuration: '2s'
                  }}>
                    Something Amazing?
                  </span>
                </h2>
                
                <p className="text-2xl md:text-3xl text-white font-bold max-w-3xl mx-auto leading-relaxed" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  🚀 Start your journey today and bring people together through unforgettable experiences! 💫
                </p>
                
                {/* Ultra Vibrant CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                  <Link href="/auth/sign-up" className="group relative inline-flex transform hover:scale-110 transition-all duration-300">
                    <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-full blur-xl group-hover:blur-2xl transition-all animate-pulse"></div>
                    <div className="relative inline-flex items-center gap-3 px-10 py-6 bg-white text-purple-600 font-black text-lg rounded-full shadow-2xl border-4 border-yellow-400/50">
                      <RocketIcon className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                      Get Started Free
                      <span className="absolute -top-2 -right-2 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-pink-500"></span>
                      </span>
                    </div>
                  </Link>
                  <Link href="/events" className="group relative inline-flex transform hover:scale-110 transition-all duration-300">
                    <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                    <div className="relative inline-flex items-center gap-3 px-10 py-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black text-lg rounded-full shadow-2xl border-4 border-white/50">
                      <ZapIcon className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                      Browse All Events
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
