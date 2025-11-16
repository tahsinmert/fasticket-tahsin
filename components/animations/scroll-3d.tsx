"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

interface Scroll3DCardProps {
  children: ReactNode;
  className?: string;
}

export function Scroll3DCard({ children, className = "" }: Scroll3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.8", "end -0.5"]
  });

  // Çok daha yavaş ve yumuşak 3D rotasyonlar
  const rotateX = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [15, 10, 5, 0, -5, -15],
    { clamp: false }
  );
  
  const rotateY = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [-10, -7, -4, 0, 4, 10],
    { clamp: false }
  );
  
  const z = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.4, 0.6, 0.8, 1], 
    [0, 15, 30, 50, 40, 30],
    { clamp: false }
  );
  
  const opacity = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1], 
    [0, 0.3, 0.6, 0.9, 1, 1, 0.8],
    { clamp: false }
  );

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        z,
        opacity,
        transformStyle: "preserve-3d",
        perspective: "1000px"
      }}
      className={className}
      transition={{
        type: "spring",
        stiffness: 45,
        damping: 30,
        mass: 1.2
      }}
    >
      {children}
    </motion.div>
  );
}

interface MagneticCardProps {
  children: ReactNode;
  className?: string;
}

export function MagneticCard({ children, className = "" }: MagneticCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Çok daha yavaş ve yumuşak spring animasyonu
  const springConfig = { damping: 35, stiffness: 100, mass: 1.5 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.1;
    const distanceY = (e.clientY - centerY) * 0.1;
    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: xSpring,
        y: ySpring,
        rotateX: useTransform(ySpring, [-20, 20], [5, -5]),
        rotateY: useTransform(xSpring, [-20, 20], [-5, 5]),
        transformStyle: "preserve-3d"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

