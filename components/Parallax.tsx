"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ParallaxProps {
  children: ReactNode;
  /** 0–1 — higher = more vertical travel across the viewport */
  speed?: number;
  className?: string;
}

// Scroll-linked vertical parallax wrapper. The element drifts at a
// different rate than the page, creating depth against the 3D scene.
export default function Parallax({ children, speed = 0.12, className = "" }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);

  return (
    <motion.div ref={ref} style={{ y }} className={`pointer-events-none ${className}`}>
      {children}
    </motion.div>
  );
}
