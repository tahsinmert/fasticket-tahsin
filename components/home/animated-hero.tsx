"use client";

import { FloatingParticles } from "@/components/animations/floating-particles";
import { TextReveal } from "@/components/animations/text-reveal";
import { FadeIn } from "@/components/animations/fade-in";
import { FloatingElement } from "@/components/animations/floating-elements";
import { GlowEffect } from "@/components/animations/glow-effect";
import { HomeSearchBar } from "@/components/home/search-bar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { 
  SparklesIcon, 
  RocketIcon,
  CalendarIcon,
  TicketIcon,
  Building2Icon
} from "lucide-react";

interface AnimatedHeroProps {
  totalEvents: number | null;
  totalBookings: number | null;
  totalOrganizations: number | null;
}

export function AnimatedHero({ totalEvents, totalBookings, totalOrganizations }: AnimatedHeroProps) {
  return (
    <div className="relative overflow-hidden min-h-[85vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image 
          src="/fasticket-hero-image.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 via-pink-500/80 to-orange-500/80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      </div>
      
      {/* Floating Particles */}
      <FloatingParticles count={30} />
      
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement delay={0} duration={4} distance={30}>
          <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </FloatingElement>
        <FloatingElement delay={2} duration={5} distance={25}>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </FloatingElement>
      </div>

      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="text-center space-y-8">
          {/* Badge - Animated */}
          <TextReveal delay={0.2}>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/30">
              <FloatingElement delay={0} duration={2}>
                <SparklesIcon className="w-4 h-4 text-white" />
              </FloatingElement>
              <span className="text-white text-sm font-medium">
                Discover Amazing Events
              </span>
            </div>
          </TextReveal>
          
          {/* Başlık - Animated */}
          <TextReveal delay={0.4} direction="up">
            <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
              Experience
              <span className="block mt-2 text-white/90">
                Everything
              </span>
            </h1>
          </TextReveal>
          
          <TextReveal delay={0.6} direction="up">
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Discover amazing experiences, connect with incredible people, and create memories that last forever.
            </p>
          </TextReveal>

          {/* Search Bar - Animated */}
          <FadeIn delay={0.8}>
            <div className="pt-6">
              <HomeSearchBar />
            </div>
          </FadeIn>
          
          {/* Stats - Animated */}
          <FadeIn delay={1}>
            <div className="flex items-center justify-center gap-8 md:gap-12 pt-8 flex-wrap">
              {[
                { value: totalEvents || 0, label: 'Live Events', icon: CalendarIcon },
                { value: totalBookings ? (totalBookings > 1000 ? `${(totalBookings / 1000).toFixed(1)}K` : totalBookings) : '0', label: 'Bookings', icon: TicketIcon },
                { value: totalOrganizations || 0, label: 'Organizers', icon: Building2Icon }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <FadeIn key={index} delay={1.2 + index * 0.1}>
                    <FloatingElement delay={index * 0.5} duration={3 + index * 0.5}>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Icon className="w-5 h-5 text-white/80" />
                          <div className="text-4xl font-bold text-white">
                            {stat.value}+
                          </div>
                        </div>
                        <div className="text-white/80 text-sm font-medium">
                          {stat.label}
                        </div>
                      </div>
                    </FloatingElement>
                  </FadeIn>
                );
              })}
            </div>
          </FadeIn>
          
          {/* CTA Buttons - Animated */}
          <FadeIn delay={1.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <GlowEffect color="rgba(255, 255, 255, 0.3)">
                <Link href="/events">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 shadow-lg">
                    <RocketIcon className="w-5 h-5 mr-2" />
                    Explore Events
                  </Button>
                </Link>
              </GlowEffect>
              <GlowEffect color="rgba(147, 51, 234, 0.5)">
                <Link href="/organizations/create">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-2 border-white/30 hover:from-purple-500 hover:to-pink-500 hover:border-white/50 transition-all shadow-xl shadow-purple-500/30">
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Create Event
                  </Button>
                </Link>
              </GlowEffect>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Smooth Curve Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
                fill="currentColor" 
                className="text-background drop-shadow-2xl" />
        </svg>
      </div>
    </div>
  );
}

