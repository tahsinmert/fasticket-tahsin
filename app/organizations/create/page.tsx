// RFC-004: Create Organization Page - Modern Ultra Design

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CreateOrganizationForm } from "@/components/organizations/create-organization-form";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { SparklesIcon, BuildingIcon } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";

export default async function CreateOrganizationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/create-organization-hero.png"
            alt="Create Organization Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/80 via-pink-600/80 to-purple-600/80 dark:from-orange-900/80 dark:via-pink-900/80 dark:to-purple-900/80"></div>
        </div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-4xl px-4 py-20 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30 mb-6">
                <SparklesIcon className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Let's Get Started</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
                Create Organization
              </h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Start your journey as an event organizer and bring people together
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
                  fill="currentColor" 
                  className="text-background" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto max-w-2xl px-4 -mt-8 relative z-20">
        <FadeIn delay={0.2}>
          <Card className="border-2 border-purple-200/50 dark:border-purple-800/50 shadow-2xl">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                  <BuildingIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Organization Details</h2>
                  <p className="text-muted-foreground">Tell us about your organization</p>
                </div>
              </div>
              <CreateOrganizationForm userId={user.id} />
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}

