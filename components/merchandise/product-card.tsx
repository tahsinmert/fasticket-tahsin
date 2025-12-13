// Product Card Component - GSAP/Framer Motion Style - Large & Dramatic

"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  featured: boolean;
  tags: string[];
  colors: string[];
  sizes: string[];
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const smoothOpacity = useSpring(opacity, springConfig);

  return (
    <motion.div
      ref={ref}
      className="group relative w-full overflow-hidden"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        opacity: smoothOpacity,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 1.2,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1], // Custom easing for GSAP-like feel
      }}
    >
      {/* Massive Image Container - Full Viewport Height */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" style={{ height: '100vh', minHeight: '100vh' }}>
        {/* Image - Full Screen */}
        <motion.div
          className="absolute inset-0"
          style={{
            filter: isHovered ? "brightness(1.05)" : "brightness(1)",
          }}
          transition={{
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority={index < 2}
          />
        </motion.div>

        {/* Gradient Overlay - Dynamic */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: isHovered ? 0.8 : 0.6 }}
          transition={{ duration: 0.8 }}
        />

        {/* Animated Background Pattern */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: isHovered ? ["0% 0%", "100% 100%"] : "0% 0%",
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Title Section - Large & Bold */}
        <motion.div
          className="absolute inset-x-0 bottom-0 p-8 md:p-12 lg:p-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: index * 0.1 + 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {/* Category Badge */}
          <motion.div
            className="mb-4 inline-block"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1 + 0.5,
              ease: [0.34, 1.56, 0.64, 1], // Back easing
            }}
          >
            <span className="text-xs md:text-sm font-semibold text-white/80 uppercase tracking-widest px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              {product.category}
            </span>
          </motion.div>

          {/* Product Name - Massive Typography */}
          <motion.h3
            className="text-white font-black leading-none tracking-tight"
            style={{
              fontSize: "clamp(3rem, 8vw, 8rem)",
              lineHeight: "0.9",
            }}
            animate={{
              y: isHovered ? -10 : 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1 + 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {product.name.split(" ").slice(0, -1).join(" ")}
            </motion.span>
            <motion.span
              className="block bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1 + 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {product.name.split(" ").slice(-1).join(" ")}
            </motion.span>
          </motion.h3>

          {/* Decorative Line */}
          <motion.div
            className="mt-6 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: index * 0.1 + 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ originX: 0 }}
          />
        </motion.div>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: isHovered
              ? "radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 70%)"
              : "transparent",
          }}
          transition={{ duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
}
