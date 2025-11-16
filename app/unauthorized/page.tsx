// RFC-007: Unauthorized Page - Modern Ultra Design

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldAlertIcon, HomeIcon, CalendarIcon } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 dark:from-red-950/20 dark:via-orange-950/20 dark:to-pink-950/20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-200/20 dark:bg-red-700/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-200/20 dark:bg-orange-700/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="container mx-auto max-w-2xl px-4 relative z-10">
        <FadeIn delay={0.1}>
          <div className="text-center space-y-8">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-red-500 to-orange-500 rounded-full shadow-2xl">
              <ShieldAlertIcon className="w-16 h-16 text-white" />
            </div>

            {/* Title */}
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-r from-red-600 via-orange-600 to-pink-600 bg-clip-text">
                Access Denied
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg mx-auto">
                You don't have permission to access this page
              </p>
            </div>

            {/* Description */}
            <div className="max-w-md mx-auto p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg border-2 border-red-200/50 dark:border-red-800/50 rounded-3xl">
              <p className="text-muted-foreground leading-relaxed">
                This page is restricted to authorized users only. If you believe you
                should have access, please contact the organization administrator.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg">
                <Link href="/">
                  <HomeIcon className="w-5 h-5 mr-2" />
                  Go Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/events">
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  Browse Events
                </Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

