"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GradientShimmerProps {
  children: ReactNode;
  className?: string;
}

export function GradientShimmer({ children, className = "" }: GradientShimmerProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: "200%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

