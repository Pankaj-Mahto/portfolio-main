"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/ScrollManager";

interface PreloaderProps {
  onDone?: () => void;
}

export default function Preloader({ onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counter = { v: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        if (done.current) return;
        done.current = true;
        onDoneRef.current?.();
      },
    });
    tlRef.current = tl;

    tl.fromTo(
      ".pkm-fade",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
      0.2
    )
      .to(
        counter,
        {
          v: 100,
          duration: reduced ? 0.4 : 2,
          ease: "power2.inOut",
          onUpdate: () => {
            const v = Math.round(counter.v);
            if (countRef.current) countRef.current.textContent = String(v);
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${v / 100})`;
            }
          },
        },
        0.2
      )
      .to(
        root,
        { yPercent: -100, duration: reduced ? 0.35 : 0.9, ease: "expo.inOut" },
        "+=0.2"
      );

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, []);

  const skip = () => {
    if (tlRef.current) tlRef.current.progress(1);
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white will-change-transform"
      aria-hidden="true"
    >
      {/* particle dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[var(--accent)] opacity-40"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animation: `pulse-dot ${2 + (i % 4)}s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>

      <p className="pkm-fade font-mono text-[11px] font-medium uppercase tracking-[0.5em] text-neutral-400">
        Initializing Experience
      </p>
      <div className="pkm-fade mt-8 flex items-end gap-1 font-mono">
        <span
          ref={countRef}
          className="font-display text-6xl font-bold tabular-nums text-white md:text-8xl"
        >
          0
        </span>
        <span className="mb-2 text-lg text-neutral-500">%</span>
      </div>
      <div className="pkm-fade mt-8 h-px w-56 overflow-hidden bg-white/10 md:w-80">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#735cff] to-[#496bff]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      <button
        onClick={skip}
        className="pkm-fade absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.35em] text-neutral-500 transition-colors hover:text-white"
        tabIndex={-1}
      >
        Skip — Enter ↵
      </button>
    </div>
  );
}
