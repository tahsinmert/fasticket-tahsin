import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import Image from "next/image";
import { CategoriesClient } from "@/components/categories/categories-client";
import { 
  MusicIcon, 
  GraduationCapIcon, 
  PartyPopperIcon, 
  TrophyIcon,
  CalendarIcon,
  MapPinIcon,
  SearchIcon,
  FilterIcon,
  SparklesIcon,
  FilmIcon,
  UtensilsIcon,
  BriefcaseIcon,
  HeartIcon,
  CodeIcon,
  TrendingUpIcon,
  UsersIcon,
  ClockIcon,
  StarIcon
} from "lucide-react";

// Icon mapping for server component
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  music: MusicIcon,
  graduation: GraduationCapIcon,
  party: PartyPopperIcon,
  trophy: TrophyIcon,
  film: FilmIcon,
  utensils: UtensilsIcon,
  briefcase: BriefcaseIcon,
  heart: HeartIcon,
  code: CodeIcon,
};

const categories = [
  {
    id: "music",
    name: "Music & Concerts",
    iconName: "music",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    description: "Live concerts, festivals, and music events",
    longDescription: "Experience the magic of live music with concerts, festivals, DJ sets, and acoustic performances from artists around the world."
  },
  {
    id: "education",
    name: "Education & Workshops",
    iconName: "graduation",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    description: "Learning opportunities and skill development",
    longDescription: "Expand your knowledge with workshops, seminars, courses, and training sessions designed to help you grow professionally and personally."
  },
  {
    id: "party",
    name: "Parties & Social",
    iconName: "party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    description: "Social gatherings and celebrations",
    longDescription: "Connect with others at networking events, parties, celebrations, and social gatherings that bring communities together."
  },
  {
    id: "sports",
    name: "Sports & Fitness",
    iconName: "trophy",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    description: "Athletic events and competitions",
    longDescription: "Stay active with sports tournaments, fitness classes, marathons, and athletic competitions for all skill levels."
  },
  {
    id: "entertainment",
    name: "Entertainment & Shows",
    iconName: "film",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop",
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
    description: "Theater, comedy, and live performances",
    longDescription: "Enjoy theater productions, comedy shows, stand-up performances, and live entertainment that will keep you entertained."
  },
  {
    id: "food",
    name: "Food & Dining",
    iconName: "utensils",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    description: "Culinary experiences and food festivals",
    longDescription: "Savor delicious experiences at food festivals, cooking classes, wine tastings, and culinary events that celebrate gastronomy."
  },
  {
    id: "business",
    name: "Business & Networking",
    iconName: "briefcase",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop",
    color: "from-slate-500 to-gray-600",
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/20",
    description: "Professional networking and conferences",
    longDescription: "Grow your career with business conferences, networking events, startup meetups, and professional development opportunities."
  },
  {
    id: "wellness",
    name: "Wellness & Health",
    iconName: "heart",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    description: "Health, wellness, and mindfulness events",
    longDescription: "Prioritize your well-being with yoga sessions, meditation workshops, health seminars, and wellness retreats."
  },
  {
    id: "tech",
    name: "Technology & Innovation",
    iconName: "code",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    description: "Tech meetups, hackathons, and conferences",
    longDescription: "Stay ahead of the curve with tech conferences, hackathons, coding workshops, and innovation summits."
  }
];

