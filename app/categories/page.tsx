import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { FadeIn } from "@/components/animations/fade-in";
import Image from "next/image";
import { 
  MusicIcon, 
  GraduationCapIcon, 
  PartyPopperIcon, 
  TrophyIcon,
  CalendarIcon,
  MapPinIcon,
  SearchIcon,
  FilterIcon,
  SparklesIcon
} from "lucide-react";

const categories = [
  {
    id: "music",
    name: "Music & Concerts",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=400&fit=crop",
    color: "from-purple-500 to-pink-500",
    description: "Live concerts, festivals, and music events"
  },
  {
    id: "education",
    name: "Education & Workshops",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=400&fit=crop",
    color: "from-blue-500 to-cyan-500",
    description: "Learning opportunities and skill development"
  },
  {
    id: "party",
    name: "Parties & Social",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=400&fit=crop",
    color: "from-orange-500 to-red-500",
    description: "Social gatherings and celebrations"
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    color: "from-green-500 to-emerald-500",
    description: "Athletic events and competitions"
  }
];

export default async function CategoriesPage() {
  const supabase = await createClient();

  // Get events for each category (using description matching for now)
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

  // Group events by category (simple keyword matching)
  const getEventsByCategory = (categoryId: string) => {
    if (!allEvents) return [];
    const keywords: Record<string, string[]> = {
      music: ["music", "concert", "festival", "band", "dj", "live"],
      education: ["workshop", "seminar", "course", "training", "learn", "education"],
      party: ["party", "celebration", "social", "gathering", "networking"],
      sports: ["sport", "fitness", "marathon", "race", "competition", "game"]
    };
    
    const categoryKeywords = keywords[categoryId] || [];
    return allEvents.filter(event => {
      const text = `${event.title} ${event.description || ""}`.toLowerCase();
      return categoryKeywords.some(keyword => text.includes(keyword));
    }).slice(0, 6);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Massive Gradient */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/image-2.png"
            alt="Categories Hero Background"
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
                <span className="text-white text-sm font-medium">Browse by Category</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight">
                Discover Events
                <br />
                <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                  By Category
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
                Explore events organized by category and find exactly what you're looking for
              </p>

              {/* Stats */}
              <div className="flex items-center justify-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{categories.length}</div>
                  <div className="text-white/80 text-sm">Categories</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{allEvents?.length || 0}+</div>
                  <div className="text-white/80 text-sm">Total Events</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">50+</div>
                  <div className="text-white/80 text-sm">Cities</div>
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
      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {categories.map((category, index) => {
              const events = getEventsByCategory(category.id);
              
              return (
                <Link 
                  key={category.id} 
                  href={`/events?category=${category.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl block"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image 
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 min-h-[400px] flex flex-col justify-between">
                    {/* Category Header */}
                    <div>
                      <Badge className={`mb-4 bg-gradient-to-r ${category.color} text-white border-0`}>
                        {events.length} upcoming events
                      </Badge>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{category.name}</h2>
                      <p className="text-white/90 text-lg">{category.description}</p>
                    </div>

                    {/* Events Preview */}
                    {events.length > 0 && (
                      <div className="mt-8 space-y-3">
                        {events.slice(0, 3).map((event: any) => (
                          <Link
                            key={event.id}
                            href={`/events/${event.slug}`}
                            className="block p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <CalendarIcon className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-white text-sm truncate">{event.title}</h3>
                                {event.location && (
                                  <div className="flex items-center gap-1 text-xs text-white/80 mt-1">
                                    <MapPinIcon className="w-3 h-3" />
                                    <span className="truncate">{event.location}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* View All Button */}
                    <div className="mt-6">
                      <div className="w-full p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 text-white text-center font-medium hover:bg-white/20 transition-colors">
                        View All {category.name} Events
                        <SearchIcon className="w-4 h-4 ml-2 inline" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* All Events Section */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">All Upcoming Events</h2>
              <p className="text-muted-foreground">
                Browse all events across all categories
              </p>
            </div>
            
            {allEvents && allEvents.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {allEvents.map((event: any) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No upcoming events found</p>
              </div>
            )}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}

