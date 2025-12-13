// RFC-005: Advanced Event Filters Component - Modern Ultra Design

"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  Search as SearchIcon,
  Calendar as CalendarIcon, 
  Clock as ClockIcon, 
  Archive as ArchiveIcon,
  X as XIcon,
  TrendingUp as TrendingUpIcon,
  DollarSign as DollarSignIcon,
  Grid3x3 as Grid3x3Icon,
  List as ListIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", name: "All Categories" },
  { id: "music", name: "Music & Concerts" },
  { id: "education", name: "Education & Workshops" },
  { id: "party", name: "Parties & Social" },
  { id: "sports", name: "Sports & Fitness" },
  { id: "entertainment", name: "Entertainment & Shows" },
  { id: "food", name: "Food & Dining" },
  { id: "business", name: "Business & Networking" },
  { id: "wellness", name: "Wellness & Health" },
  { id: "tech", name: "Technology & Innovation" },
];

const sortOptions = [
  { value: "date-asc", label: "Date: Earliest First" },
  { value: "date-desc", label: "Date: Latest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popularity", label: "Most Popular" },
];

interface AdvancedEventFiltersProps {
  currentFilter: "upcoming" | "ongoing" | "past";
  searchQuery: string;
  currentView?: "grid" | "list";
  currentSort?: string;
  currentCategory?: string;
  currentPriceRange?: string;
}

export function AdvancedEventFilters({ 
  currentFilter,
  searchQuery,
  currentView = "grid",
  currentSort = "date-asc",
  currentCategory = "all",
  currentPriceRange = "all"
}: AdvancedEventFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchQuery);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    category: currentCategory,
    priceRange: currentPriceRange,
    sort: currentSort,
    view: currentView,
  });

  useEffect(() => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (search) {
        params.set("search", search);
      } else {
        params.delete("search");
      }
      router.push(`/events?${params.toString()}`);
    }, 500);

    setDebounceTimer(timer);

    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [search]);

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (key === "filter") {
      params.set("filter", value);
    } else if (key === "category") {
      if (value === "all") {
        params.delete("category");
      } else {
        params.set("category", value);
      }
      setActiveFilters(prev => ({ ...prev, category: value }));
    } else if (key === "priceRange") {
      if (value === "all") {
        params.delete("priceRange");
      } else {
        params.set("priceRange", value);
      }
      setActiveFilters(prev => ({ ...prev, priceRange: value }));
    } else if (key === "sort") {
      params.set("sort", value);
      setActiveFilters(prev => ({ ...prev, sort: value }));
    } else if (key === "view") {
      params.set("view", value);
      setActiveFilters(prev => ({ ...prev, view: value as "grid" | "list" }));
    }

    if (search) {
      params.set("search", search);
    }
    router.push(`/events?${params.toString()}`);
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams();
    params.set("filter", currentFilter);
    router.push(`/events?${params.toString()}`);
    setSearch("");
    setActiveFilters({
      category: "all",
      priceRange: "all",
      sort: "date-asc",
      view: "grid",
    });
  };

  const hasActiveFilters = currentCategory !== "all" || currentPriceRange !== "all" || searchQuery;

  return (
    <div className="space-y-4">
      {/* Main Filter Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-6 shadow-2xl shadow-purple-500/10"
      >
        <div className="flex flex-col gap-4">
          {/* Top Row: Search and Time Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
              <Input
                type="search"
                placeholder="Search events, locations, organizers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
              />
            </div>

            {/* Time Filter Tabs */}
            <div className="flex-shrink-0">
              <Tabs value={currentFilter} onValueChange={(v) => handleFilterChange("filter", v)}>
                <TabsList className="grid grid-cols-3 gap-2 bg-muted/50 p-1.5 rounded-2xl h-auto">
                  <TabsTrigger 
                    value="upcoming" 
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Upcoming</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="ongoing"
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <ClockIcon className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Ongoing</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="past"
                    className="rounded-xl py-3 px-6 data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500 data-[state=active]:to-gray-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                  >
                    <ArchiveIcon className="w-4 h-4 mr-2" />
                    <span className="font-semibold">Past</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          {/* Bottom Row: Advanced Filters */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
            {/* Category Filter */}
            <Select value={activeFilters.category} onValueChange={(v) => handleFilterChange("category", v)}>
              <SelectTrigger className="w-[200px] rounded-xl border-2 h-11">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Price Range Filter */}
            <Select value={activeFilters.priceRange} onValueChange={(v) => handleFilterChange("priceRange", v)}>
              <SelectTrigger className="w-[180px] rounded-xl border-2 h-11">
                <DollarSignIcon className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="free">Free Events</SelectItem>
                <SelectItem value="0-25">$0 - $25</SelectItem>
                <SelectItem value="25-50">$25 - $50</SelectItem>
                <SelectItem value="50-100">$50 - $100</SelectItem>
                <SelectItem value="100+">$100+</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort Options */}
            <Select value={activeFilters.sort} onValueChange={(v) => handleFilterChange("sort", v)}>
              <SelectTrigger className="w-[220px] rounded-xl border-2 h-11">
                <TrendingUpIcon className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="flex items-center gap-2 ml-auto border-2 border-gray-200 dark:border-gray-700 rounded-xl p-1">
              <Button
                variant={activeFilters.view === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFilterChange("view", "grid")}
                className={cn(
                  "rounded-lg",
                  activeFilters.view === "grid" && "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                )}
              >
                <Grid3x3Icon className="w-4 h-4" />
              </Button>
              <Button
                variant={activeFilters.view === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFilterChange("view", "list")}
                className={cn(
                  "rounded-lg",
                  activeFilters.view === "list" && "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                )}
              >
                <ListIcon className="w-4 h-4" />
              </Button>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
                className="rounded-xl border-2 h-11"
              >
                <XIcon className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          {/* Active Filters Display */}
          <AnimatePresence>
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2 pt-2 border-t border-gray-200 dark:border-gray-700"
              >
                {searchQuery && (
                  <Badge variant="secondary" className="px-3 py-1.5">
                    Search: {searchQuery}
                    <button
                      onClick={() => setSearch("")}
                      className="ml-2 hover:text-destructive"
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {currentCategory !== "all" && (
                  <Badge variant="secondary" className="px-3 py-1.5">
                    {categories.find(c => c.id === currentCategory)?.name}
                    <button
                      onClick={() => handleFilterChange("category", "all")}
                      className="ml-2 hover:text-destructive"
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {currentPriceRange !== "all" && (
                  <Badge variant="secondary" className="px-3 py-1.5">
                    {currentPriceRange === "free" ? "Free" : 
                     currentPriceRange === "100+" ? "$100+" :
                     `$${currentPriceRange}`}
                    <button
                      onClick={() => handleFilterChange("priceRange", "all")}
                      className="ml-2 hover:text-destructive"
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

