"use client";

import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal className="relative mb-16 md:mb-24">
      {/* top meta bar */}
      <div className="flex items-center justify-between border-b app-border pb-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-gradient">
          /{index}
          {eyebrow ? ` — ${eyebrow}` : ""}
        </span>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] app-faint sm:block">
          PKM © 2026
        </span>
      </div>

      {/* oversized kinetic title */}
      <h2 className="font-display mt-10 text-[12.5vw] font-bold uppercase leading-[0.95] tracking-tight app-text sm:text-7xl lg:text-8xl">
        <SplitReveal>{title}</SplitReveal>
      </h2>

      {description && (
        <p className="mt-8 max-w-xl text-sm leading-relaxed app-muted sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
