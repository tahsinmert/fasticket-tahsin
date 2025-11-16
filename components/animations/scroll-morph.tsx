"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface MorphingShapeProps {
  children: ReactNode;
  className?: string;
}

export function MorphingShape({ children, className = "" }: MorphingShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.8", "end -0.5"]
  });

  // Çok daha yavaş ve yumuşak border-radius morphing
  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      "20% 80% 20% 80%", 
      "35% 65% 35% 65%", 
      "50% 50% 50% 50%", 
      "65% 35% 65% 35%", 
      "80% 20% 80% 20%",
      "20% 80% 20% 80%"
    ],
    { clamp: false }
  );
  
  // Çok daha yavaş rotate animasyonu
  const rotate = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0, 72, 144, 216, 288, 360],
    { clamp: false }
  );
  
  // Çok daha yumuşak scale animasyonu
  const scale = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [1, 1.02, 1.05, 1.08, 1.1, 1],
    { clamp: false }
  );

  return (
    <motion.div
      ref={ref}
      style={{ borderRadius, rotate, scale }}
      className={className}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 32,
        mass: 1.3
      }}
    >
      {children}
    </motion.div>
  );
}

interface GradientShiftProps {
  children: ReactNode;
  className?: string;
}

export function GradientShift({ children, className = "" }: GradientShiftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const gradientPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        background: `linear-gradient(${gradientPosition}deg, var(--gradient-colors))`
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggeredRevealProps {
  children: ReactNode[];
  direction?: "horizontal" | "vertical" | "diagonal";
  className?: string;
}

export function StaggeredReveal({ 
  children, 
  direction = "vertical",
  className = "" 
}: StaggeredRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.2"]
  });

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => {
        const delay = index * 0.1;
        const opacity = useTransform(
          scrollYProgress,
          [delay, delay + 0.3],
          [0, 1]
        );
        const y = useTransform(
          scrollYProgress,
          [delay, delay + 0.3],
          direction === "vertical" ? [50, 0] : [0, 0]
        );
        const x = useTransform(
          scrollYProgress,
          [delay, delay + 0.3],
          direction === "horizontal" ? [50, 0] : [0, 0]
        );

        return (
          <motion.div
            key={index}
            style={{ opacity, y, x }}
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}

