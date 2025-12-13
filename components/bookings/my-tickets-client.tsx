// Client Component for My Tickets with Search, Filter, and Sort

"use client";

import { useState, useMemo } from "react";
import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EnhancedTicketCard } from "./enhanced-ticket-card";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import {
  SearchIcon,
  FilterIcon,
  CalendarIcon,
  ArchiveIcon,
  XCircleIcon,
  SparklesIcon,
  ArrowUpDownIcon,
} from "lucide-react";
import Link from "next/link";
import type { Booking, Event } from "@/types/database";

interface MyTicketsClientProps {
  upcomingBookings: (Booking & {
    event: Event & { organization: { name: string; slug: string; logo_url: string | null } };
  })[];
  pastBookings: (Booking & {
    event: Event & { organization: { name: string; slug: string; logo_url: string | null } };
  })[];
  cancelledBookings: (Booking & {
    event: Event & { organization: { name: string; slug: string; logo_url: string | null } };
  })[];
}

type SortOption = "date-asc" | "date-desc" | "price-asc" | "price-desc" | "name-asc" | "name-desc";
type FilterOption = "all" | "free" | "paid" | "this-month" | "this-year";

export function MyTicketsClient({
  upcomingBookings,
  pastBookings,
  cancelledBookings,
}: MyTicketsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("date-desc");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");

  // Filter and sort function
  const filterAndSort = (
    bookings: (Booking & {
      event: Event & { organization: { name: string; slug: string; logo_url: string | null } };
    })[]
  ) => {
    let filtered = [...bookings];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.event.title.toLowerCase().includes(query) ||
          b.event.organization.name.toLowerCase().includes(query) ||
          b.event.location?.toLowerCase().includes(query) ||
          b.booking_code.toLowerCase().includes(query)
      );
    }

    // Filter by price/date
    if (filterBy === "free") {
      filtered = filtered.filter((b) => b.total_price === 0);
    } else if (filterBy === "paid") {
      filtered = filtered.filter((b) => b.total_price > 0);
    } else if (filterBy === "this-month") {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      filtered = filtered.filter(
        (b) => new Date(b.event.start_date) >= startOfMonth
      );
    } else if (filterBy === "this-year") {
      const now = new Date();
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      filtered = filtered.filter(
        (b) => new Date(b.event.start_date) >= startOfYear
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date-asc":
          return (
            new Date(a.event.start_date).getTime() -
            new Date(b.event.start_date).getTime()
          );
        case "date-desc":
          return (
            new Date(b.event.start_date).getTime() -
            new Date(a.event.start_date).getTime()
          );
        case "price-asc":
          return a.total_price - b.total_price;
        case "price-desc":
          return b.total_price - a.total_price;
        case "name-asc":
          return a.event.title.localeCompare(b.event.title);
        case "name-desc":
          return b.event.title.localeCompare(a.event.title);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredUpcoming = useMemo(
    () => filterAndSort(upcomingBookings),
    [upcomingBookings, searchQuery, sortBy, filterBy]
  );
  const filteredPast = useMemo(
    () => filterAndSort(pastBookings),
    [pastBookings, searchQuery, sortBy, filterBy]
  );
  const filteredCancelled = useMemo(
    () => filterAndSort(cancelledBookings),
    [cancelledBookings, searchQuery, sortBy, filterBy]
  );

  return (
    <>
      {/* Search and Filter Bar */}
      <div className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-4 shadow-xl">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by event name, organizer, location, or booking code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            />
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            <Select value={filterBy} onValueChange={(value) => setFilterBy(value as FilterOption)}>
              <SelectTrigger className="w-[180px] rounded-2xl border-2 bg-white/50 dark:bg-gray-800/50">
                <FilterIcon className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="free">Free Events</SelectItem>
                <SelectItem value="paid">Paid Events</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
              <SelectTrigger className="w-[180px] rounded-2xl border-2 bg-white/50 dark:bg-gray-800/50">
                <ArrowUpDownIcon className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Date (Newest)</SelectItem>
                <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Upcoming Tab */}
      <TabsContent value="upcoming" className="space-y-4">
        {filteredUpcoming.length === 0 ? (
          <Card className="border-2 border-dashed border-purple-200 dark:border-purple-800">
            <CardContent className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-6">
                <CalendarIcon className="w-10 h-10 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No Upcoming Tickets</h3>
              <p className="text-muted-foreground mb-6 text-lg">
                {searchQuery || filterBy !== "all"
                  ? "No tickets match your search criteria"
                  : "Discover amazing events and book your tickets today!"}
              </p>
              {!searchQuery && filterBy === "all" && (
                <Button asChild size="lg">
                  <Link href="/events">
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Browse Events
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="text-sm text-muted-foreground mb-4">
              Showing {filteredUpcoming.length} of {upcomingBookings.length} upcoming
              {searchQuery || filterBy !== "all" ? " (filtered)" : ""} ticket
              {filteredUpcoming.length !== 1 ? "s" : ""}
            </div>
            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredUpcoming.map((booking: any) => (
                <StaggerItem key={booking.id}>
                  <EnhancedTicketCard booking={booking} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </>
        )}
      </TabsContent>

      {/* Past Tab */}
      <TabsContent value="past" className="space-y-4">
        {filteredPast.length === 0 ? (
          <Card className="border-2 border-dashed border-gray-200 dark:border-gray-800">
            <CardContent className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-6">
                <ArchiveIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No Past Tickets</h3>
              <p className="text-muted-foreground text-lg">
                {searchQuery || filterBy !== "all"
                  ? "No tickets match your search criteria"
                  : "Your attended events will appear here"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="text-sm text-muted-foreground mb-4">
              Showing {filteredPast.length} of {pastBookings.length} past
              {searchQuery || filterBy !== "all" ? " (filtered)" : ""} ticket
              {filteredPast.length !== 1 ? "s" : ""}
            </div>
            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPast.map((booking: any) => (
                <StaggerItem key={booking.id}>
                  <EnhancedTicketCard booking={booking} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </>
        )}
      </TabsContent>

      {/* Cancelled Tab */}
      <TabsContent value="cancelled" className="space-y-4">
        {filteredCancelled.length === 0 ? (
          <Card className="border-2 border-dashed border-red-200 dark:border-red-800">
            <CardContent className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full mb-6">
                <XCircleIcon className="w-10 h-10 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No Cancelled Tickets</h3>
              <p className="text-muted-foreground text-lg">
                {searchQuery || filterBy !== "all"
                  ? "No tickets match your search criteria"
                  : "You haven't cancelled any bookings"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="text-sm text-muted-foreground mb-4">
              Showing {filteredCancelled.length} of {cancelledBookings.length} cancelled
              {searchQuery || filterBy !== "all" ? " (filtered)" : ""} ticket
              {filteredCancelled.length !== 1 ? "s" : ""}
            </div>
            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCancelled.map((booking: any) => (
                <StaggerItem key={booking.id}>
                  <EnhancedTicketCard booking={booking} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </>
        )}
      </TabsContent>
    </>
  );
}


