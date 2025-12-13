// RFC-006: My Tickets Page - Advanced & Detailed Design

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EnhancedTicketCard } from "@/components/bookings/enhanced-ticket-card";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import Image from "next/image";
import {
  TicketIcon,
  CalendarIcon,
  ArchiveIcon,
  DollarSignIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { MyTicketsClient } from "@/components/bookings/my-tickets-client";

export default async function MyTicketsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get all bookings with full details
  const { data: bookings } = await supabase
    .from("bookings")
    .select(`
      *,
      event:events(
        *,
        organization:organizations(name, slug, logo_url)
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // Separate into different categories
  const now = new Date();
  const upcomingBookings = bookings?.filter(
    (b: any) => new Date(b.event.start_date) > now && b.status === "confirmed"
  ) || [];
  const pastBookings = bookings?.filter(
    (b: any) => new Date(b.event.start_date) <= now && b.status === "confirmed"
  ) || [];
  const cancelledBookings = bookings?.filter(
    (b: any) => b.status === "cancelled"
  ) || [];

  // Calculate statistics
  const totalBookings = bookings?.length || 0;
  const totalSpent = bookings?.reduce((sum: number, b: any) => sum + (b.total_price || 0), 0) || 0;
  const totalTickets = bookings?.reduce((sum: number, b: any) => sum + (b.quantity || 0), 0) || 0;
  const upcomingCount = upcomingBookings.length;
  const pastCount = pastBookings.length;
  const cancelledCount = cancelledBookings.length;

  // Get user profile for additional info
  const { data: profile } = await supabase
    .from("profiles")
    .select("fullname, avatar_url")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-50/30 dark:via-purple-950/20 to-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/my-tickets-hero.png"
            alt="My Tickets Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/85 via-purple-600/85 to-pink-600/85 dark:from-blue-900/85 dark:via-purple-900/85 dark:to-pink-900/85"></div>
        </div>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30 mb-4">
                  <TicketIcon className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-medium">Your Collection</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
                  My Tickets
                </h1>
                <p className="text-xl text-white/90 max-w-2xl">
                  Manage all your event tickets, view details, download tickets, and track your event history
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
              fill="currentColor"
              className="text-background"
            />
          </svg>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20 pb-20">
        {/* Statistics Cards */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-2 border-purple-200/50 dark:border-purple-800/50 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Tickets</p>
                    <p className="text-3xl font-black text-purple-600 dark:text-purple-400">
                      {totalTickets}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <TicketIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Across {totalBookings} booking{totalBookings !== 1 ? "s" : ""}
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-2 border-blue-200/50 dark:border-blue-800/50 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Upcoming Events</p>
                    <p className="text-3xl font-black text-blue-600 dark:text-blue-400">
                      {upcomingCount}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <CalendarIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {upcomingCount === 0 ? "No upcoming events" : "Events to attend"}
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-2 border-green-200/50 dark:border-green-800/50 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                    <p className="text-3xl font-black text-green-600 dark:text-green-400">
                      ${totalSpent.toFixed(2)}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <DollarSignIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {totalSpent === 0 ? "All free events" : "Lifetime spending"}
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-2 border-pink-200/50 dark:border-pink-800/50 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Past Events</p>
                    <p className="text-3xl font-black text-pink-600 dark:text-pink-400">
                      {pastCount}
                    </p>
                  </div>
                  <div className="p-3 bg-pink-100 dark:bg-pink-900/30 rounded-full">
                    <CheckCircleIcon className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {pastCount === 0 ? "No past events" : "Events attended"}
                </p>
              </CardContent>
            </Card>
          </div>
        </FadeIn>

        {/* Main Content with Tabs */}
        <FadeIn delay={0.3}>
          <Tabs defaultValue="upcoming" className="space-y-6">
            <div className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-2">
              <TabsList className="grid grid-cols-3 gap-2 bg-transparent">
                <TabsTrigger
                  value="upcoming"
                  className="rounded-2xl py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                >
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  <span className="font-semibold text-lg">Upcoming</span>
                  <Badge className="ml-2 bg-white/20 border-0">
                    {upcomingCount}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="rounded-2xl py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500 data-[state=active]:to-gray-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                >
                  <ArchiveIcon className="w-5 h-5 mr-2" />
                  <span className="font-semibold text-lg">Past</span>
                  <Badge className="ml-2 bg-white/20 border-0">
                    {pastCount}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="cancelled"
                  className="rounded-2xl py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-red-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                >
                  <XCircleIcon className="w-5 h-5 mr-2" />
                  <span className="font-semibold text-lg">Cancelled</span>
                  <Badge className="ml-2 bg-white/20 border-0">
                    {cancelledCount}
                  </Badge>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Client Component for Search, Filter, and Sort */}
            <MyTicketsClient
              upcomingBookings={upcomingBookings}
              pastBookings={pastBookings}
              cancelledBookings={cancelledBookings}
            />
          </Tabs>
        </FadeIn>
      </div>
    </div>
  );
}
