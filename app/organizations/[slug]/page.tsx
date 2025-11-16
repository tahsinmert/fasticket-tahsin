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
  params: Promise<{ slug: string }>;
}

export default async function OrganizationPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  console.log("Fetching organization with slug:", slug);

  // Get organization using maybeSingle to avoid errors when not found
  const { data: organization, error } = await supabase
    .from("organizations")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    // Try to extract error information
    const errorInfo = {
      message: (error as any)?.message,
      details: (error as any)?.details,
      hint: (error as any)?.hint,
      code: (error as any)?.code,
    };
    
    console.error("Error fetching organization:", errorInfo);
    console.error("Error type:", typeof error);
    console.error("Error keys:", Object.keys(error || {}));
    
    // Try to stringify with a replacer function
    try {
      const errorStr = JSON.stringify(error, (key, value) => {
        if (value instanceof Error) {
          return {
            name: value.name,
            message: value.message,
            stack: value.stack,
          };
        }
        return value;
      }, 2);
      console.error("Error as JSON:", errorStr);
    } catch (e) {
      console.error("Could not stringify error:", e);
    }
    
    notFound();
  }

  if (!organization) {
    console.error("Organization not found for slug:", slug);
    console.log("Attempting to list all organizations to debug...");
    
    // Debug: Try to list all organizations to see if any exist
    const { data: allOrgs, error: listError } = await supabase
      .from("organizations")
      .select("id, name, slug")
      .limit(10);
    
    if (listError) {
      console.error("Error listing organizations:", listError);
    } else {
      console.log("Available organizations:", allOrgs);
      console.log("Looking for slug:", slug);
    }
    
    notFound();
  }

  console.log("Organization found:", organization.id, organization.name);

  // Now get creator info separately if needed
  const { data: creator } = await supabase
    .from("profiles")
    .select("fullname, avatar_url")
    .eq("id", organization.created_by)
    .single();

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
            {creator && (
              <p className="text-sm text-muted-foreground mt-2">
                Created by {creator.fullname}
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
              <Link href={`/organizations/${slug}/manage`}>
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
                <Link href={`/organizations/${slug}/events/create`}>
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

