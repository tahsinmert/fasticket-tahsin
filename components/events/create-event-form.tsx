// RFC-005: Create Event Form Component

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { Organization } from "@/types/database";

interface CreateEventFormProps {
  organization: Organization;
}

export function CreateEventForm({ organization }: CreateEventFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [venueName, setVenueName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [totalCapacity, setTotalCapacity] = useState("");
  const [isFree, setIsFree] = useState(true);
  const [ticketPrice, setTicketPrice] = useState("");
  const [isDraft, setIsDraft] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const slug = generateSlug(title);

    // Validation
    if (new Date(endDate) <= new Date(startDate)) {
      toast.error("End date must be after start date");
      setIsLoading(false);
      return;
    }

    if (!isFree && (!ticketPrice || parseFloat(ticketPrice) <= 0)) {
      toast.error("Please enter a valid ticket price");
      setIsLoading(false);
      return;
    }

    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.data?.user) throw new Error("Not authenticated");

      const { data: event, error } = await supabase
        .from("events")
        .insert({
          organization_id: organization.id,
          title,
          slug,
          description: description || null,
          location: location || null,
          venue_name: venueName || null,
          start_date: new Date(startDate).toISOString(),
          end_date: new Date(endDate).toISOString(),
          total_capacity: parseInt(totalCapacity),
          available_capacity: parseInt(totalCapacity),
          is_free: isFree,
          ticket_price: isFree ? 0 : parseFloat(ticketPrice),
          status: isDraft ? "draft" : "published",
          created_by: user.data.user.id,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success(
        isDraft ? "Event saved as draft!" : "Event published successfully!"
      );
      router.push(`/organizations/${organization.slug}/manage?tab=events`);
      router.refresh();
    } catch (error) {
      console.error("Error creating event:", error);
      toast.error("Failed to create event");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Basic Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="title">Event Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My Amazing Event"
                required
                maxLength={200}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell people about your event..."
                rows={5}
                maxLength={2000}
              />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="font-semibold">Location</h3>
            
            <div className="space-y-2">
              <Label htmlFor="venueName">Venue Name</Label>
              <Input
                id="venueName"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                placeholder="Convention Center"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Address *</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="123 Main St, City, State"
                required
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="space-y-4">
            <h3 className="font-semibold">Date & Time</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date & Time *</Label>
                <Input
                  id="startDate"
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">End Date & Time *</Label>
                <Input
                  id="endDate"
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Tickets */}
          <div className="space-y-4">
            <h3 className="font-semibold">Tickets</h3>
            
            <div className="space-y-2">
              <Label htmlFor="capacity">Total Capacity *</Label>
              <Input
                id="capacity"
                type="number"
                value={totalCapacity}
                onChange={(e) => setTotalCapacity(e.target.value)}
                placeholder="100"
                required
                min="1"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Free Event</Label>
                <p className="text-sm text-muted-foreground">
                  This event is free to attend
                </p>
              </div>
              <Switch checked={isFree} onCheckedChange={setIsFree} />
            </div>

            {!isFree && (
              <div className="space-y-2">
                <Label htmlFor="price">Ticket Price *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={ticketPrice}
                  onChange={(e) => setTicketPrice(e.target.value)}
                  placeholder="25.00"
                  required={!isFree}
                  min="0.01"
                />
              </div>
            )}
          </div>

          {/* Status */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Save as Draft</Label>
              <p className="text-sm text-muted-foreground">
                Draft events are not visible to the public
              </p>
            </div>
            <Switch checked={isDraft} onCheckedChange={setIsDraft} />
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading
                ? "Creating..."
                : isDraft
                ? "Save as Draft"
                : "Publish Event"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

