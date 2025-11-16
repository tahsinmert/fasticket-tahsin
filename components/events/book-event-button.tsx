// RFC-006: Book Event Button Component

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { Event } from "@/types/database";

interface BookEventButtonProps {
  event: Event;
  disabled?: boolean;
  isAuthenticated: boolean;
}

export function BookEventButton({
  event,
  disabled,
  isAuthenticated,
}: BookEventButtonProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const totalPrice = event.is_free ? 0 : event.ticket_price * quantity;

  const handleBook = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to book tickets");
      router.push("/auth/login");
      return;
    }

    if (quantity > event.available_capacity) {
      toast.error("Not enough tickets available");
      return;
    }

    setIsLoading(true);

    try {
      const { data: user } = await supabase.auth.getUser();
      if (!user.data?.user) throw new Error("Not authenticated");

      const { data: booking, error } = await supabase
        .from("bookings")
        .insert({
          event_id: event.id,
          user_id: user.data.user.id,
          quantity,
          total_price: totalPrice,
          status: "confirmed",
        })
        .select()
        .single();

      if (error) throw error;

      toast.success(
        `Successfully booked ${quantity} ticket${quantity > 1 ? "s" : ""}!`
      );
      setOpen(false);
      router.refresh();
    } catch (error: any) {
      console.error("Booking error:", error);
      if (error.message?.includes("Not enough capacity")) {
        toast.error("Sorry, not enough tickets available");
      } else {
        toast.error("Failed to book tickets. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <Button className="w-full" onClick={() => router.push("/auth/login")}>
        Login to Book Tickets
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" disabled={disabled}>
          Book Tickets
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book Tickets</DialogTitle>
          <DialogDescription>
            {event.title}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="quantity">Number of Tickets</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              max={Math.min(event.available_capacity, 10)}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
            <p className="text-sm text-muted-foreground">
              {event.available_capacity} tickets available
            </p>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Price per ticket:</span>
              <span>{event.is_free ? "Free" : `$${event.ticket_price}`}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span>Quantity:</span>
              <span>{quantity}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span>{event.is_free ? "Free" : `$${totalPrice.toFixed(2)}`}</span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleBook} disabled={isLoading}>
            {isLoading ? "Booking..." : "Confirm Booking"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

