import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/animations/fade-in";
import Image from "next/image";
import { HeartIcon, CalendarIcon, MapPinIcon } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/events/event-card";

export default async function FavoritesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Get user's favorite events
  const { data: favorites } = await supabase
    .from("favorites")
    .select(
      `
      *,
      event:events(
        *,
        organization:organizations(*)
      )
    `
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const favoriteEvents = favorites
    ?.filter((f: any) => f.event && f.event.status === "published")
    .map((f: any) => f.event) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-pink-50/30 dark:via-pink-950/20 to-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-600 via-purple-600 to-orange-600 dark:from-pink-900 dark:via-purple-900 dark:to-orange-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30 mb-4">
                <HeartIcon className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Your Collection</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
                Favorite Events
              </h1>
              <p className="text-xl text-white/90 max-w-2xl">
                Events you've saved for later
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
              fill="currentColor"
              className="text-background"
            />
          </svg>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 -mt-8 relative z-20 pb-20">
        {favoriteEvents.length === 0 ? (
          <FadeIn delay={0.2}>
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-2 border-pink-200/50 dark:border-pink-800/50">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                  <HeartIcon className="w-10 h-10 text-pink-500 dark:text-pink-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
                <p className="text-muted-foreground mb-6">
                  Start adding events to your favorites to see them here
                </p>
                <Link href="/events">
                  <Badge className="px-4 py-2 text-base cursor-pointer hover:bg-pink-600 hover:text-white transition-colors">
                    Browse Events
                  </Badge>
                </Link>
              </CardContent>
            </Card>
          </FadeIn>
        ) : (
          <>
            <FadeIn delay={0.2}>
              <div className="mb-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">
                      {favoriteEvents.length} Favorite Event
                      {favoriteEvents.length !== 1 ? "s" : ""}
                    </h2>
                    <p className="text-muted-foreground">
                      Events you've saved to your favorites
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteEvents.map((event: any, index: number) => (
                <FadeIn key={event.id} delay={0.1 * (index + 1)}>
                  <EventCard event={event} />
                </FadeIn>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

