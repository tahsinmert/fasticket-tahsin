// RFC-005: Event Card Component - Modern Ultra Design

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, MapPinIcon, UsersIcon, TrendingUpIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import type { Event, Organization } from "@/types/database";
import { motion } from "framer-motion";
import { HoverScale } from "@/components/animations/hover-scale";

interface EventCardProps {
  event: Event & { organization: Organization };
}

export function EventCard({ event }: EventCardProps) {
  const availabilityPercentage =
    (event.available_capacity / event.total_capacity) * 100;

  const getAvailabilityBadge = () => {
    if (availabilityPercentage === 0) {
      return <Badge variant="destructive" className="font-semibold">🔥 Sold Out</Badge>;
    } else if (availabilityPercentage < 20) {
      return <Badge className="bg-orange-500 text-white border-0 font-semibold">⚡ Few Left</Badge>;
    } else {
      return <Badge variant="secondary" className="font-semibold">✓ Available</Badge>;
    }
  };

  return (
    <Link href={`/events/${event.slug}`} className="group block h-full">
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="h-full"
      >
        <Card className="h-full overflow-hidden border-2 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 bg-gradient-to-br from-card via-card to-muted/30">
          {/* Image Container with Overlay */}
          <div className="relative aspect-video w-full overflow-hidden">
            {event.cover_image_url ? (
              <>
                <motion.img
                  src={event.cover_image_url}
                  alt={event.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
              </div>
            )}
            
            {/* Price Badge - Floating */}
            <div className="absolute top-4 right-4">
              {event.is_free ? (
                <Badge className="bg-green-500 text-white border-0 font-bold text-sm px-4 py-1.5 shadow-lg backdrop-blur-sm">
                  FREE
                </Badge>
              ) : (
                <Badge className="bg-white/95 backdrop-blur-md text-gray-900 border-0 font-bold text-sm px-4 py-1.5 shadow-lg">
                  ${event.ticket_price}
                </Badge>
              )}
            </div>

            {/* Availability Badge - Floating Bottom */}
            <div className="absolute bottom-4 left-4">
              {getAvailabilityBadge()}
            </div>
          </div>

          {/* Content */}
          <CardHeader className="space-y-3">
            <CardTitle className="text-xl font-bold line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {event.title}
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                {event.organization.name.charAt(0).toUpperCase()}
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                {event.organization.name}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            {/* Date */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <CalendarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs text-muted-foreground font-medium">Date</span>
                <p className="text-sm font-semibold">
                  {new Date(event.start_date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* Location */}
            {event.location && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30">
                  <MapPinIcon className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-muted-foreground font-medium">Location</span>
                  <p className="text-sm font-semibold line-clamp-1">{event.location}</p>
                </div>
              </div>
            )}

            {/* Capacity */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                <UsersIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs text-muted-foreground font-medium">Capacity</span>
                <p className="text-sm font-semibold">
                  {event.available_capacity}/{event.total_capacity} spots
                </p>
              </div>
              {/* Progress Bar */}
              <div className="w-16">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                    style={{ width: `${100 - availabilityPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>

          {/* Hover Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 via-transparent to-transparent"></div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}

