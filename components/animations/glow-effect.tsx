"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowEffectProps {
  children: ReactNode;
  className?: string;
  color?: string;
  intensity?: number;
}

export function GlowEffect({ 
  children, 
  className = "",
  color = "rgba(147, 51, 234, 0.5)",
  intensity = 1
}: GlowEffectProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      {children}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl -z-10"
        style={{
          background: color,
          opacity: 0,
        }}
        whileHover={{
          opacity: intensity,
          scale: 1.5,
        }}
        transition={{
          duration: 0.3,
        }}
      />
    </motion.div>
  );
}

