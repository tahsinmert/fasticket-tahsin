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
  ZapIcon,
  DollarSignIcon,
  BarChart3Icon,
  TargetIcon,
  HeartIcon,
  MapPinIcon,
  UsersIcon,
  TrendingDownIcon,
  RefreshCwIcon,
  PercentIcon,
  FlameIcon,
  BellIcon,
  Share2Icon,
  SettingsIcon,
  DownloadIcon,
  EyeIcon,
  XCircleIcon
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
  
  // Debug: Log organizations to help troubleshoot
  console.log("Profile page - User ID:", user.id);
  console.log("Profile page - Organizations found:", organizations?.length || 0);
  if (organizations && organizations.length > 0) {
    console.log("Profile page - Organizations:", organizations.map((org: any) => ({
      id: org.organization?.id,
      name: org.organization?.name,
      slug: org.organization?.slug,
      role: org.role
    })));
  } else {
    console.log("Profile page - No organizations found. This might be an RLS policy issue.");
  }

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

  const recentBookings = allBookings?.slice(0, 10) || [];
  const cancelledBookings = allBookings?.filter((b: any) => b.status === "cancelled") || [];

  // Calculate member since
  const memberSince = new Date(profile.created_at);
  const monthsSince = Math.floor((now.getTime() - memberSince.getTime()) / (1000 * 60 * 60 * 24 * 30));
  const daysSince = Math.floor((now.getTime() - memberSince.getTime()) / (1000 * 60 * 60 * 24));

  // Calculate advanced statistics
  const totalSpending = allBookings?.reduce((sum: number, b: any) => sum + (b.total_price || 0), 0) || 0;
  const averagePricePerEvent = allBookings && allBookings.length > 0 
    ? totalSpending / allBookings.length 
    : 0;
  const totalTickets = allBookings?.reduce((sum: number, b: any) => sum + (b.quantity || 0), 0) || 0;
  const averageTicketsPerBooking = allBookings && allBookings.length > 0
    ? totalTickets / allBookings.length
    : 0;

  // Calculate monthly activity (last 12 months)
  const monthlyActivity: { [key: string]: number } = {};
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 11; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    monthlyActivity[key] = 0;
  }
  
  allBookings?.forEach((booking: any) => {
    const bookingDate = new Date(booking.created_at);
    const key = `${monthNames[bookingDate.getMonth()]} ${bookingDate.getFullYear()}`;
    if (monthlyActivity.hasOwnProperty(key)) {
      monthlyActivity[key]++;
    }
  });

  // Find favorite organizations (most bookings from)
  const orgBookingCount: { [key: string]: { name: string; slug: string; count: number } } = {};
  allBookings?.forEach((booking: any) => {
    if (booking.event?.organization) {
      const orgId = booking.event.organization.name;
      if (!orgBookingCount[orgId]) {
        orgBookingCount[orgId] = {
          name: booking.event.organization.name,
          slug: booking.event.organization.slug,
          count: 0
        };
      }
      orgBookingCount[orgId].count += booking.quantity;
    }
  });
  const favoriteOrganizations = Object.values(orgBookingCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  // Calculate profile completion
  let profileCompletion = 0;
  if (profile.fullname) profileCompletion += 25;
  if (profile.bio) profileCompletion += 25;
  if (profile.avatar_url) profileCompletion += 25;
  if (user.email) profileCompletion += 25;

  // Get upcoming event dates for timeline
  const upcomingEventDates = upcomingBookings
    .map((b: any) => new Date(b.event.start_date))
    .sort((a, b) => a.getTime() - b.getTime())
    .slice(0, 5);

  // Calculate activity streak (consecutive months with bookings)
  let currentStreak = 0;
  let maxStreak = 0;
  let tempStreak = 0;
  const sortedBookings = [...(allBookings || [])].sort((a: any, b: any) => 
    new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  const monthsWithBookings = new Set<string>();
  sortedBookings.forEach((booking: any) => {
    const date = new Date(booking.created_at);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    monthsWithBookings.add(monthKey);
  });

  // Calculate streaks
  const monthsArray = Array.from(monthsWithBookings).sort();
  for (let i = 1; i < monthsArray.length; i++) {
    const prevMonth = parseInt(monthsArray[i-1].split('-')[1]);
    const currMonth = parseInt(monthsArray[i].split('-')[1]);
    const prevYear = parseInt(monthsArray[i-1].split('-')[0]);
    const currYear = parseInt(monthsArray[i].split('-')[0]);
    
    const expectedMonth = (prevMonth + 1) % 12;
    const expectedYear = prevMonth === 11 ? prevYear + 1 : prevYear;
    
    if (currMonth === expectedMonth && currYear === expectedYear) {
      tempStreak++;
      maxStreak = Math.max(maxStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }
  currentStreak = tempStreak || monthsArray.length;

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
      {/* Hero Section with Massive Gradient */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="h-28 w-28 md:h-32 md:w-32 border-4 border-white/30 shadow-2xl">
                    <AvatarImage src={profile.avatar_url || ""} alt={profile.fullname} />
                    <AvatarFallback className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                  {pastBookings.length >= 10 && (
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <TrophyIcon className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-3 py-1 rounded-full border border-white/30">
                      <UserIcon className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-medium">
                        Member since {memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    {pastBookings.length >= 10 && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
                        <TrophyIcon className="w-3 h-3 mr-1" />
                        Super Fan
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black text-white mb-3">
                    {profile.fullname}
                  </h1>
                  <div className="flex items-center gap-4 text-white/90 flex-wrap">
                    <div className="flex items-center gap-2">
                      <MailIcon className="w-4 h-4" />
                      <p className="text-sm md:text-base">{user.email}</p>
                    </div>
                    <div className="w-px h-4 bg-white/30"></div>
                    <div className="flex items-center gap-2">
                      <ActivityIcon className="w-4 h-4" />
                      <p className="text-sm md:text-base">{monthsSince} months active</p>
                    </div>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90 shadow-xl">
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
        {/* Enhanced Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border hover:border-purple-500/50 transition-colors hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <TicketIcon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary">Total</Badge>
              </div>
              <p className="text-3xl font-bold mb-1">{allBookings?.length || 0}</p>
              <p className="text-sm text-muted-foreground font-medium mb-2">Bookings</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <TicketIcon className="w-3 h-3" />
                <span>{totalTickets} tickets total</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border hover:border-green-500/50 transition-colors hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <CalendarIcon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary">Upcoming</Badge>
              </div>
              <p className="text-3xl font-bold mb-1">{upcomingBookings.length}</p>
              <p className="text-sm text-muted-foreground font-medium mb-2">Future Events</p>
              {upcomingEventDates.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  Next: {upcomingEventDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border hover:border-blue-500/50 transition-colors hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary">Attended</Badge>
              </div>
              <p className="text-3xl font-bold mb-1">{pastBookings.length}</p>
              <p className="text-sm text-muted-foreground font-medium mb-2">Events Attended</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <PercentIcon className="w-3 h-3" />
                <span>
                  {allBookings && allBookings.length > 0 
                    ? Math.round((pastBookings.length / allBookings.length) * 100) 
                    : 0}% completion rate
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="border hover:border-orange-500/50 transition-colors hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                  <DollarSignIcon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary">Spent</Badge>
              </div>
              <p className="text-3xl font-bold mb-1">${totalSpending.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground font-medium mb-2">Total Spending</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <BarChart3Icon className="w-3 h-3" />
                <span>${averagePricePerEvent.toFixed(2)} avg/event</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Stats Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="border hover:border-purple-500/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <BuildingIcon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{organizations.length}</p>
              <p className="text-xs text-muted-foreground">Organizations</p>
            </CardContent>
          </Card>

          <Card className="border hover:border-red-500/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <XCircleIcon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{cancelledBookings.length}</p>
              <p className="text-xs text-muted-foreground">Cancelled</p>
            </CardContent>
          </Card>

          <Card className="border hover:border-yellow-500/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <FlameIcon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{currentStreak}</p>
              <p className="text-xs text-muted-foreground">Month Streak</p>
            </CardContent>
          </Card>

          <Card className="border hover:border-cyan-500/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <TargetIcon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{maxStreak}</p>
              <p className="text-xs text-muted-foreground">Best Streak</p>
            </CardContent>
          </Card>

          <Card className="border hover:border-pink-500/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <BarChart3Icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{averageTicketsPerBooking.toFixed(1)}</p>
              <p className="text-xs text-muted-foreground">Avg Tickets</p>
            </CardContent>
          </Card>
        </div>

        {/* Profile Completion & Quick Stats */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="border hover:border-purple-500/50 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <TargetIcon className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl">Profile Completion</CardTitle>
                </div>
                <Badge variant="secondary">{profileCompletion}%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {profile.fullname ? (
                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                    ) : (
                      <ClockIcon className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className={profile.fullname ? "" : "text-muted-foreground"}>Full Name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {profile.bio ? (
                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                    ) : (
                      <ClockIcon className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className={profile.bio ? "" : "text-muted-foreground"}>Bio</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {profile.avatar_url ? (
                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                    ) : (
                      <ClockIcon className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className={profile.avatar_url ? "" : "text-muted-foreground"}>Avatar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {user.email ? (
                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                    ) : (
                      <ClockIcon className="w-4 h-4 text-muted-foreground" />
                    )}
                    <span className={user.email ? "" : "text-muted-foreground"}>Email</span>
                  </div>
                </div>
                {profileCompletion < 100 && (
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href="/profile/edit">
                      <EditIcon className="w-4 h-4 mr-2" />
                      Complete Profile
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Favorite Organizations */}
          {favoriteOrganizations.length > 0 && (
            <Card className="border hover:border-orange-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                    <HeartIcon className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl">Favorite Organizations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {favoriteOrganizations.map((org, idx) => (
                    <Link
                      key={idx}
                      href={`/organizations/${org.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                          {org.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold group-hover:text-purple-600 transition-colors">{org.name}</p>
                          <p className="text-xs text-muted-foreground">{org.count} tickets</p>
                        </div>
                      </div>
                      <TrendingUpIcon className="w-4 h-4 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Activity Streak */}
          <Card className="border hover:border-yellow-500/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                  <FlameIcon className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">Activity Streak</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-4xl font-black bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                    {currentStreak}
                  </p>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <div>
                    <p className="text-lg font-bold">{maxStreak}</p>
                    <p className="text-xs text-muted-foreground">Best Streak</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold">{monthsSince}</p>
                    <p className="text-xs text-muted-foreground">Months Active</p>
                  </div>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                    style={{ width: `${Math.min((currentStreak / Math.max(maxStreak, 1)) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Activity Chart */}
        <Card className="border hover:border-blue-500/50 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <BarChart3Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Monthly Activity</CardTitle>
                  <p className="text-sm text-muted-foreground">Last 12 months</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-1 h-48">
                {Object.entries(monthlyActivity).map(([month, count]) => {
                  const maxCount = Math.max(...Object.values(monthlyActivity), 1);
                  const height = (count / maxCount) * 100;
                  return (
                    <div key={month} className="flex-1 flex flex-col items-center gap-2 min-w-0">
                      <div className="relative w-full flex items-end justify-center" style={{ height: '160px' }}>
                        <div 
                          className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                          style={{ height: `${Math.max(height, 5)}%` }}
                          title={`${month}: ${count} booking${count !== 1 ? 's' : ''}`}
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground text-center whitespace-nowrap -rotate-45 origin-center" style={{ height: '40px', lineHeight: '40px' }}>
                        {month.split(' ')[0]}
                      </p>
                      <p className="text-xs font-bold mt-1">{count}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio Card */}
            {profile.bio && (
              <Card className="border hover:border-purple-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <UserIcon className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-2xl">About Me</CardTitle>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href="/profile/edit">
                        <EditIcon className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {profile.bio}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Achievements Card - Enhanced */}
            <Card className="border hover:border-yellow-500/50 transition-colors">
                <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                      <AwardIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                    <CardTitle className="text-2xl">Achievements</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {pastBookings.length >= 10 ? 4 : pastBookings.length >= 5 ? 3 : pastBookings.length >= 1 ? 2 : organizations.length >= 1 ? 1 : 0} unlocked
                      </p>
                    </div>
                  </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {pastBookings.length >= 1 && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-2xl border border-blue-200 dark:border-blue-800">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                          <TicketIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">First Event</p>
                          <p className="text-xs text-muted-foreground">Attended your first event</p>
                        {pastBookings.length >= 1 && (
                          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                            {new Date(pastBookings[0]?.event?.start_date || '').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </p>
                        )}
                        </div>
                      </div>
                    )}
                    {pastBookings.length >= 5 && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-2xl border border-purple-200 dark:border-purple-800">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <StarIcon className="w-6 h-6 text-white fill-current" />
                        </div>
                        <div>
                          <p className="font-bold">Event Enthusiast</p>
                          <p className="text-xs text-muted-foreground">5+ events attended</p>
                        <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
                          {pastBookings.length} events completed
                        </p>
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
                        <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
                          {pastBookings.length} events completed
                        </p>
                        </div>
                      </div>
                    )}
                    {organizations.length >= 1 && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-2xl border border-green-200 dark:border-green-800">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                          <BuildingIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold">Team Player</p>
                          <p className="text-xs text-muted-foreground">Joined an organization</p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                          {organizations.length} {organizations.length === 1 ? 'organization' : 'organizations'}
                        </p>
                      </div>
                    </div>
                  )}
                  {totalSpending >= 100 && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 rounded-2xl border border-amber-200 dark:border-amber-800">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
                        <DollarSignIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold">Big Spender</p>
                        <p className="text-xs text-muted-foreground">Spent $100+ on events</p>
                        <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                          ${totalSpending.toFixed(2)} total
                        </p>
                      </div>
                    </div>
                  )}
                  {currentStreak >= 3 && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-2xl border border-red-200 dark:border-red-800">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                        <FlameIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold">On Fire</p>
                        <p className="text-xs text-muted-foreground">3+ month activity streak</p>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                          {currentStreak} months in a row
                        </p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

            {/* Enhanced Recent Activity */}
            {recentBookings.length > 0 && (
              <Card className="border hover:border-blue-500/50 transition-colors">
                  <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <ClockIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                      <CardTitle className="text-2xl">Recent Activity</CardTitle>
                        <p className="text-sm text-muted-foreground">Your latest bookings</p>
                      </div>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href="/my-tickets">
                        View All
                        <EyeIcon className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                  <div className="space-y-3">
                    {recentBookings.slice(0, 10).map((booking: any) => {
                      const isPast = new Date(booking.event.start_date) <= now;
                      return (
                        <Link
                          key={booking.id}
                          href={`/events/${booking.event.slug}`}
                          className="flex items-start gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors group border border-transparent hover:border-purple-200 dark:hover:border-purple-800"
                        >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isPast 
                              ? 'bg-gradient-to-br from-gray-400 to-gray-500' 
                              : 'bg-gradient-to-br from-purple-500 to-pink-500'
                          }`}>
                            <CalendarIcon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                            <p className="font-bold group-hover:text-purple-600 transition-colors line-clamp-1">
                              {booking.event.title}
                            </p>
                                <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <p className="text-sm text-muted-foreground">
                              {new Date(booking.event.start_date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                      year: 'numeric',
                                      hour: 'numeric',
                                      minute: '2-digit'
                              })}
                            </p>
                                  {booking.event.location && (
                                    <>
                                      <span className="text-muted-foreground">•</span>
                                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <MapPinIcon className="w-3 h-3" />
                                        <span className="line-clamp-1">{booking.event.location}</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <Badge variant={booking.status === 'confirmed' ? 'default' : 'destructive'}>
                              {booking.status === 'confirmed' ? 'Confirmed' : booking.status}
                            </Badge>
                                <p className="text-xs text-muted-foreground">
                                  {booking.quantity} {booking.quantity === 1 ? 'ticket' : 'tickets'}
                                </p>
                                {booking.total_price > 0 && (
                                  <p className="text-xs font-semibold">
                                    ${booking.total_price.toFixed(2)}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <Link
                                href={`/organizations/${booking.event.organization.slug}`}
                                className="text-xs text-muted-foreground hover:text-purple-600 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                by {booking.event.organization.name}
                              </Link>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                    </div>
                  </CardContent>
                </Card>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <Card className="border hover:border-blue-500/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <ZapIcon className="w-5 h-5 text-white" />
                    </div>
                  <CardTitle className="text-xl">Quick Actions</CardTitle>
                  </div>
                </CardHeader>
              <CardContent className="space-y-2">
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
                <Button asChild variant="outline" size="lg" className="w-full">
                  <Link href="/profile/edit">
                    <EditIcon className="w-5 h-5 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Spending Summary */}
            <Card className="border hover:border-green-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <DollarSignIcon className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl">Spending Summary</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-3xl font-black text-green-600 dark:text-green-400">
                    ${totalSpending.toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                </div>
                <div className="space-y-2 pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Average per booking</span>
                    <span className="font-semibold">${averagePricePerEvent.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total tickets</span>
                    <span className="font-semibold">{totalTickets}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Avg per event</span>
                    <span className="font-semibold">{averageTicketsPerBooking.toFixed(1)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Stats */}
            <Card className="border hover:border-purple-500/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <ActivityIcon className="w-5 h-5 text-white" />
                  </div>
                  <CardTitle className="text-xl">Account Stats</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Member since</span>
                  <span className="text-sm font-semibold">
                    {memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Days active</span>
                  <span className="text-sm font-semibold">{daysSince}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Months active</span>
                  <span className="text-sm font-semibold">{monthsSince}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Completion rate</span>
                  <span className="text-sm font-semibold">
                    {allBookings && allBookings.length > 0 
                      ? Math.round((pastBookings.length / allBookings.length) * 100) 
                      : 0}%
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Cancellation rate</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {allBookings && allBookings.length > 0
                        ? Math.round((cancelledBookings.length / allBookings.length) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>
                </CardContent>
              </Card>
          </div>
        </div>

        {/* Organizations Card */}
        <Card className="border hover:border-orange-500/50 transition-colors">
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
                        className="border hover:border-purple-500/50 transition-colors"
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
      </div>
    </div>
  );
}
