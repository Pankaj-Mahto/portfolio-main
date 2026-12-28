"use client";

import { useEffect, useRef, useState } from "react";
import { Network, BookOpen, Trophy, Award, ChevronDown, GraduationCap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { gsap, ScrollTrigger } from "@/components/ScrollManager";

const experiences = [
  {
    icon: Network,
    kind: "Current Role",
    title: "Software Engineer — Frontend Developer",
    company: "PerfectKode Software Technology",
    period: "2026 – Present",
    description:
      "Building modern frontend experiences with Next.js and TypeScript — component-driven architecture, type-safe data flow, and performance-focused React applications.",
  },
  {
    icon: Network,
    kind: "Internship",
    title: "Full-Stack Developer Intern",
    company: "Ardent Software Services",
    period: "Jun 2026 – Aug 2026",
    description:
      "Developed and maintained responsive, user-centric interfaces using React.js, focusing on performance, usability, and clean component design.",
  },
];

const education = [
  {
    degree: "Bachelor of Technology (B.Tech) in Information Technology",
    school: "Panipat Institute of Engineering and Technology, Panipat, Haryana",
    year: "2022–present",
    achievements: ["CGPA: 8.29", "DSA · MERN · DBMS · OOP · OS · CN"],
    description:
      "Pursuing B.Tech in IT with a strong focus on full-stack web development, algorithmic problem-solving, and practical software projects.",
  },
  {
    degree: "Senior Secondary Education (CBSE)",
    school: "Geeta Public Sr. Sec. School, Panipat, Haryana",
    year: "2021–2022",
    achievements: ["Class XII: 69.4%", "Cricket · Volleyball · Basketball"],
    description:
      "Completed Senior Secondary education under the CBSE curriculum, focusing on scientific and technical subjects.",
  },
  {
    degree: "Secondary Education (CBSE)",
    school: "Geeta Public Sr. Sec. School, Panipat, Haryana",
    year: "2019–2020",
    achievements: ["Class X: 87%", "Cricket · Volleyball · Basketball"],
    description:
      "Completed secondary education with a strong foundation in core academic subjects.",
  },
];

function EduRow({
  edu,
  index,
  open,
  onToggle,
}: {
  edu: (typeof education)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <Reveal delay={index * 0.07}>
      <article className="group border-b app-border transition-colors duration-500 first:border-t hover:bg-[var(--glow)]">
        <button
          onClick={onToggle}
          className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-2 py-7 text-left sm:gap-8 sm:px-6 md:py-8"
          aria-expanded={open}
        >
          <GraduationCap className="h-8 w-8 shrink-0" style={{ color: "var(--accent)" }} />
          <span>
            <span className="font-display block text-base font-bold leading-snug app-text transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
              {edu.degree}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs app-muted">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                {edu.school}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider app-faint">
                {edu.year}
              </span>
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 app-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-5 px-2 pb-7 sm:grid-cols-[auto_1fr] sm:gap-10 sm:px-6 md:pl-[6.5rem]">
                <p className="text-sm leading-relaxed app-muted">{edu.description}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.achievements.map((a) => (
                    <span
                      key={a}
                      className="flex items-center gap-1.5 rounded-full border app-border app-surface-2 px-3 py-1.5 text-xs app-text"
                    >
                      <Award className="h-3 w-3" style={{ color: "var(--accent)" }} />
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);
  const spineRef = useRef<HTMLDivElement>(null);

  // GSAP-drawn timeline spine
  useEffect(() => {
    const spine = spineRef.current;
    const wrap = spine?.parentElement;
    if (!spine || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      spine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 75%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="experience" className="section-bg relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 bg-grid-faint opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Chapter 07"
          title={
            <>
              Every Project Builds
              <br />
              <span className="text-gradient">A New Perspective.</span>
            </>
          }
          description="The path so far — roles, milestones, and the academic foundation underneath it all."
        />

        {/* Work timeline */}
        <div className="relative mx-auto max-w-4xl">
          <div ref={spineRef} className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent md:left-1/2" />
          {experiences.map((exp, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative pb-14 pl-10 md:pl-0">
              <span className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center md:left-1/2 md:-translate-x-1/2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-30" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]" />
              </span>
              <article className="group relative overflow-hidden rounded-3xl border app-border app-surface p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[var(--glow)] md:w-[calc(50%-3rem)] md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border app-border app-surface-2 px-3 py-1 font-mono text-xs app-muted">
                    <exp.icon className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                    {exp.kind}
                  </span>
                  <span className="font-mono text-xs app-faint">{exp.period}</span>
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold leading-tight app-text md:text-3xl">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm font-medium" style={{ color: "var(--accent)" }}>
                  {exp.company}
                </p>
                <p className="mt-5 border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed app-muted md:text-base">
                  {exp.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Education accordion */}
        <div className="mx-auto mt-16 max-w-4xl border-x app-border">
          <div className="flex items-center gap-3 border-b app-border px-2 py-5 sm:px-6">
            <Trophy className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] app-muted">
              Education
            </h3>
          </div>
          {education.map((edu, index) => (
            <EduRow
              key={index}
              edu={edu}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
