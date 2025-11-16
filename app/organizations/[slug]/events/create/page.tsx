// RFC-005: Create Event Page

import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { requireOrganizer } from "@/lib/auth/server-permissions";
import { CreateEventForm } from "@/components/events/create-event-form";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CreateEventPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: organization } = await supabase
    .from("organizations")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!organization) {
    notFound();
  }

  try {
    await requireOrganizer(organization.id);
  } catch {
    redirect("/unauthorized");
  }

  return (
    <div className="container mx-auto max-w-2xl py-10">
      <h1 className="text-3xl font-bold mb-2">Create Event</h1>
      <p className="text-muted-foreground mb-6">
        Create a new event for {organization.name}
      </p>
      <CreateEventForm organization={organization} />
    </div>
  );
}

