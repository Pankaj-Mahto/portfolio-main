"use client";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export default function Marquee({ items, className = "" }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div
      className={`relative overflow-hidden border-y app-border section-bg-alt py-5 ${className}`}
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.3em] app-muted">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-2)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg-2)] to-transparent" />
    </div>
  );
}
