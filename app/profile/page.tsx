// RFC-003: Profile View Page - Advanced Modern Design

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { getUserOrganizationsServer } from "@/lib/auth/server-permissions";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { 
  UserIcon, 
  BuildingIcon, 
  TicketIcon, 
  MailIcon, 
  EditIcon,
  SparklesIcon,
  TrendingUpIcon,
  CalendarIcon,
  AwardIcon,
  ActivityIcon,
  ClockIcon,
  CheckCircleIcon,
  StarIcon,
  TrophyIcon,
  ZapIcon
} from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/");
  }

  const organizations = await getUserOrganizationsServer(user.id);

  // Get bookings data for stats
  const { data: allBookings } = await supabase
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

  const now = new Date();
  const upcomingBookings = allBookings?.filter(
    (b: any) => new Date(b.event.start_date) > now && b.status === "confirmed"
  ) || [];
  
  const pastBookings = allBookings?.filter(
    (b: any) => new Date(b.event.start_date) <= now && b.status === "confirmed"
  ) || [];

  const recentBookings = allBookings?.slice(0, 5) || [];

  // Calculate member since
  const memberSince = new Date(profile.created_at);
  const monthsSince = Math.floor((now.getTime() - memberSince.getTime()) / (1000 * 60 * 60 * 24 * 30));

  const getInitials = () => {
    return profile.fullname
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="h-32 w-32 border-4 border-white/30 shadow-2xl">
                    <AvatarImage src={profile.avatar_url || ""} alt={profile.fullname} />
                    <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                    <StarIcon className="w-5 h-5 text-white fill-current" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-white/20 backdrop-blur-lg border-white/30 text-white">
                      Member since {memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </Badge>
                    {pastBookings.length >= 10 && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
                        <TrophyIcon className="w-3 h-3 mr-1" />
                        Super Fan
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-5xl md:text-6xl font-black text-white mb-3">
                    {profile.fullname}
                  </h1>
                  <div className="flex items-center gap-4 text-white/90 flex-wrap">
                    <div className="flex items-center gap-2">
                      <MailIcon className="w-4 h-4" />
                      <p className="text-lg">{user.email}</p>
                    </div>
                    <div className="w-px h-4 bg-white/30"></div>
                    <div className="flex items-center gap-2">
                      <ActivityIcon className="w-4 h-4" />
                      <p className="text-lg">{monthsSince} months active</p>
                    </div>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90 shadow-2xl">
                <Link href="/profile/edit">
                  <EditIcon className="w-5 h-5 mr-2" />
                  Edit Profile
                </Link>
              </Button>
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

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20 space-y-8">
        {/* Stats Cards */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StaggerItem>
            <Card className="border-2 hover:border-purple-500/50 transition-all hover:scale-105 duration-300 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <TicketIcon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">Total</Badge>
                </div>
                <p className="text-3xl font-black mb-1">{allBookings?.length || 0}</p>
                <p className="text-sm text-muted-foreground font-medium">Tickets Booked</p>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="border-2 hover:border-green-500/50 transition-all hover:scale-105 duration-300 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <CalendarIcon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">Upcoming</Badge>
                </div>
                <p className="text-3xl font-black mb-1">{upcomingBookings.length}</p>
                <p className="text-sm text-muted-foreground font-medium">Future Events</p>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="border-2 hover:border-blue-500/50 transition-all hover:scale-105 duration-300 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                    <CheckCircleIcon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">Attended</Badge>
                </div>
                <p className="text-3xl font-black mb-1">{pastBookings.length}</p>
                <p className="text-sm text-muted-foreground font-medium">Events Attended</p>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="border-2 hover:border-orange-500/50 transition-all hover:scale-105 duration-300 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                    <BuildingIcon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">Member</Badge>
                </div>
                <p className="text-3xl font-black mb-1">{organizations.length}</p>
                <p className="text-sm text-muted-foreground font-medium">Organizations</p>
              </CardContent>
            </Card>
          </StaggerItem>
        </StaggerContainer>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Bio & Achievements */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio Card */}
            {profile.bio && (
              <SlideUp delay={0.2}>
                <Card className="border-2 hover:border-purple-500/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <UserIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">About Me</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {profile.bio}
                    </p>
                  </CardContent>
                </Card>
              </SlideUp>
            )}

            {/* Achievements Card */}
            <SlideUp delay={0.3}>
              <Card className="border-2 hover:border-yellow-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                      <AwardIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Achievements</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {pastBookings.length >= 1 && (
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                          <TicketIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">First Event</p>
                          <p className="text-xs text-muted-foreground">Attended your first event</p>
                        </div>
                      </div>
                    )}
                    {pastBookings.length >= 5 && (
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <StarIcon className="w-6 h-6 text-white fill-current" />
                        </div>
                        <div>
                          <p className="font-bold">Event Enthusiast</p>
                          <p className="text-xs text-muted-foreground">5+ events attended</p>
                        </div>
                      </div>
                    )}
                    {pastBookings.length >= 10 && (
                      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 rounded-2xl border-2 border-yellow-200 dark:border-yellow-800">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                          <TrophyIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">Super Fan</p>
                          <p className="text-xs text-muted-foreground">10+ events attended!</p>
                        </div>
                      </div>
                    )}
                    {organizations.length >= 1 && (
                      <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                          <BuildingIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">Team Player</p>
                          <p className="text-xs text-muted-foreground">Joined an organization</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </SlideUp>

            {/* Recent Activity */}
            {recentBookings.length > 0 && (
              <SlideUp delay={0.4}>
                <Card className="border-2 hover:border-blue-500/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <ClockIcon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">Recent Activity</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentBookings.map((booking: any) => (
                        <Link
                          key={booking.id}
                          href={`/events/${booking.event.slug}`}
                          className="flex items-start gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                            <CalendarIcon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold group-hover:text-purple-600 transition-colors line-clamp-1">
                              {booking.event.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(booking.event.start_date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </p>
                            <Badge variant="secondary" className="mt-1">
                              {booking.status === 'confirmed' ? 'Confirmed' : booking.status}
                            </Badge>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </SlideUp>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <SlideUp delay={0.2}>
              <Card className="border-2 hover:border-blue-500/50 transition-colors bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <ZapIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Quick Actions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <Link href="/my-tickets">
                      <TicketIcon className="w-5 h-5 mr-2" />
                      View My Tickets
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/events">
                      <CalendarIcon className="w-5 h-5 mr-2" />
                      Browse Events
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/organizations/create">
                      <SparklesIcon className="w-5 h-5 mr-2" />
                      Create Organization
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </SlideUp>
          </div>
        </div>

        {/* Organizations Card */}
        <SlideUp delay={0.5}>
            <Card className="border-2 hover:border-orange-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                      <BuildingIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">My Organizations</CardTitle>
                      <p className="text-muted-foreground text-sm">Organizations you're part of</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {organizations.length} {organizations.length === 1 ? 'Organization' : 'Organizations'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {organizations.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                      <BuildingIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground text-lg">
                      You haven't joined any organizations yet.
                    </p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {organizations.map((org: any) => (
                      <Card
                        key={org.organization.id}
                        className="border-2 hover:border-purple-500/50 transition-all hover:scale-105 duration-300"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                              {org.organization.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-lg mb-1 line-clamp-1">
                                {org.organization.name}
                              </h3>
                              <Badge variant="secondary" className="mb-3">
                                {org.role}
                              </Badge>
                              {org.role === "organizer" && (
                                <Button asChild variant="outline" size="sm" className="w-full">
                                  <Link
                                    href={`/organizations/${org.organization.slug}/manage`}
                                  >
                                    <TrendingUpIcon className="w-4 h-4 mr-1" />
                                    Manage
                                  </Link>
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </SlideUp>
      </div>
    </div>
  );
}
