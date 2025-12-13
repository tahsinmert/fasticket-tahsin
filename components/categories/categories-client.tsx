"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  SearchIcon, 
  FilterIcon, 
  TrendingUpIcon, 
  CalendarIcon, 
  UsersIcon,
  MusicIcon,
  GraduationCapIcon,
  PartyPopperIcon,
  TrophyIcon,
  FilmIcon,
  UtensilsIcon,
  BriefcaseIcon,
  HeartIcon,
  CodeIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";

interface Category {
  id: string;
  name: string;
  iconName: string;
  image: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  longDescription: string;
  totalEvents: number;
  upcomingEvents: number;
  pastEvents: number;
  totalCapacity: number;
  bookedCapacity: number;
  freeEvents: number;
  paidEvents: number;
  popularityScore: number;
  featuredEvents: any[];
  recentEvents: any[];
}

// Icon mapping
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

interface CategoriesClientProps {
  categories: Category[];
  allEvents: any[];
}

type SortOption = "popularity" | "events" | "upcoming" | "name";

export function CategoriesClient({ categories, allEvents }: CategoriesClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "upcoming" | "free">("all");

  // Filter and sort categories
  const filteredAndSortedCategories = useMemo(() => {
    let filtered = categories;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(category =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        category.longDescription.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (selectedFilter === "upcoming") {
      filtered = filtered.filter(category => category.upcomingEvents > 0);
    } else if (selectedFilter === "free") {
      filtered = filtered.filter(category => category.freeEvents > 0);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "popularity":
          return b.popularityScore - a.popularityScore;
        case "events":
          return b.totalEvents - a.totalEvents;
        case "upcoming":
          return b.upcomingEvents - a.upcomingEvents;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [categories, searchQuery, sortBy, selectedFilter]);

  return (
    <FadeIn delay={0.2}>
      <section className="py-16">
        {/* Search and Filter Bar */}
        <div className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-6 shadow-2xl shadow-purple-500/10 mb-12">
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search categories by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Status Filter Tabs */}
              <Tabs value={selectedFilter} onValueChange={(v) => setSelectedFilter(v as typeof selectedFilter)}>
                <TabsList className="grid grid-cols-3 gap-2 bg-muted/50 p-1.5 rounded-2xl h-auto">
                  <TabsTrigger 
                    value="all" 
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <FilterIcon className="w-4 h-4 mr-2" />
                    <span className="font-semibold">All</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="upcoming"
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Upcoming</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="free"
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <span className="font-semibold">Free Events</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Sort Dropdown */}
              <div className="flex-1 lg:flex-initial">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full lg:w-auto px-4 py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm focus:border-purple-500 dark:focus:border-purple-500 transition-colors font-semibold"
                >
                  <option value="popularity">Sort by Popularity</option>
                  <option value="events">Sort by Total Events</option>
                  <option value="upcoming">Sort by Upcoming Events</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>
            </div>

            {/* Active Filters Display */}
            {(searchQuery || selectedFilter !== "all") && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-2"
              >
                {searchQuery && (
                  <Badge variant="secondary" className="px-3 py-1">
                    Search: {searchQuery}
                    <button
                      onClick={() => setSearchQuery("")}
                      className="ml-2 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                {selectedFilter !== "all" && (
                  <Badge variant="secondary" className="px-3 py-1">
                    Filter: {selectedFilter === "upcoming" ? "Upcoming Events" : "Free Events"}
                    <button
                      onClick={() => setSelectedFilter("all")}
                      className="ml-2 hover:text-destructive"
                    >
                      ×
                    </button>
                  </Badge>
                )}
                <Badge variant="secondary" className="px-3 py-1">
                  {filteredAndSortedCategories.length} categories found
                </Badge>
              </motion.div>
            )}
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="mb-8">
            <p className="text-muted-foreground">
              Found <span className="font-bold text-foreground">{filteredAndSortedCategories.length}</span> categories matching "{searchQuery}"
            </p>
          </div>
        )}

        {/* Categories Grid - Enhanced with Search Results */}
        <AnimatePresence mode="wait">
          {filteredAndSortedCategories.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredAndSortedCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link 
                    href={`/events?category=${category.id}`}
                    className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl block bg-card h-full"
                  >
                    {/* Category Image Header */}
                    <div className="relative h-40 overflow-hidden">
                      <Image 
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      
                      {/* Icon Badge */}
                      <div className="absolute top-4 left-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          {(() => {
                            const IconComponent = iconMap[category.iconName];
                            return IconComponent ? <IconComponent className="w-6 h-6 text-white" /> : null;
                          })()}
                        </div>
                      </div>

                      {/* Stats Badges */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Badge className={`bg-gradient-to-r ${category.color} text-white border-0`}>
                          {category.upcomingEvents} upcoming
                        </Badge>
                        {category.popularityScore > 50 && (
                          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
                            <TrendingUpIcon className="w-3 h-3 mr-1" />
                            Popular
                          </Badge>
                        )}
                      </div>

                      {/* Category Name on Image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                        <p className="text-white/90 text-sm line-clamp-1">{category.description}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      {/* Statistics Grid */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="text-center p-2 rounded-lg bg-muted/50">
                          <div className="text-lg font-bold text-foreground">{category.totalEvents}</div>
                          <div className="text-xs text-muted-foreground">Total</div>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-muted/50">
                          <div className="text-lg font-bold text-foreground">{category.freeEvents}</div>
                          <div className="text-xs text-muted-foreground">Free</div>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-muted/50">
                          <div className="text-lg font-bold text-foreground">{category.totalCapacity.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Capacity</div>
                        </div>
                      </div>

                      {/* Progress Bar for Bookings */}
                      {category.totalCapacity > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Bookings</span>
                            <span>{Math.round((category.bookedCapacity / category.totalCapacity) * 100)}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${category.color} transition-all duration-500`}
                              style={{ width: `${Math.min((category.bookedCapacity / category.totalCapacity) * 100, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      {/* View Button */}
                      <div className="pt-2">
                        <div className="w-full p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-center text-sm font-semibold text-purple-600 dark:text-purple-400 hover:from-purple-500/20 hover:to-pink-500/20 transition-all group-hover:scale-105">
                          Explore {category.name}
                          <SearchIcon className="w-4 h-4 ml-2 inline" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-4">
                <SearchIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold mb-2">No categories found</p>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search query or filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedFilter("all");
                }}
                className="text-purple-600 dark:text-purple-400 hover:underline font-semibold"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </FadeIn>
  );
}

