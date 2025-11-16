// RFC-006: Ticket Card Component

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalendarIcon,
  MapPinIcon,
  TicketIcon,
  XCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Booking, Event } from "@/types/database";

interface TicketCardProps {
  booking: Booking & {
    event: Event & { organization: { name: string; slug: string } };
  };
}

export function TicketCard({ booking }: TicketCardProps) {
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const isPast = new Date(booking.event.start_date) < new Date();
  const isCancelled = booking.status === "cancelled";
  const canCancel = !isPast && !isCancelled;

  const handleCancel = async () => {
    setIsCancelling(true);

    try {
      const { error } = await supabase
        .from("bookings")
        .update({
          status: "cancelled",
          cancelled_at: new Date().toISOString(),
        })
        .eq("id", booking.id);

      if (error) throw error;

      toast.success("Booking cancelled successfully");
      setShowCancelDialog(false);
      router.refresh();
    } catch (error) {
      console.error("Cancel error:", error);
      toast.error("Failed to cancel booking");
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <>
      <Card className={isCancelled ? "opacity-60" : ""}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              {/* Event Info */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Link
                    href={`/events/${booking.event.slug}`}
                    className="text-xl font-semibold hover:underline"
                  >
                    {booking.event.title}
                  </Link>
                  {isCancelled && (
                    <Badge variant="destructive">Cancelled</Badge>
                  )}
                  {isPast && !isCancelled && (
                    <Badge variant="secondary">Past Event</Badge>
                  )}
                </div>
                <Link
                  href={`/organizations/${booking.event.organization.slug}`}
                  className="text-sm text-muted-foreground hover:underline"
                >
                  by {booking.event.organization.name}
                </Link>
              </div>

              {/* Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {new Date(booking.event.start_date).toLocaleString()}
                  </span>
                </div>
                {booking.event.location && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                    <span>{booking.event.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <TicketIcon className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {booking.quantity} ticket{booking.quantity > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Booking Info */}
              <div className="pt-2 border-t">
                <p className="text-sm text-muted-foreground">
                  Booking Code: <span className="font-mono font-semibold text-foreground">{booking.booking_code}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Total: {booking.total_price === 0 ? "Free" : `$${booking.total_price}`}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              {canCancel && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCancelDialog(true)}
                >
                  <XCircleIcon className="h-4 w-4 mr-2" />
                  Cancel Booking
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this booking? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Booking</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancel}
              disabled={isCancelling}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isCancelling ? "Cancelling..." : "Cancel Booking"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

