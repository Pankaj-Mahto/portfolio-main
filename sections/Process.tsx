"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    desc: "Every project starts as an idea — a problem worth solving, an experience worth building. I dig into the 'why' before touching code.",
  },
  {
    n: "02",
    title: "Design",
    desc: "Structure, flows, and interfaces take shape. I think in systems first — how data moves, how users feel, how the pieces connect.",
  },
  {
    n: "03",
    title: "Engineer",
    desc: "Clean, modular code built with React, Node.js, and TypeScript. Performance and maintainability are features, not afterthoughts.",
  },
  {
    n: "04",
    title: "Create",
    desc: "The engineering becomes an experience — motion, interaction, and visual craft layered on top of solid foundations.",
  },
  {
    n: "05",
    title: "Refine",
    desc: "Ship, measure, iterate. I keep polishing until the details disappear and only the experience remains.",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="section-bg relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0 bg-grid-faint opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        {/* heading */}
        <Reveal className="relative mb-20">
          <div className="flex items-center justify-between border-b app-border pb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-gradient">
              /05 — Process
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] app-faint sm:block">
              How I build
            </span>
          </div>
          <h2 className="font-display mt-10 text-[12.5vw] font-bold uppercase leading-[0.95] tracking-tight app-text sm:text-7xl lg:text-8xl">
            <SplitReveal>
              From Concept <span className="text-gradient">to Creation</span>
            </SplitReveal>
          </h2>
        </Reveal>

        {/* steps */}
        <div className="relative mx-auto max-w-3xl">
          {/* progress rail */}
          <div className="absolute bottom-4 left-[19px] top-4 w-px bg-[var(--border)] md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-4 left-[19px] top-4 w-px origin-top bg-gradient-to-b from-[#735cff] to-[#496bff] md:left-1/2"
          />

          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06} className="relative pb-16 pl-16 md:pb-20 md:pl-0">
              <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border app-border app-surface font-mono text-xs font-bold text-[var(--accent)] md:left-1/2 md:-translate-x-1/2">
                {s.n}
              </span>
              <div className={i % 2 === 0 ? "md:pr-[55%] md:text-right" : "md:pl-[55%]"}>
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight app-text md:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed app-muted md:text-base">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
