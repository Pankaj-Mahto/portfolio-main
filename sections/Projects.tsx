"use client";

import { useEffect, useRef, useState } from "react";
import { useTransform, motion, useScroll, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import ProjectModal from "@/components/ProjectModal";
import Tilt from "@/components/Tilt";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { CornerBrackets } from "@/components/MotionGraphics";
import { gsap, ScrollTrigger } from "@/components/ScrollManager";

export default function Projects() {
  const container = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // GSAP: scroll-scrubbed parallax inside each card's media — each card's
  // image drifts while its slot passes through the viewport (alternating dir)
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const medias = gsap.utils.toArray<HTMLElement>("[data-card-media]", root);
    if (!medias.length) return;
    const total = medias.length;
    const apply = (p: number) => {
      medias.forEach((m, i) => {
        const local = gsap.utils.clamp(0, 1, p * total - i);
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.set(m, { yPercent: (local - 0.5) * 16 * dir });
      });
    };
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    apply(0);
    return () => st.kill();
  }, []);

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
  const wrapRef = useRef<HTMLDivElement>(null);

  // GSAP card entrance — clip-path wipe on media (alternating direction),
  // staggered content rise, floating ghost index
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const clip = wrap.querySelector<HTMLElement>("[data-card-clip]");
      const items = gsap.utils.toArray<HTMLElement>("[data-card-anim]", wrap);
      const ghost = wrap.querySelector<HTMLElement>("[data-card-ghost]");
      const dir = i % 2 === 0 ? 1 : -1;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
      });
      if (clip) {
        tl.fromTo(
          clip,
          {
            clipPath:
              dir === 1 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.inOut",
          },
          0
        );
      }
      if (items.length) {
        tl.fromTo(
          items,
          { y: 46, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.07 },
          0.35
        );
      }
      if (ghost) {
        gsap.to(ghost, {
          yPercent: -12,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, wrap);
    return () => ctx.revert();
  }, [i]);

  return (
    <div ref={wrapRef} className="sticky top-0 flex h-[94vh] items-center justify-center">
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
              <div
                className="relative h-64 overflow-hidden sm:h-80 md:h-[420px]"
                data-card-clip
              >
                {/* parallax wrapper — taller than the visible area so the
                    scroll-driven yPercent never reveals empty edges */}
                <div
                  data-card-media
                  className="absolute inset-x-0 -inset-y-[12%] will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.src}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-50"
                  style={{ backgroundColor: project.color }}
                />

                {/* giant ghost index */}
                <span
                  aria-hidden="true"
                  data-card-ghost
                  className="absolute right-5 top-2 font-display text-7xl font-bold leading-none text-white/15 md:text-8xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p
                      data-card-anim
                      className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/70"
                    >
                      {project.subtitle}
                    </p>
                    <h3
                      data-card-anim
                      className="font-display mt-1 text-3xl font-bold text-white drop-shadow-lg sm:text-4xl md:text-5xl"
                    >
                      {project.title}
                    </h3>
                  </div>
                  <span
                    data-card-anim
                    className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45"
                  >
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>

              {/* Meta panel */}
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <p
                  data-card-anim
                  className="max-w-xl text-sm leading-relaxed app-muted"
                >
                  {project.description}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      data-card-anim
                      className="rounded-full border app-border app-surface-2 px-3 py-1 text-[11px] font-medium app-text"
                    >
                      {t}
                    </span>
                  ))}
                  <span data-card-anim className="text-sm font-semibold text-gradient">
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
