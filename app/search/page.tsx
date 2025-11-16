"use client";

import { useState, useEffect, Suspense } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";
import { 
  SearchIcon, 
  FilterIcon,
  CalendarIcon,
  MapPinIcon,
  XIcon,
  SlidersHorizontalIcon
} from "lucide-react";
import { useSearchParams } from "next/navigation";

function SearchContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    location: "",
    dateFrom: "",
    dateTo: "",
    priceMin: "",
    priceMax: "",
    freeOnly: false
  });
  const [showFilters, setShowFilters] = useState(false);

  const supabase = createClient();

  const searchEvents = async () => {
    setLoading(true);
    try {
      let queryBuilder = supabase
        .from("events")
        .select(`
          *,
          organization:organizations(*)
        `)
        .eq("status", "published")
        .gt("start_date", new Date().toISOString());

      // Text search
      if (query.trim()) {
        queryBuilder = queryBuilder.or(`title.ilike.%${query}%,description.ilike.%${query}%,location.ilike.%${query}%`);
      }

      // Location filter
      if (filters.location) {
        queryBuilder = queryBuilder.ilike("location", `%${filters.location}%`);
      }

      // Date filters
      if (filters.dateFrom) {
        queryBuilder = queryBuilder.gte("start_date", filters.dateFrom);
      }
      if (filters.dateTo) {
        queryBuilder = queryBuilder.lte("end_date", filters.dateTo);
      }

      // Price filters
      if (filters.freeOnly) {
        queryBuilder = queryBuilder.eq("is_free", true);
      } else {
        if (filters.priceMin) {
          queryBuilder = queryBuilder.gte("ticket_price", parseFloat(filters.priceMin));
        }
        if (filters.priceMax) {
          queryBuilder = queryBuilder.lte("ticket_price", parseFloat(filters.priceMax));
        }
      }

      const { data, error } = await queryBuilder
        .order("start_date", { ascending: true })
        .limit(50);

      if (error) {
        console.error("Search error:", error);
      } else {
        setEvents(data || []);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchEvents();
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchEvents();
  };

  const clearFilters = () => {
    setFilters({
      location: "",
      dateFrom: "",
      dateTo: "",
      priceMin: "",
      priceMax: "",
      freeOnly: false
    });
    setQuery("");
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== "" && v !== false).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Search Events
              </h1>
              <p className="text-center text-muted-foreground mb-8">
                Find the perfect event for you
              </p>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search events, locations, organizers..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-12 pr-4 h-14 text-lg"
                  />
                </div>

                <div className="flex gap-2">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    disabled={loading}
                  >
                    {loading ? "Searching..." : "Search"}
                    <SearchIcon className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <SlidersHorizontalIcon className="w-5 h-5 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>
                </div>
              </form>

              {/* Advanced Filters */}
              {showFilters && (
                <div className="mt-6 p-6 bg-card border rounded-xl space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Advanced Filters</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                      >
                        <XIcon className="w-4 h-4 mr-2" />
                        Clear All
                      </Button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Location</label>
                        <Input
                          placeholder="City or venue"
                          value={filters.location}
                          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">From Date</label>
                        <Input
                          type="date"
                          value={filters.dateFrom}
                          onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">To Date</label>
                        <Input
                          type="date"
                          value={filters.dateTo}
                          onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">Min Price</label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={filters.priceMin}
                          onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">Max Price</label>
                        <Input
                          type="number"
                          placeholder="1000"
                          value={filters.priceMax}
                          onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                        />
                      </div>

                      <div className="flex items-center space-x-2 pt-6">
                        <input
                          type="checkbox"
                          id="freeOnly"
                          checked={filters.freeOnly}
                          onChange={(e) => setFilters({ ...filters, freeOnly: e.target.checked })}
                          className="w-4 h-4"
                        />
                        <label htmlFor="freeOnly" className="text-sm font-medium">
                          Free events only
                        </label>
                      </div>
                    </div>
                  </div>
              )}
            </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Searching events...</p>
            </div>
          ) : events.length > 0 ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Found <span className="font-semibold text-foreground">{events.length}</span> events
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event: any) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <SearchIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria or filters
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading search...</p>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}

