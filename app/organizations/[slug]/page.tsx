// RFC-004: Organization Public Page - Enhanced Detailed Version

import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { isOrganizerServer } from "@/lib/auth/server-permissions";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { EventCard } from "@/components/events/event-card";
import {
  CalendarIcon,
  UsersIcon,
  TicketIcon,
  TrendingUpIcon,
  BuildingIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function OrganizationPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get organization
  const { data: organization, error } = await supabase
    .from("organizations")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !organization) {
    notFound();
  }

  // Get creator info
  const { data: creator } = await supabase
    .from("profiles")
    .select("fullname, avatar_url, bio")
    .eq("id", organization.created_by)
    .single();

  // Get all events with organization data
  const { data: allEvents } = await supabase
    .from("events")
    .select("*")
    .eq("organization_id", organization.id)
    .eq("status", "published")
    .order("start_date", { ascending: false });

  const now = new Date().toISOString();
  const upcomingEvents = allEvents?.filter(
    (e) => new Date(e.start_date) >= new Date(now)
  ) || [];
  const pastEvents = allEvents?.filter(
    (e) => new Date(e.end_date) < new Date(now)
  ) || [];

  // Get member count and members
  const { count: memberCount } = await supabase
    .from("organization_members")
    .select("*", { count: "exact", head: true })
    .eq("organization_id", organization.id);

  const { data: members } = await supabase
    .from("organization_members")
    .select(`
      *,
      profile:profiles(id, fullname, avatar_url)
    `)
    .eq("organization_id", organization.id)
    .order("joined_at", { ascending: false })
    .limit(12);

  // Get organizer count
  const { count: organizerCount } = await supabase
    .from("organization_members")
    .select("*", { count: "exact", head: true })
    .eq("organization_id", organization.id)
    .eq("role", "organizer");

  // Get total bookings across all events
  const { count: totalBookings } = await supabase
    .from("bookings")
    .select("*", { count: "exact", head: true })
    .eq("status", "confirmed")
    .in(
      "event_id",
      allEvents?.map((e) => e.id) || []
    );

  // Check if user is organizer
  const userIsOrganizer = user
    ? await isOrganizerServer(user.id, organization.id)
    : false;

  // Check if user is member
  let userIsMember = false;
  if (user) {
    const { data: userMember } = await supabase
      .from("organization_members")
      .select("id")
      .eq("organization_id", organization.id)
      .eq("user_id", user.id)
      .single();
    userIsMember = !!userMember;
  }

  const stats = [
    {
      label: "Total Events",
      value: allEvents?.length || 0,
      icon: CalendarIcon,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Upcoming Events",
      value: upcomingEvents.length,
      icon: TrendingUpIcon,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Total Members",
      value: memberCount || 0,
      icon: UsersIcon,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Total Bookings",
      value: totalBookings || 0,
      icon: TicketIcon,
      color: "from-orange-500 to-red-500",
    },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900">
        {organization.logo_url ? (
          <>
            <div className="absolute inset-0">
              <img
                src={organization.logo_url}
                alt={organization.name}
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>
        )}

        <div className="container mx-auto max-w-7xl px-4 py-16 md:py-24 relative z-10">
          <FadeIn delay={0.1}>
            <div className="max-w-4xl">
              {/* Logo/Icon */}
              <div className="mb-6">
                {organization.logo_url ? (
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl">
                    <img
                      src={organization.logo_url}
                      alt={organization.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-md border-4 border-white/30 shadow-2xl flex items-center justify-center">
                    <span className="text-4xl font-black text-white">
                      {organization.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight">
                {organization.name}
              </h1>

              {/* Description */}
              {organization.description && (
                <p className="text-xl text-white/90 mb-6 leading-relaxed">
                  {organization.description}
                </p>
              )}

              {/* Creator Info */}
              {creator && (
                <div className="flex items-center gap-3 mb-6">
                  <Avatar className="w-10 h-10 border-2 border-white/30">
                    <AvatarImage src={creator.avatar_url || ""} />
                    <AvatarFallback className="bg-white/20 text-white">
                      {getInitials(creator.fullname || "U")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-white/70 text-sm">Created by</p>
                    <p className="text-white font-semibold">{creator.fullname}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-4 flex-wrap">
                {userIsOrganizer && (
                  <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                    <Link href={`/organizations/${slug}/manage`}>
                      <BuildingIcon className="w-5 h-5 mr-2" />
                      Manage Organization
                    </Link>
                  </Button>
                )}
                {userIsOrganizer && (
                  <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                    <Link href={`/organizations/${slug}/events/create`}>
                      <SparklesIcon className="w-5 h-5 mr-2" />
                      Create Event
                    </Link>
                  </Button>
                )}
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

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20 pb-16">
        {/* Statistics Cards */}
        <SlideUp delay={0.2}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="border-2 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-card to-muted/30"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">
                          {stat.label}
                        </p>
                        <p className="text-3xl font-black">{stat.value}</p>
                      </div>
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </SlideUp>

        {/* Tabs Section */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-muted/50 p-1.5 h-auto">
            <TabsTrigger value="overview" className="px-6 py-2.5">
              <SparklesIcon className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="events" className="px-6 py-2.5">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Events ({allEvents?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="members" className="px-6 py-2.5">
              <UsersIcon className="w-4 h-4 mr-2" />
              Members ({memberCount || 0})
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* About Section */}
            <SlideUp delay={0.3}>
              <Card className="border-2 hover:border-purple-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <BuildingIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-2xl">About This Organization</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {organization.description ? (
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {organization.description}
                    </p>
                  ) : (
                    <p className="text-muted-foreground italic">
                      No description available.
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <CalendarIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase">
                          Founded
                        </p>
                        <p className="font-semibold">
                          {new Date(organization.created_at).toLocaleDateString("en-US", {
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <UsersIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase">
                          Organizers
                        </p>
                        <p className="font-semibold">{organizerCount || 0} Organizers</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SlideUp>

            {/* Upcoming Events Preview */}
            {upcomingEvents.length > 0 && (
              <SlideUp delay={0.4}>
                <Card className="border-2 hover:border-green-500/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                        <TrendingUpIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">Upcoming Events</CardTitle>
                      {upcomingEvents.length > 6 && (
                        <Badge variant="secondary" className="ml-auto">
                          Showing 6 of {upcomingEvents.length}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {upcomingEvents.slice(0, 6).map((event) => (
                        <StaggerItem key={event.id}>
                          <EventCard
                            event={{
                              ...event,
                              organization: organization,
                            }}
                          />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </CardContent>
                </Card>
              </SlideUp>
            )}

            {/* Members Preview */}
            {members && members.length > 0 && (
              <SlideUp delay={0.5}>
                <Card className="border-2 hover:border-blue-500/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <UsersIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">Team Members</CardTitle>
                      {memberCount && memberCount > 12 && (
                        <Badge variant="secondary" className="ml-auto">
                          Showing 12 of {memberCount}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {members.map((member) => (
                        <Link
                          key={member.id}
                          href={`/users/${member.profile?.id}`}
                          className="group"
                        >
                          <Card className="hover:shadow-lg transition-all duration-300 hover:border-purple-500/50">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-12 h-12">
                                  <AvatarImage src={member.profile?.avatar_url || ""} />
                                  <AvatarFallback>
                                    {getInitials(member.profile?.fullname || "U")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold truncate group-hover:text-purple-600 transition-colors">
                                    {member.profile?.fullname || "Unknown"}
                                  </p>
                                  <Badge
                                    variant={
                                      member.role === "organizer" ? "default" : "secondary"
                                    }
                                    className="mt-1 text-xs"
                                  >
                                    {member.role}
                                  </Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </SlideUp>
            )}
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            {/* Upcoming Events */}
            {upcomingEvents.length > 0 && (
              <SlideUp delay={0.2}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                        <TrendingUpIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">Upcoming Events</CardTitle>
                      <Badge variant="secondary" className="ml-auto">
                        {upcomingEvents.length}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {upcomingEvents.map((event) => (
                        <StaggerItem key={event.id}>
                          <EventCard
                            event={{
                              ...event,
                              organization: organization,
                            }}
                          />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </CardContent>
                </Card>
              </SlideUp>
            )}

            {/* Past Events */}
            {pastEvents.length > 0 && (
              <SlideUp delay={0.3}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                        <ClockIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">Past Events</CardTitle>
                      <Badge variant="secondary" className="ml-auto">
                        {pastEvents.length}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pastEvents.map((event) => (
                        <StaggerItem key={event.id}>
                          <EventCard
                            event={{
                              ...event,
                              organization: organization,
                            }}
                          />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </CardContent>
                </Card>
              </SlideUp>
            )}

            {/* No Events */}
            {(!allEvents || allEvents.length === 0) && (
              <Card>
                <CardContent className="p-12 text-center">
                  <CalendarIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-semibold mb-2">No events yet</p>
                  <p className="text-muted-foreground mb-4">
                    This organization hasn't created any events yet.
                  </p>
                  {userIsOrganizer && (
                    <Button asChild>
                      <Link href={`/organizations/${slug}/events/create`}>
                        <SparklesIcon className="w-4 h-4 mr-2" />
                        Create First Event
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members" className="space-y-6">
            {members && members.length > 0 ? (
              <SlideUp delay={0.2}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <UsersIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">All Members</CardTitle>
                      <Badge variant="secondary" className="ml-auto">
                        {memberCount || 0} Total
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {members.map((member) => (
                        <Link
                          key={member.id}
                          href={`/users/${member.profile?.id}`}
                          className="group"
                        >
                          <Card className="hover:shadow-lg transition-all duration-300 hover:border-purple-500/50 h-full">
                            <CardContent className="p-6">
                              <div className="flex flex-col items-center text-center space-y-3">
                                <Avatar className="w-20 h-20 border-4 border-muted">
                                  <AvatarImage src={member.profile?.avatar_url || ""} />
                                  <AvatarFallback className="text-lg">
                                    {getInitials(member.profile?.fullname || "U")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-bold text-lg group-hover:text-purple-600 transition-colors">
                                    {member.profile?.fullname || "Unknown"}
                                  </p>
                                  <Badge
                                    variant={
                                      member.role === "organizer" ? "default" : "secondary"
                                    }
                                    className="mt-2"
                                  >
                                    {member.role === "organizer" ? "Organizer" : "Member"}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  Joined {new Date(member.joined_at).toLocaleDateString()}
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </SlideUp>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <UsersIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-semibold mb-2">No members yet</p>
                  <p className="text-muted-foreground">
                    This organization doesn't have any members yet.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

