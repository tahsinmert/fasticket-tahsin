// Magazine-style Event Card Component

"use client";

import { Badge } from "@/components/ui/badge";
import { CalendarIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import type { Event, Organization } from "@/types/database";
import { motion } from "framer-motion";
import { HoverScale } from "@/components/animations/hover-scale";

interface MagazineEventCardProps {
  event: Event & { organization: Organization };
  featured?: boolean;
}

export function MagazineEventCard({ event, featured = false }: MagazineEventCardProps) {
  const eventDate = new Date(event.start_date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleDateString('en-US', { month: 'short' });
  const year = eventDate.getFullYear();
  const time = eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  if (featured) {
    return (
      <HoverScale scale={1.02}>
        <Link href={`/events/${event.slug}`} className="group block">
          <motion.article 
            className="relative h-[600px] overflow-hidden rounded-lg bg-muted/50"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {event.cover_image_url ? (
              <div className="absolute inset-0">
                <motion.img
                  src={event.cover_image_url}
                  alt={event.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
            )}
            
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <motion.div 
                className="max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div 
                  className="mb-4 flex items-center gap-3 text-sm text-white/90"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <span className="font-medium">{event.organization.name}</span>
                  <span className="text-white/50">•</span>
                  <span>{month} {day}, {year}</span>
                </motion.div>
                
                <motion.h2 
                  className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {event.title}
                </motion.h2>
                
                {event.location && (
                  <motion.div 
                    className="mb-6 flex items-center gap-2 text-white/80"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <MapPinIcon className="h-4 w-4" />
                    <span className="text-sm">{event.location}</span>
                  </motion.div>
                )}
                
                <motion.div 
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  {event.is_free ? (
                    <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                      Free Event
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                      ${event.ticket_price}
                    </Badge>
                  )}
                  <span className="text-sm text-white/70">
                    {event.available_capacity} tickets available
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </motion.article>
        </Link>
      </HoverScale>
    );
  }

  return (
    <HoverScale scale={1.03}>
      <Link href={`/events/${event.slug}`} className="group block h-full">
        <motion.article 
          className="flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-all duration-300"
          whileHover={{ 
            y: -8,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Image */}
          {event.cover_image_url ? (
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <motion.img
                src={event.cover_image_url}
                alt={event.title}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </div>
          ) : (
            <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50" />
          )}
          
          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            {/* Date */}
            <motion.div 
              className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wide"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{month} {day}, {year}</span>
            </motion.div>
            
            {/* Title */}
            <h3 className="mb-3 text-xl font-semibold leading-tight transition-colors group-hover:text-primary">
              {event.title}
            </h3>
            
            {/* Organization */}
            <p className="mb-4 text-sm text-muted-foreground">
              {event.organization.name}
            </p>
            
            {/* Location */}
            {event.location && (
              <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPinIcon className="h-4 w-4" />
                <span className="line-clamp-1">{event.location}</span>
              </div>
            )}
            
            {/* Footer */}
            <div className="mt-auto flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                {event.is_free ? (
                  <Badge variant="outline" className="font-normal">
                    Free
                  </Badge>
                ) : (
                  <Badge variant="outline" className="font-normal">
                    ${event.ticket_price}
                  </Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {event.available_capacity} available
              </span>
            </div>
          </div>
        </motion.article>
      </Link>
    </HoverScale>
  );
}

