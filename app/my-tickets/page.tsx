// RFC-006: My Tickets Page - Modern Ultra Design

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TicketCard } from "@/components/bookings/ticket-card";
import { FadeIn } from "@/components/animations/fade-in";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import Image from "next/image";
import { TicketIcon, CalendarIcon, ArchiveIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";

export default async function MyTicketsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get all bookings
  const { data: bookings } = await supabase
    .from("bookings")
    .select(`
      *,
      event:events(
        *,
        organization:organizations(name, slug)
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // Separate into upcoming and past
  const now = new Date();
  const upcomingBookings = bookings?.filter(
    (b: any) => new Date(b.event.start_date) > now && b.status === "confirmed"
  );
  const pastBookings = bookings?.filter(
    (b: any) => new Date(b.event.start_date) <= now || b.status === "cancelled"
  );

  return (
    <div className="min-h-screen">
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
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 via-purple-600/80 to-pink-600/80 dark:from-blue-900/80 dark:via-purple-900/80 dark:to-pink-900/80"></div>
        </div>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30 mb-4">
                  <TicketIcon className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-medium">Your Collection</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
                  My Tickets
                </h1>
                <p className="text-xl text-white/90">
                  Manage all your event tickets in one place
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/30">
                  <div className="text-3xl font-black text-white">
                    {(upcomingBookings?.length || 0) + (pastBookings?.length || 0)}
                  </div>
                  <div className="text-white/80 text-sm">Total Tickets</div>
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
        <FadeIn delay={0.2}>
          <Tabs defaultValue="upcoming" className="space-y-6">
            <div className="backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-2 border-purple-200/50 dark:border-purple-800/50 rounded-3xl p-2">
              <TabsList className="grid grid-cols-2 gap-2 bg-transparent">
                <TabsTrigger 
                  value="upcoming" 
                  className="rounded-2xl py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                >
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  <span className="font-semibold text-lg">Upcoming</span>
                  <Badge className="ml-2 bg-white/20 border-0">
                    {upcomingBookings?.length || 0}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger 
                  value="past"
                  className="rounded-2xl py-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500 data-[state=active]:to-gray-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
                >
                  <ArchiveIcon className="w-5 h-5 mr-2" />
                  <span className="font-semibold text-lg">Past</span>
                  <Badge className="ml-2 bg-white/20 border-0">
                    {pastBookings?.length || 0}
                  </Badge>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="upcoming" className="space-y-4">
              {!upcomingBookings || upcomingBookings.length === 0 ? (
                <Card className="border-2 border-dashed border-purple-200 dark:border-purple-800">
                  <CardContent className="py-20 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-6">
                      <CalendarIcon className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">No Upcoming Tickets</h3>
                    <p className="text-muted-foreground mb-6 text-lg">
                      Discover amazing events and book your tickets today!
                    </p>
                    <Button asChild size="lg">
                      <Link href="/events">
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        Browse Events
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {upcomingBookings.map((booking: any) => (
                    <StaggerItem key={booking.id}>
                      <TicketCard booking={booking} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>

            <TabsContent value="past" className="space-y-4">
              {!pastBookings || pastBookings.length === 0 ? (
                <Card className="border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <CardContent className="py-20 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-6">
                      <ArchiveIcon className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">No Past Tickets</h3>
                    <p className="text-muted-foreground text-lg">
                      Your attended events will appear here
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {pastBookings.map((booking: any) => (
                    <StaggerItem key={booking.id}>
                      <TicketCard booking={booking} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </TabsContent>
          </Tabs>
        </FadeIn>
      </div>
    </div>
  );
}

