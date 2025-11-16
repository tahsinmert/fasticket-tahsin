// RFC-005: Organization Events Tab Component

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createClient } from "@/lib/supabase/client";
import type { Event, Organization } from "@/types/database";

interface OrganizationEventsTabProps {
  organization: Organization;
  events: Event[];
}

export function OrganizationEventsTab({
  organization,
  events: initialEvents,
}: OrganizationEventsTabProps) {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  const loadBookings = async (eventId: string) => {
    setIsLoading(true);
    const { data } = await supabase
      .from("bookings")
      .select(`
        *,
        profile:profiles(fullname, avatar_url)
      `)
      .eq("event_id", eventId)
      .order("created_at", { ascending: false });

    setBookings(data || []);
    setIsLoading(false);
  };

  useEffect(() => {
    if (selectedEvent) {
      loadBookings(selectedEvent);
    }
  }, [selectedEvent]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Events ({initialEvents.length})</h3>
        <Button asChild size="sm">
          <Link href={`/organizations/${organization.slug}/events/create`}>
            Create Event
          </Link>
        </Button>
      </div>

      {initialEvents.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">No events yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {initialEvents.map((event) => {
            const isPast = new Date(event.end_date) < new Date();
            const isUpcoming = new Date(event.start_date) > new Date();

            return (
              <Card key={event.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-lg">{event.title}</h4>
                        <Badge
                          variant={
                            event.status === "published"
                              ? "default"
                              : event.status === "draft"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {event.status}
                        </Badge>
                        {isPast && <Badge variant="secondary">Past</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(event.start_date).toLocaleDateString()}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span>
                          {event.available_capacity}/{event.total_capacity}{" "}
                          available
                        </span>
                        <span>
                          {event.is_free ? "Free" : `$${event.ticket_price}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedEvent(event.id)}
                      >
                        View Bookings
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/events/${event.slug}`}>View Event</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Bookings Dialog */}
      <Dialog
        open={!!selectedEvent}
        onOpenChange={() => setSelectedEvent(null)}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Event Bookings</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {isLoading ? (
              <p>Loading...</p>
            ) : bookings.length === 0 ? (
              <p className="text-muted-foreground text-center py-10">
                No bookings yet
              </p>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">
                            {booking.profile?.fullname || "Unknown"}
                          </p>
                          <p className="text-sm mt-1">
                            Quantity: {booking.quantity}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Code: {booking.booking_code}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={
                              booking.status === "confirmed"
                                ? "default"
                                : "destructive"
                            }
                          >
                            {booking.status}
                          </Badge>
                          <p className="text-sm mt-1">
                            ${booking.total_price}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

