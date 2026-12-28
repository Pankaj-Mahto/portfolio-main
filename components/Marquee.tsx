"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/ScrollManager";

interface MarqueeProps {
  items: string[];
  className?: string;
}

// GSAP marquee: seamless xPercent loop + scroll-velocity skew on the track.
export default function Marquee({ items, className = "" }: MarqueeProps) {
  const skewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const skew = skewRef.current;
    if (!track || !skew) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 30,
      ease: "none",
      repeat: -1,
    });

    // scroll velocity → skewX with springy decay
    let target = 0;
    let current = 0;
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      target = gsap.utils.clamp(-8, 8, dy * 0.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      current += (target - current) * 0.14;
      target *= 0.9;
      skew.style.transform = `skewX(${current}deg)`;
    };
    gsap.ticker.add(tick);

    return () => {
      tween.kill();
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
    };
  }, []);

  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {[...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap pr-8">
          <span className="font-display text-sm font-semibold uppercase tracking-[0.3em] app-muted">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={skewRef}
      className={`relative overflow-hidden border-y app-border section-bg-alt py-5 ${className}`}
      aria-hidden="true"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {row("a")}
        {row("b")}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-2)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg-2)] to-transparent" />
    </div>
  );
}
