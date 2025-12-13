"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { MagneticHover } from "@/components/animations/magnetic-hover";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animationType?: "fade" | "slide" | "stagger" | "scroll" | "magnetic";
  delay?: number;
}

export function AnimatedSection({ 
  children, 
  className = "",
  animationType = "fade",
  delay = 0
}: AnimatedSectionProps) {
  switch (animationType) {
    case "slide":
      return (
        <SlideUp delay={delay} className={className}>
          {children}
        </SlideUp>
      );
    case "stagger":
      return (
        <StaggerContainer className={className}>
          {children}
        </StaggerContainer>
      );
    case "scroll":
      return (
        <ScrollReveal className={className}>
          {children}
        </ScrollReveal>
      );
    case "magnetic":
      return (
        <MagneticHover className={className}>
          {children}
        </MagneticHover>
      );
    default:
      return (
        <FadeIn delay={delay} className={className}>
          {children}
        </FadeIn>
      );
  }
}

export { StaggerItem };

