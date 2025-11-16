// RFC-005: Event Filters Component - Modern Ultra Design

"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { SearchIcon, CalendarIcon, ClockIcon, ArchiveIcon } from "lucide-react";
import { motion } from "framer-motion";

interface EventFiltersProps {
  currentFilter: "upcoming" | "ongoing" | "past";
  searchQuery: string;
}

export function EventFilters({ currentFilter, searchQuery }: EventFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchQuery);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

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

  const handleFilterChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("filter", value);
    if (search) {
      params.set("search", search);
    }
    router.push(`/events?${params.toString()}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-6 shadow-2xl shadow-purple-500/10"
    >
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
        {/* Search Bar */}
        <div className="relative flex-1 w-full">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for amazing events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
          />
        </div>

        {/* Filter Tabs */}
        <div className="w-full lg:w-auto">
          <Tabs value={currentFilter} onValueChange={handleFilterChange}>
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

      {/* Active Filter Indicator */}
      {search && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
        >
          <p className="text-sm text-muted-foreground">
            Searching for: <span className="font-semibold text-purple-600 dark:text-purple-400">{search}</span>
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

