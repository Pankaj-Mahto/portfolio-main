"use client";

import { useRef, useState } from "react";
import { useTransform, motion, useScroll, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import ProjectModal from "@/components/ProjectModal";
import Tilt from "@/components/Tilt";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { CornerBrackets } from "@/components/MotionGraphics";

export default function Projects() {
  const container = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section id="work" ref={container} className="section-bg relative">
      <div className="mx-auto max-w-7xl px-6 pb-6 pt-28 md:pt-40">
        <SectionHeading
          index="03"
          eyebrow="Chapter 04"
          title={
            <>
              Ideas <span className="text-gradient">Made</span>{" "}
              <span className="text-outline">Real.</span>
            </>
          }
          description="Each project is its own digital experience — scroll through the collection."
        />
      </div>

      <div className="pb-[12vh]">
        {projects.map((project, i) => (
          <Card
            key={project.id}
            i={i}
            project={project}
            progress={scrollYProgress}
            total={projects.length}
            onOpen={() => setActive(project)}
          />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function Card({
  i,
  project,
  progress,
  total,
  onOpen,
}: {
  i: number;
  project: Project;
  progress: MotionValue<number>;
  total: number;
  onOpen: () => void;
}) {
  const targetScale = 1 - (total - i) * 0.05;
  const range = [i * 0.22, 1];
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="sticky top-0 flex h-[94vh] items-center justify-center">
      <motion.div
        style={{ scale, top: `calc(-4vh + ${i * 20}px)` }}
        className="relative -top-[16%] h-auto w-[94%] origin-top md:w-[88%] lg:w-[74%]"
        data-cursor-label="View Project"
      >
        <Reveal y={60} className="h-full">
          <Tilt max={3} className="h-full">
            <button
              onClick={onOpen}
              className="card-sheen group relative block h-full w-full cursor-pointer overflow-hidden rounded-[2rem] border app-border app-surface text-left shadow-2xl transition-all duration-500 hover:shadow-[0_40px_100px_-30px_var(--glow)]"
              aria-label={`Open details for ${project.title}`}
            >
              <CornerBrackets />
              {/* Hero image with overlay title */}
              <div className="relative h-64 overflow-hidden sm:h-80 md:h-[420px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.src}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-50"
                  style={{ backgroundColor: project.color }}
                />

                {/* giant ghost index */}
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-2 font-display text-7xl font-bold leading-none text-white/15 md:text-8xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/70">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-5xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>

              {/* Meta panel */}
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <p className="max-w-xl text-sm leading-relaxed app-muted">
                  {project.description}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border app-border app-surface-2 px-3 py-1 text-[11px] font-medium app-text"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="text-sm font-semibold text-gradient">
                    Case study →
                  </span>
                </div>
              </div>
            </button>
          </Tilt>
        </Reveal>
      </motion.div>
    </div>
  );
}