export default async function CategoriesPage() {
  const supabase = await createClient();

  // Get all published events
  const { data: allEvents } = await supabase
    .from("events")
    .select(`
      *,
      organization:organizations(id, name, slug, logo_url)
    `)
    .eq("status", "published")
    .order("start_date", { ascending: true });

  // Get past events for statistics
  const now = new Date().toISOString();
  const { data: pastEvents } = await supabase
    .from("events")
    .select("id")
    .eq("status", "published")
    .lte("end_date", now);

  // Group events by category (enhanced keyword matching)
  const getEventsByCategory = (categoryId: string) => {
    if (!allEvents) return [];
    const keywords: Record<string, string[]> = {
      music: ["music", "concert", "festival", "band", "dj", "live", "sound", "audio", "song", "musician", "gig", "performance"],
      education: ["workshop", "seminar", "course", "training", "learn", "education", "class", "lesson", "tutorial", "study", "academic"],
      party: ["party", "celebration", "social", "gathering", "networking", "meetup", "get-together", "festivity"],
      sports: ["sport", "fitness", "marathon", "race", "competition", "game", "athletic", "exercise", "workout", "training", "match"],
      entertainment: ["theater", "comedy", "show", "performance", "drama", "play", "entertainment", "stage", "theatre"],
      food: ["food", "dining", "culinary", "cooking", "restaurant", "cuisine", "tasting", "chef", "kitchen", "gastronomy", "meal"],
      business: ["business", "networking", "conference", "startup", "entrepreneur", "professional", "corporate", "career", "industry"],
      wellness: ["wellness", "health", "yoga", "meditation", "mindfulness", "fitness", "therapy", "healing", "spa", "retreat"],
      tech: ["tech", "technology", "coding", "programming", "hackathon", "software", "developer", "innovation", "digital", "ai", "code"]
    };
    
    const categoryKeywords = keywords[categoryId] || [];
    return allEvents.filter(event => {
      const text = `${event.title} ${event.description || ""} ${event.location || ""}`.toLowerCase();
      return categoryKeywords.some(keyword => text.includes(keyword));
    });
  };

  // Calculate statistics for each category
  const categoriesWithStats = categories.map(category => {
    const events = getEventsByCategory(category.id);
    const upcomingEvents = events.filter(e => new Date(e.start_date) > new Date());
    const pastEventsCount = events.filter(e => new Date(e.end_date) <= new Date()).length;
    const totalCapacity = events.reduce((sum, e) => sum + (e.total_capacity || 0), 0);
    const bookedCapacity = events.reduce((sum, e) => sum + ((e.total_capacity || 0) - (e.available_capacity || 0)), 0);
    const freeEvents = events.filter(e => e.is_free).length;
    const paidEvents = events.filter(e => !e.is_free).length;
    
    // Calculate popularity score (based on events count, upcoming events, and capacity)
    const popularityScore = upcomingEvents.length * 3 + events.length + Math.floor(totalCapacity / 100);

    return {
      ...category,
      totalEvents: events.length,
      upcomingEvents: upcomingEvents.length,
      pastEvents: pastEventsCount,
      totalCapacity,
      bookedCapacity,
      freeEvents,
      paidEvents,
      popularityScore,
      featuredEvents: upcomingEvents.slice(0, 6),
      recentEvents: events.slice(0, 3)
    };
  });

  // Sort by popularity for trending
  const trendingCategories = [...categoriesWithStats]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 3);

  // Calculate overall statistics
  const totalUpcomingEvents = allEvents?.filter(e => new Date(e.start_date) > new Date()).length || 0;
  const totalPastEvents = pastEvents?.length || 0;
  const totalEvents = allEvents?.length || 0;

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
                Explore {categories.length} unique categories and find exactly what you're looking for
              </p>

              {/* Enhanced Stats */}
              <div className="flex items-center justify-center gap-8 pt-8 flex-wrap">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{categories.length}</div>
                  <div className="text-white/80 text-sm">Categories</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{totalEvents}+</div>
                  <div className="text-white/80 text-sm">Total Events</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{totalUpcomingEvents}+</div>
                  <div className="text-white/80 text-sm">Upcoming</div>
                </div>
                <div className="w-px h-12 bg-white/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">{totalPastEvents}+</div>
                  <div className="text-white/80 text-sm">Past Events</div>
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
        {/* Client Component for Interactive Features */}
        <CategoriesClient 
          categories={categoriesWithStats}
          allEvents={allEvents || []}
        />

        {/* Trending Categories Section */}
        {trendingCategories.length > 0 && (
          <FadeIn delay={0.2}>
            <section className="py-16">
              <div className="flex items-center gap-3 mb-8">
                <TrendingUpIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                <h2 className="text-4xl font-bold">Trending Categories</h2>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Most Popular
                </Badge>
              </div>
              
              <StaggerContainer className="grid md:grid-cols-3 gap-6 mb-16">
                {trendingCategories.map((category, index) => (
                  <StaggerItem key={category.id}>
                    <Link 
                      href={`/events?category=${category.id}`}
                      className="group relative overflow-hidden rounded-3xl border-2 border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 block"
                    >
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <Image 
                          src={category.image}
                          alt={category.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/40"></div>
                      </div>

                      {/* Trending Badge */}
                      <div className="absolute top-4 right-4 z-10">
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white font-bold">
                          <StarIcon className="w-3 h-3 mr-1" />
                          #{index + 1} Trending
                        </Badge>
                      </div>

                      {/* Content */}
                      <div className="relative p-8 min-h-[350px] flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} shadow-lg`}>
                              {(() => {
                                const IconComponent = iconMap[category.iconName];
                                return IconComponent ? <IconComponent className="w-6 h-6 text-white" /> : null;
                              })()}
                            </div>
                            <Badge className={`bg-gradient-to-r ${category.color} text-white border-0`}>
                              {category.upcomingEvents} upcoming
                            </Badge>
                          </div>
                          
                          <h3 className="text-3xl font-bold text-white mb-2">{category.name}</h3>
                          <p className="text-white/90 text-base mb-4">{category.description}</p>
                          
                          {/* Stats */}
                          <div className="flex items-center gap-4 text-white/80 text-sm">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="w-4 h-4" />
                              <span>{category.totalEvents} total</span>
                            </div>
                            <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                            <div className="flex items-center gap-1">
                              <UsersIcon className="w-4 h-4" />
                              <span>{category.totalCapacity.toLocaleString()} capacity</span>
                            </div>
                          </div>
                        </div>

                        {/* View Button */}
                        <div className="mt-6">
                          <div className="w-full p-3 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-center font-semibold hover:bg-white/30 transition-all group-hover:scale-105">
                            Explore {category.name}
                            <SearchIcon className="w-4 h-4 ml-2 inline" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </section>
          </FadeIn>
        )}

        {/* Category Detail Sections */}
        {categoriesWithStats.map((category, index) => {
          if (category.featuredEvents.length === 0) return null;
          
          return (
            <FadeIn key={`detail-${category.id}`} delay={0.4 + (index * 0.1)}>
              <section className="py-16 border-t border-border">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} shadow-lg`}>
                      {(() => {
                        const IconComponent = iconMap[category.iconName];
                        return IconComponent ? <IconComponent className="w-6 h-6 text-white" /> : null;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">{category.name}</h2>
                      <p className="text-muted-foreground">{category.longDescription}</p>
                    </div>
                  </div>
                  <Link 
                    href={`/events?category=${category.id}`}
                    className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
                  >
                    View All →
                  </Link>
                </div>

                {/* Category Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="text-2xl font-bold">{category.totalEvents}</div>
                    <div className="text-xs text-muted-foreground">Total Events</div>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="text-2xl font-bold">{category.upcomingEvents}</div>
                    <div className="text-xs text-muted-foreground">Upcoming</div>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="text-2xl font-bold">{category.freeEvents}</div>
                    <div className="text-xs text-muted-foreground">Free Events</div>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="text-2xl font-bold">{category.paidEvents}</div>
                    <div className="text-xs text-muted-foreground">Paid Events</div>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50 border border-border">
                    <div className="text-2xl font-bold">{Math.round((category.bookedCapacity / category.totalCapacity) * 100) || 0}%</div>
                    <div className="text-xs text-muted-foreground">Booked</div>
                  </div>
                </div>

                {/* Featured Events Grid */}
                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.featuredEvents.map((event: any) => (
                    <StaggerItem key={event.id}>
                      <EventCard event={event} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </section>
            </FadeIn>
          );
        })}

        {/* Bottom CTA Section */}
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
      </div>
    </div>
  );
}
