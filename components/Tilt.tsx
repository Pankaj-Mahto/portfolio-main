"use client";

import { useRef, useEffect, useCallback, type ReactNode } from "react";

interface TiltProps {
  children: ReactNode;
  max?: number;
  className?: string;
  perspective?: number;
}

// Pointer-driven 3D tilt wrapper with spring-back
export default function Tilt({
  children,
  max = 7,
  className = "",
  perspective = 900,
}: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  const animate = useCallback(() => {
    current.current.x += (target.current.x - current.current.x) * 0.12;
    current.current.y += (target.current.y - current.current.y) * 0.12;
    if (inner.current) {
      inner.current.style.transform = `rotateX(${current.current.y}deg) rotateY(${current.current.x}deg)`;
    }
    if (
      Math.abs(target.current.x - current.current.x) > 0.02 ||
      Math.abs(target.current.y - current.current.y) > 0.02
    ) {
      raf.current = requestAnimationFrame(animate);
    } else {
      raf.current = null;
    }
  }, []);

  const kick = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      target.current = { x: px * max * 2, y: -py * max * 2 };
      kick();
    };
    const onLeave = () => {
      target.current = { x: 0, y: 0 };
      kick();
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [max, kick]);

  return (
    <div ref={ref} className={className} style={{ perspective: `${perspective}px` }}>
      <div
        ref={inner}
        className="h-full w-full transition-transform duration-150 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </div>
  );
}
