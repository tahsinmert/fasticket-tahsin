"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLinkIcon } from "lucide-react";

interface EventLocationMapProps {
  location?: string | null;
  venueName?: string | null;
}

export function EventLocationMap({
  location,
  venueName,
}: EventLocationMapProps) {
  if (!location) return null;

  const encodedLocation = encodeURIComponent(location);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "AIzaSyBFw0Qbyq9zTFTd-tUY6dPZ6p6P4nN0aPg"}&q=${encodedLocation}`;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
            <MapPinIcon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <CardTitle>Location</CardTitle>
            {venueName && (
              <p className="text-sm text-muted-foreground mt-1">{venueName}</p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{location}</p>
        
        {/* Map Embed - Fallback if no API key */}
        <div className="relative w-full h-64 rounded-lg overflow-hidden border">
          {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ? (
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={embedUrl}
              title="Event Location"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <div className="text-center space-y-2">
                <MapPinIcon className="w-12 h-12 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Map preview not available
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="mt-2"
                >
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                    <ExternalLinkIcon className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>

        <Button
          asChild
          variant="outline"
          className="w-full"
        >
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPinIcon className="w-4 h-4 mr-2" />
            Open in Google Maps
            <ExternalLinkIcon className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}

