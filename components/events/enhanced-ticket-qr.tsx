"use client";

import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DownloadIcon, Share2Icon } from "lucide-react";
import { BookingWithEvent } from "@/types/database";
import { toast } from "sonner";
import { useRef } from "react";

interface EnhancedTicketQRProps {
  booking: BookingWithEvent;
}

export function EnhancedTicketQR({ booking }: EnhancedTicketQRProps) {
  const qrRef = useRef<HTMLDivElement>(null);

  const ticketUrl = `${window.location.origin}/my-tickets?booking=${booking.booking_code}`;
  const qrValue = JSON.stringify({
    booking_code: booking.booking_code,
    event_id: booking.event.id,
    ticket_url: ticketUrl,
  });

  const downloadQR = () => {
    if (!qrRef.current) return;

    const svg = qrRef.current.querySelector("svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.download = `ticket-${booking.booking_code}.png`;
      link.href = pngFile;
      link.click();

      toast.success("QR code downloaded!");
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  const shareTicket = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Ticket for ${booking.event.title}`,
          text: `Booking Code: ${booking.booking_code}`,
          url: ticketUrl,
        });
        toast.success("Ticket shared!");
      } catch (error: any) {
        if (error.name !== "AbortError") {
          navigator.clipboard.writeText(ticketUrl);
          toast.success("Ticket link copied!");
        }
      }
    } else {
      navigator.clipboard.writeText(ticketUrl);
      toast.success("Ticket link copied!");
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white">
        <CardTitle className="text-xl">Your Ticket</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* QR Code */}
          <div ref={qrRef} className="flex justify-center">
            <div className="p-4 bg-white rounded-xl border-4 border-purple-200">
              <QRCodeSVG
                value={qrValue}
                size={256}
                level="H"
                includeMargin={true}
              />
            </div>
          </div>

          {/* Booking Code */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Booking Code</p>
            <p className="text-2xl font-bold font-mono tracking-wider">
              {booking.booking_code}
            </p>
          </div>

          {/* Event Info */}
          <div className="space-y-2 p-4 bg-muted rounded-lg">
            <p className="font-semibold text-lg">{booking.event.title}</p>
            <p className="text-sm text-muted-foreground">
              {new Date(booking.event.start_date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            {booking.event.location && (
              <p className="text-sm text-muted-foreground">
                {booking.event.location}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button onClick={downloadQR} variant="outline" className="flex-1">
              <DownloadIcon className="w-4 h-4 mr-2" />
              Download QR
            </Button>
            <Button onClick={shareTicket} variant="outline" className="flex-1">
              <Share2Icon className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

