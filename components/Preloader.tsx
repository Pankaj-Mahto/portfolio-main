"use client";

import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
  onDone?: () => void;
}

export default function Preloader({ onDone }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [lifting, setLifting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finish = () => {
    if (done.current) return;
    setCount(100);
    setLifting(true);
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 600 : 2400;
    const start = Date.now();
    const step = 50;

    // Progress tracks real elapsed time toward asset-ready; window 'load'
    // accelerates it so we never fake the number.
    let loaded = false;
    const onLoad = () => { loaded = true; };
    if (document.readyState === "complete") loaded = true;
    else window.addEventListener("load", onLoad, { once: true });

    const id = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.2);
      // if the page finished loading early, let progress complete sooner
      const target = loaded && p > 0.55 ? Math.min(1, p + 0.03) : eased;
      setCount(Math.round(Math.min(target, 1) * 100));
      if (p >= 1) {
        window.clearInterval(id);
        setLifting(true);
      }
    }, step);

    const failsafe = window.setTimeout(finish, duration + 3500);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearInterval(id);
      window.clearTimeout(failsafe);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!lifting || done.current) return;
    const t = window.setTimeout(() => {
      if (done.current) return;
      done.current = true;
      if (rootRef.current) rootRef.current.style.display = "none";
      onDoneRef.current?.();
    }, 800);
    return () => window.clearTimeout(t);
  }, [lifting]);

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        lifting ? "-translate-y-full" : "translate-y-0"
      }`}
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

      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.5em] text-neutral-400">
        Initializing Experience
      </p>
      <div className="mt-8 flex items-end gap-1 font-mono">
        <span className="font-display text-6xl font-bold tabular-nums text-white md:text-8xl">
          {count}
        </span>
        <span className="mb-2 text-lg text-neutral-500">%</span>
      </div>
      <div className="mt-8 h-px w-56 overflow-hidden bg-white/10 md:w-80">
        <div
          className="h-full bg-gradient-to-r from-[#735cff] to-[#496bff] transition-[width] duration-100"
          style={{ width: `${count}%` }}
        />
      </div>
      <button
        onClick={finish}
        className="mt-10 font-mono text-[10px] uppercase tracking-[0.35em] text-neutral-500 transition-colors hover:text-white"
        tabIndex={-1}
      >
        Skip — Enter ↵
      </button>
    </div>
  );
}
