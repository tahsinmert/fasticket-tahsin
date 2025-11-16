"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "scale" | "rotate";
  amount?: number;
  className?: string;
}

export function ScrollReveal({ 
  children, 
  direction = "up",
  amount = 100,
  className = "" 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.8", "end -0.5"]
  });

  const getInitialPosition = () => {
    switch (direction) {
      case "up": return { y: amount, opacity: 0 };
      case "down": return { y: -amount, opacity: 0 };
      case "left": return { x: amount, opacity: 0 };
      case "right": return { x: -amount, opacity: 0 };
      case "scale": return { scale: 0.8, opacity: 0 };
      case "rotate": return { rotate: -15, opacity: 0, scale: 0.9 };
      default: return { y: amount, opacity: 0 };
    }
  };

  // Çok daha yumuşak ve yavaş opacity geçişi
  const opacity = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1], 
    [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1],
    { clamp: false }
  );
  
  // Çok daha yumuşak y ekseni hareketi
  const y = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    direction === "up" 
      ? [amount, amount * 0.6, amount * 0.4, amount * 0.2, amount * 0.1, 0] 
      : direction === "down" 
      ? [-amount, -amount * 0.6, -amount * 0.4, -amount * 0.2, -amount * 0.1, 0] 
      : [0, 0, 0, 0, 0, 0],
    { clamp: false }
  );
  
  // Çok daha yumuşak x ekseni hareketi
  const x = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    direction === "left" 
      ? [amount, amount * 0.6, amount * 0.4, amount * 0.2, amount * 0.1, 0] 
      : direction === "right" 
      ? [-amount, -amount * 0.6, -amount * 0.4, -amount * 0.2, -amount * 0.1, 0] 
      : [0, 0, 0, 0, 0, 0],
    { clamp: false }
  );
  
  // Çok daha yumuşak scale animasyonu
  const scale = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0.8, 0.85, 0.9, 0.95, 0.98, 1],
    { clamp: false }
  );
  
  // Çok daha yumuşak rotate animasyonu
  const rotate = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [-15, -10, -6, -3, -1, 0],
    { clamp: false }
  );

  const transform = direction === "scale" 
    ? { scale, opacity }
    : direction === "rotate"
    ? { rotate, scale, opacity }
    : direction === "left" || direction === "right"
    ? { x, opacity }
    : direction === "down"
    ? { y, opacity }
    : { y, opacity };

  return (
    <motion.div
      ref={ref}
      style={transform}
      className={className}
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 30,
        mass: 1
      }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxSection({ 
  children, 
  speed = 0.5,
  className = "" 
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.8", "end -0.5"]
  });

  // Çok daha yavaş ve yumuşak parallax hareketi
  const y = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0, speed * 15, speed * 35, speed * 55, speed * 75, speed * 100],
    { clamp: false }
  );

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 35,
        mass: 1.2
      }}
    >
      {children}
    </motion.div>
  );
}

interface TicketRevealProps {
  children: ReactNode;
  className?: string;
}

export function TicketReveal({ children, className = "" }: TicketRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.5", "start -0.2"]
  });

  // Çok daha yavaş ve yumuşak clip-path animasyonu
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1],
    [
      "inset(100% 0% 0% 0%)", 
      "inset(85% 0% 0% 0%)", 
      "inset(70% 0% 0% 0%)", 
      "inset(50% 0% 0% 0%)", 
      "inset(30% 0% 0% 0%)", 
      "inset(15% 0% 0% 0%)", 
      "inset(0% 0% 0% 0%)"
    ],
    { clamp: false }
  );
  
  // Çok daha yumuşak opacity
  const opacity = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1], 
    [0, 0.2, 0.4, 0.65, 0.85, 0.95, 1],
    { clamp: false }
  );
  
  // Çok daha yumuşak scale
  const scale = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0.9, 0.92, 0.94, 0.96, 0.98, 1],
    { clamp: false }
  );

  return (
    <motion.div
      ref={ref}
      style={{ clipPath, opacity, scale }}
      className={className}
      transition={{
        type: "spring",
        stiffness: 45,
        damping: 32,
        mass: 1.1
      }}
    >
      {children}
    </motion.div>
  );
}

