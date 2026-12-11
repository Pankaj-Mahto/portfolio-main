"use client";

import { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "home", label: "01 Intro" },
  { id: "about", label: "02 Identity" },
  { id: "stack", label: "03 Stack" },
  { id: "work", label: "04 Work" },
  { id: "process", label: "05 Process" },
  { id: "experience", label: "06 Journey" },
  { id: "contact", label: "07 Connect" },
];

export default function ChapterRail() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* right-edge chapter progress */}
      <div className="pointer-events-none fixed right-4 top-1/2 z-[80] hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex" aria-hidden="true">
        {CHAPTERS.map((c) => {
          const on = active === c.id;
          return (
            <div key={c.id} className="flex items-center gap-3">
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.3em] transition-all duration-500 ${
                  on ? "text-[var(--accent)] opacity-100" : "app-faint opacity-0"
                }`}
              >
                {c.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-500 ${
                  on
                    ? "h-6 w-1.5 bg-[var(--accent)]"
                    : "h-1.5 w-1.5 bg-[var(--faint)] opacity-60"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* bottom progress hairline */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] h-px bg-[var(--border)]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#735cff] to-[#496bff]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </>
  );
}
