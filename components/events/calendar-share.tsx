"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CalendarIcon, Share2Icon } from "lucide-react";
import { Event } from "@/types/database";
import { toast } from "sonner";

interface CalendarShareProps {
  event: Event;
}

export function CalendarShare({ event }: CalendarShareProps) {
  const formatDateForICS = (date: string) => {
    const d = new Date(date);
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const generateICSFile = () => {
    const start = formatDateForICS(event.start_date);
    const end = formatDateForICS(event.end_date);
    const title = encodeURIComponent(event.title);
    const description = encodeURIComponent(
      event.description?.replace(/\n/g, "\\n") || ""
    );
    const location = encodeURIComponent(event.location || "");

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Fasticket//Event Calendar//EN",
      "BEGIN:VEVENT",
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.slug}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Calendar file downloaded!");
  };

  const addToGoogleCalendar = () => {
    const start = new Date(event.start_date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const end = new Date(event.end_date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const title = encodeURIComponent(event.title);
    const description = encodeURIComponent(
      event.description?.replace(/\n/g, "%0A") || ""
    );
    const location = encodeURIComponent(event.location || "");

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${description}&location=${location}`;

    window.open(googleCalendarUrl, "_blank");
    toast.success("Opening Google Calendar...");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.description || "",
          url: window.location.href,
        });
        toast.success("Shared successfully!");
      } catch (error: any) {
        if (error.name !== "AbortError") {
          // Fallback to copy link
          copyLink();
        }
      }
    } else {
      copyLink();
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  return (
    <div className="flex gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <CalendarIcon className="w-4 h-4 mr-2" />
            Add to Calendar
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={addToGoogleCalendar}>
            Google Calendar
          </DropdownMenuItem>
          <DropdownMenuItem onClick={generateICSFile}>
            Download .ics file
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button variant="outline" size="sm" onClick={handleShare}>
        <Share2Icon className="w-4 h-4 mr-2" />
        Share
      </Button>
    </div>
  );
}

