// RFC-005: Event List View Component - Modern Ultra Design

"use client";

import { Badge } from "@/components/ui/badge";
import { CalendarIcon, MapPinIcon, UsersIcon, ClockIcon } from "lucide-react";
import Link from "next/link";
import type { Event, Organization } from "@/types/database";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface EventListViewProps {
  event: Event & { organization: Organization };
  index?: number;
}

export function EventListView({ event, index = 0 }: EventListViewProps) {
  const availabilityPercentage = (event.available_capacity / event.total_capacity) * 100;
  const startDate = new Date(event.start_date);
  const endDate = new Date(event.end_date);
  
  const getAvailabilityBadge = () => {
    if (availabilityPercentage === 0) {
      return <Badge variant="destructive" className="font-semibold">Sold Out</Badge>;
    } else if (availabilityPercentage < 20) {
      return <Badge className="bg-orange-500 text-white border-0 font-semibold">Few Left</Badge>;
    } else {
      return <Badge variant="secondary" className="font-semibold">Available</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/events/${event.slug}`} className="block group">
        <Card className="overflow-hidden border-2 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="relative md:w-64 lg:w-80 h-48 md:h-auto overflow-hidden flex-shrink-0">
              {event.cover_image_url ? (
                <motion.img
                  src={event.cover_image_url}
                  alt={event.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500" />
              )}
              {/* Price Badge */}
              <div className="absolute top-4 right-4">
                {event.is_free ? (
                  <Badge className="bg-green-500 text-white border-0 font-bold shadow-lg">
                    FREE
                  </Badge>
                ) : (
                  <Badge className="bg-white/95 backdrop-blur-md text-gray-900 border-0 font-bold shadow-lg">
                    ${event.ticket_price}
                  </Badge>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 flex flex-col">
              <div className="flex-1 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                        {event.organization.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{event.organization.name}</span>
                    </div>
                  </div>
                  {getAvailabilityBadge()}
                </div>

                {/* Description */}
                {event.description && (
                  <p className="text-muted-foreground line-clamp-2">
                    {event.description}
                  </p>
                )}

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Date & Time */}
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex-shrink-0">
                      <CalendarIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground font-medium block">Date & Time</span>
                      <p className="text-sm font-semibold">{formatDate(startDate)}</p>
                      <p className="text-xs text-muted-foreground">{formatTime(startDate)} - {formatTime(endDate)}</p>
                    </div>
                  </div>

                  {/* Location */}
                  {event.location && (
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex-shrink-0">
                        <MapPinIcon className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs text-muted-foreground font-medium block">Location</span>
                        <p className="text-sm font-semibold line-clamp-1">{event.location}</p>
                        {event.venue_name && (
                          <p className="text-xs text-muted-foreground">{event.venue_name}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Capacity */}
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex-shrink-0">
                      <UsersIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs text-muted-foreground font-medium block">Capacity</span>
                      <p className="text-sm font-semibold">
                        {event.available_capacity}/{event.total_capacity} available
                      </p>
                      <div className="w-full mt-1">
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                            style={{ width: `${100 - availabilityPercentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ClockIcon className="w-4 h-4" />
                  <span>Duration: {Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60))} hours</span>
                </div>
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 group-hover:underline">
                  View Details →
                </span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}


