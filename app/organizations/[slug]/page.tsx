// RFC-004: Organization Public Page

import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { isOrganizerServer } from "@/lib/auth/server-permissions";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";

interface PageProps {
  params: { slug: string };
}

export default async function OrganizationPage({ params }: PageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get organization
  const { data: organization, error } = await supabase
    .from("organizations")
    .select(`
      *,
      creator:profiles!created_by(fullname, avatar_url)
    `)
    .eq("slug", params.slug)
    .single();

  if (error || !organization) {
    notFound();
  }

  // Get upcoming events
  const { data: upcomingEvents } = await supabase
    .from("events")
    .select("*")
    .eq("organization_id", organization.id)
    .eq("status", "published")
    .gte("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(6);

  // Get member count
  const { count: memberCount } = await supabase
    .from("organization_members")
    .select("*", { count: "exact", head: true })
    .eq("organization_id", organization.id);

  // Check if user is organizer
  const userIsOrganizer = user
    ? await isOrganizerServer(user.id, organization.id)
    : false;

  return (
    <div className="container mx-auto max-w-7xl py-10">
      {/* Header */}
      <FadeIn delay={0.1}>
        <div className="flex items-start justify-between mb-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{organization.name}</h1>
            {organization.description && (
              <p className="text-lg text-muted-foreground">
                {organization.description}
              </p>
            )}
            <div className="flex items-center gap-4 mt-4">
              <Badge variant="secondary">
                {memberCount} {memberCount === 1 ? "Member" : "Members"}
              </Badge>
              <Badge variant="secondary">
                {upcomingEvents?.length || 0} Upcoming Events
              </Badge>
            </div>
          </div>
          {userIsOrganizer && (
            <Button asChild>
              <Link href={`/organizations/${params.slug}/manage`}>
                Manage Organization
              </Link>
            </Button>
          )}
        </div>
      </FadeIn>

      {/* Upcoming Events */}
      <SlideUp delay={0.2}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Events</CardTitle>
            {userIsOrganizer && (
              <Button asChild variant="outline" size="sm">
                <Link href={`/organizations/${params.slug}/events/create`}>
                  Create Event
                </Link>
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {!upcomingEvents || upcomingEvents.length === 0 ? (
              <p className="text-muted-foreground">No upcoming events</p>
            ) : (
              <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcomingEvents.map((event: any) => (
                  <StaggerItem key={event.id}>
                    <Link
                      href={`/events/${event.slug}`}
                      className="block"
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg">{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {new Date(event.start_date).toLocaleDateString()}
                          </p>
                          <Badge className="mt-2">
                            {event.is_free ? "Free" : `$${event.ticket_price}`}
                          </Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </CardContent>
        </Card>
      </SlideUp>
    </div>
  );
}

