// Enhanced Ticket Card Component with QR Code and More Details

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalendarIcon,
  MapPinIcon,
  TicketIcon,
  XCircleIcon,
  DownloadIcon,
  Share2Icon,
  QrCodeIcon,
  ClockIcon,
  BuildingIcon,
  UserIcon,
  DollarSignIcon,
  EyeIcon,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import type { Booking, Event } from "@/types/database";
import { QRCodeSVG } from "qrcode.react";

interface EnhancedTicketCardProps {
  booking: Booking & {
    event: Event & { organization: { name: string; slug: string } };
  };
}

export function EnhancedTicketCard({ booking }: EnhancedTicketCardProps) {
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const isPast = new Date(booking.event.start_date) < new Date();
  const isCancelled = booking.status === "cancelled";
  const canCancel = !isPast && !isCancelled;
  const isUpcoming = new Date(booking.event.start_date) > new Date();

  const startDate = new Date(booking.event.start_date);
  const endDate = new Date(booking.event.end_date);
  const bookingDate = new Date(booking.created_at);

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

  const handleDownload = () => {
    // Create a printable ticket
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const ticketHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Ticket - ${booking.event.title}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; }
            .ticket { border: 2px dashed #000; padding: 30px; border-radius: 10px; }
            .header { text-align: center; margin-bottom: 30px; }
            .qr-code { text-align: center; margin: 20px 0; }
            .details { margin: 20px 0; }
            .detail-row { margin: 10px 0; display: flex; justify-content: space-between; }
            .booking-code { font-size: 24px; font-weight: bold; text-align: center; margin: 20px 0; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <div class="ticket">
            <div class="header">
              <h1>${booking.event.title}</h1>
              <p>${booking.event.organization.name}</p>
            </div>
            <div class="booking-code">${booking.booking_code}</div>
            <div class="qr-code">
              <div id="qrcode"></div>
            </div>
            <div class="details">
              <div class="detail-row"><strong>Date:</strong> ${startDate.toLocaleString()}</div>
              <div class="detail-row"><strong>Location:</strong> ${booking.event.location || "TBA"}</div>
              <div class="detail-row"><strong>Quantity:</strong> ${booking.quantity}</div>
              <div class="detail-row"><strong>Total Price:</strong> ${booking.total_price === 0 ? "Free" : `$${booking.total_price}`}</div>
            </div>
          </div>
          <script src="https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js"></script>
          <script>
            QRCode.toCanvas(document.getElementById('qrcode'), '${booking.booking_code}', { width: 200 });
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(ticketHTML);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const handleShare = async () => {
    const shareData = {
      title: `My ticket for ${booking.event.title}`,
      text: `I'm going to ${booking.event.title} on ${startDate.toLocaleDateString()}!`,
      url: `${window.location.origin}/events/${booking.event.slug}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Ticket shared!");
      } else {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Link copied to clipboard!");
      }
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const qrCodeValue = `${booking.booking_code}|${booking.id}|${booking.event.id}`;

  return (
    <>
      <Card
        className={`group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] ${
          isCancelled ? "opacity-60" : ""
        } ${isUpcoming ? "border-2 border-purple-200 dark:border-purple-800" : ""}`}
      >
        {/* Status Badge */}
        {isUpcoming && !isCancelled && (
          <div className="absolute top-4 right-4 z-10">
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
              Upcoming
            </Badge>
          </div>
        )}

        {isCancelled && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="destructive">Cancelled</Badge>
          </div>
        )}

        {isPast && !isCancelled && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="secondary">Past Event</Badge>
          </div>
        )}

        <CardContent className="p-6">
          {/* Event Image */}
          {booking.event.cover_image_url && (
            <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
              <Image
                src={booking.event.cover_image_url}
                alt={booking.event.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-bold text-white mb-1 line-clamp-2">
                  {booking.event.title}
                </h3>
                <Link
                  href={`/organizations/${booking.event.organization.slug}`}
                  className="text-sm text-white/90 hover:text-white transition-colors"
                >
                  by {booking.event.organization.name}
                </Link>
              </div>
            </div>
          )}

          {!booking.event.cover_image_url && (
            <div className="mb-4">
              <Link
                href={`/events/${booking.event.slug}`}
                className="text-xl font-bold hover:underline block mb-1"
              >
                {booking.event.title}
              </Link>
              <Link
                href={`/organizations/${booking.event.organization.slug}`}
                className="text-sm text-muted-foreground hover:underline"
              >
                by {booking.event.organization.name}
              </Link>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-start gap-2">
              <CalendarIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Date & Time</p>
                <p className="text-sm font-medium truncate">
                  {startDate.toLocaleDateString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  {startDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            {booking.event.location && (
              <div className="flex items-start gap-2">
                <MapPinIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm font-medium truncate">
                    {booking.event.location}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2">
              <TicketIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Tickets</p>
                <p className="text-sm font-medium">
                  {booking.quantity} ticket{booking.quantity > 1 ? "s" : ""}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <DollarSignIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Total Price</p>
                <p className="text-sm font-medium">
                  {booking.total_price === 0 ? "Free" : `$${booking.total_price}`}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Code */}
          <div className="bg-muted/50 rounded-lg p-3 mb-4">
            <p className="text-xs text-muted-foreground mb-1">Booking Code</p>
            <p className="font-mono font-bold text-lg">{booking.booking_code}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Booked on {bookingDate.toLocaleDateString()}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <Dialog open={showTicketModal} onOpenChange={setShowTicketModal}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex-1">
                  <EyeIcon className="h-4 w-4 mr-2" />
                  View Ticket
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>{booking.event.title}</DialogTitle>
                  <DialogDescription>
                    Your ticket details and QR code
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Booking Code</p>
                    <p className="font-mono font-bold text-2xl">{booking.booking_code}</p>
                  </div>
                  <div className="flex justify-center p-4 bg-white rounded-lg">
                    <QRCodeSVG value={qrCodeValue} size={200} />
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Event:</span>
                      <span className="font-medium">{booking.event.title}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{startDate.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="font-medium">{booking.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total:</span>
                      <span className="font-medium">
                        {booking.total_price === 0 ? "Free" : `$${booking.total_price}`}
                      </span>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              className="flex-1"
            >
              <DownloadIcon className="h-4 w-4 mr-2" />
              Download
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="flex-1"
            >
              <Share2Icon className="h-4 w-4 mr-2" />
              Share
            </Button>

            {canCancel && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowCancelDialog(true)}
                className="w-full"
              >
                <XCircleIcon className="h-4 w-4 mr-2" />
                Cancel Booking
              </Button>
            )}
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


