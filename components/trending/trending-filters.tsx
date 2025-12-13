"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  CalendarIcon, 
  TrendingUpIcon, 
  RocketIcon, 
  BarChart3Icon, 
  ClockIcon, 
  DollarSignIcon,
  MapPinIcon,
  FilterIcon,
  X
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface TrendingFiltersProps {
  currentPeriod: "today" | "week" | "month" | "all";
  currentCategory: "booked" | "selling" | "capacity" | "recent" | "upcoming" | "revenue";
  currentLocation: string;
  currentPrice: "free" | "paid" | "all";
}

export function TrendingFilters({
  currentPeriod,
  currentCategory,
  currentLocation,
  currentPrice,
}: TrendingFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [location, setLocation] = useState(currentLocation);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    const timer = setTimeout(() => {
      updateParams({ location: location });
    }, 500);

    setDebounceTimer(timer);

    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [location]);

  const updateParams = (updates: {
    period?: string;
    category?: string;
    location?: string;
    price?: string;
  }) => {
    const params = new URLSearchParams(searchParams);
    
    if (updates.period !== undefined) {
      if (updates.period === "all") {
        params.delete("period");
      } else {
        params.set("period", updates.period);
      }
    }
    
    if (updates.category !== undefined) {
      if (updates.category === "booked") {
        params.delete("category");
      } else {
        params.set("category", updates.category);
      }
    }
    
    if (updates.location !== undefined) {
      if (!updates.location) {
        params.delete("location");
      } else {
        params.set("location", updates.location);
      }
    }
    
    if (updates.price !== undefined) {
      if (updates.price === "all") {
        params.delete("price");
      } else {
        params.set("price", updates.price);
      }
    }
    
    router.push(`/trending?${params.toString()}`);
  };

  const handlePeriodChange = (value: string) => {
    updateParams({ period: value });
  };

  const handleCategoryChange = (value: string) => {
    updateParams({ category: value });
  };

  const handlePriceChange = (value: string) => {
    updateParams({ price: value });
  };

  const clearFilters = () => {
    router.push("/trending");
  };

  const hasActiveFilters = currentPeriod !== "all" || 
                          currentCategory !== "booked" || 
                          currentLocation !== "" || 
                          currentPrice !== "all";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-orange-200/50 dark:border-orange-800/50 rounded-3xl p-6 shadow-2xl shadow-orange-500/10"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FilterIcon className="w-5 h-5 text-orange-600" />
            <h3 className="text-xl font-bold">Filter Trending Events</h3>
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {/* Time Period Filter */}
        <div>
          <label className="text-sm font-semibold text-muted-foreground mb-3 block">
            Time Period
          </label>
          <Tabs value={currentPeriod} onValueChange={handlePeriodChange}>
            <TabsList className="grid grid-cols-4 gap-2 bg-muted/50 p-1.5 rounded-2xl h-auto w-full">
              <TabsTrigger 
                value="today" 
                className="rounded-xl py-3 px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-sm"
              >
                Today
              </TabsTrigger>
              <TabsTrigger 
                value="week"
                className="rounded-xl py-3 px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-sm"
              >
                This Week
              </TabsTrigger>
              <TabsTrigger 
                value="month"
                className="rounded-xl py-3 px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-sm"
              >
                This Month
              </TabsTrigger>
              <TabsTrigger 
                value="all"
                className="rounded-xl py-3 px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-sm"
              >
                All Time
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Category Filter */}
        <div>
          <label className="text-sm font-semibold text-muted-foreground mb-3 block">
            Trending Category
          </label>
          <Tabs value={currentCategory} onValueChange={handleCategoryChange}>
            <TabsList className="grid grid-cols-3 lg:grid-cols-6 gap-2 bg-muted/50 p-1.5 rounded-2xl h-auto w-full">
              <TabsTrigger 
                value="booked" 
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <TrendingUpIcon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Most Booked</span>
                <span className="lg:hidden">Booked</span>
              </TabsTrigger>
              <TabsTrigger 
                value="selling"
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <RocketIcon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Fastest</span>
                <span className="lg:hidden">Fast</span>
              </TabsTrigger>
              <TabsTrigger 
                value="capacity"
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-orange-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <BarChart3Icon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Filling</span>
                <span className="lg:hidden">Full</span>
              </TabsTrigger>
              <TabsTrigger 
                value="recent"
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <ClockIcon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Recent</span>
                <span className="lg:hidden">New</span>
              </TabsTrigger>
              <TabsTrigger 
                value="upcoming"
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <CalendarIcon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Soon</span>
                <span className="lg:hidden">Soon</span>
              </TabsTrigger>
              <TabsTrigger 
                value="revenue"
                className="rounded-xl py-3 px-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all text-xs lg:text-sm"
              >
                <DollarSignIcon className="w-4 h-4 mr-1 lg:mr-2" />
                <span className="hidden lg:inline">Revenue</span>
                <span className="lg:hidden">$</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Location and Price Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Location Filter */}
          <div>
            <label className="text-sm font-semibold text-muted-foreground mb-3 block">
              Location
            </label>
            <div className="relative">
              <MapPinIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <label className="text-sm font-semibold text-muted-foreground mb-3 block">
              Price
            </label>
            <Select value={currentPrice} onValueChange={handlePriceChange}>
              <SelectTrigger className="py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-orange-500 dark:focus:border-orange-500 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
                <SelectValue placeholder="All Prices" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="free">Free Events</SelectItem>
                <SelectItem value="paid">Paid Events</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters Indicator */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-4 border-t border-gray-200 dark:border-gray-700"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground font-medium">Active filters:</span>
              {currentPeriod !== "all" && (
                <Badge variant="secondary" className="text-sm">
                  Period: {currentPeriod}
                </Badge>
              )}
              {currentCategory !== "booked" && (
                <Badge variant="secondary" className="text-sm">
                  Category: {currentCategory}
                </Badge>
              )}
              {currentLocation && (
                <Badge variant="secondary" className="text-sm">
                  Location: {currentLocation}
                </Badge>
              )}
              {currentPrice !== "all" && (
                <Badge variant="secondary" className="text-sm">
                  Price: {currentPrice}
                </Badge>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

