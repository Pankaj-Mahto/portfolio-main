import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Tilt from "@/components/Tilt";
import SectionHeading from "@/components/SectionHeading";
import { MorphBlob, OrbitBadge } from "@/components/MotionGraphics";
import Parallax from "@/components/Parallax";

export default function About() {
  return (
    <section id="about" className="section-bg relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0 bg-grid-faint opacity-40 pointer-events-none" />
      <Parallax speed={0.09} className="absolute inset-0">
        <MorphBlob className="-right-40 -top-20 h-[30rem] w-[30rem] opacity-60" duration={20} />
      </Parallax>
      <Parallax speed={-0.06} className="absolute inset-0">
        <div
          className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "var(--glow)" }}
        />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Behind Every Line
              <br />
              <span className="text-stroke">Of Code</span>
              <br />
              Is An <span className="text-gradient">Idea.</span>
            </>
          }
        />

        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* Portrait — sticky on desktop */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
            <Tilt max={4} className="relative">
              <div className="gradient-border rounded-3xl">
                <div className="overflow-hidden rounded-[calc(1.5rem-1.5px)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero.jpg"
                    alt="Pankaj Kumar Mahto"
                    width={1207}
                    height={929}
                    className="block aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
              {/* coordinates tag */}
              <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-full border app-border glass px-4 py-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                <span className="font-mono text-xs app-muted">
                         Panipat, India
                </span>
              </div>
              </Tilt>
              <OrbitBadge className="absolute -right-8 -top-8 hidden sm:block" size={130} />
            </div>
          </Reveal>

          {/* Editorial text */}
          <div className="space-y-10">
            <Reveal delay={0.1}>
              <p className="font-display text-2xl font-medium leading-snug app-text sm:text-3xl">
                Hello — I&apos;m{" "}
                <span className="text-gradient">Pankaj Kumar Mahto</span>, a
                software engineer currently focused on frontend development with{" "}
                <span className="text-gradient">Next.js & TypeScript</span>,
                turning ideas into fast, interactive web experiences.
              </p>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-2">
              <Reveal delay={0.18}>
                <p className="text-sm leading-relaxed app-muted sm:text-base">
                  Right now I&apos;m working as a software engineer building
                  production frontend experiences with Next.js, TypeScript,
                  and React — component-driven UIs, type-safe APIs, and
                  performance-first architecture.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <p className="text-sm leading-relaxed app-muted sm:text-base">
                  Alongside development, I sharpen my problem-solving skills
                  with C++ and DSA. Currently I&apos;m expanding my full-stack
                  experience to deliver modern, production-grade web solutions.
                </p>
              </Reveal>
            </div>

            {/* pull quote */}
            <Reveal delay={0.3}>
              <figure className="relative border-l-2 border-[var(--accent)] pl-6 md:pl-10">
                <span
                  aria-hidden="true"
                  className="font-display absolute -left-3 -top-8 text-7xl text-[var(--accent)] opacity-30 md:-left-5 md:text-8xl"
                >
                  &ldquo;
                </span>
                <blockquote className="font-display text-xl font-medium leading-relaxed app-text sm:text-2xl">
                  I&apos;m a lifelong learner and innovator, driven by a
                  passion for building modern web solutions and sharing
                  knowledge with the developer community.
                </blockquote>
                <figcaption className="mt-5 font-mono text-xs uppercase tracking-[0.25em] app-faint">
                  — Pankaj Kumar Mahto
                </figcaption>
              </figure>
            </Reveal>

            {/* mini stats row */}
            <Reveal delay={0.38}>
              <div className="grid grid-cols-3 divide-x divide-[var(--border)] border-y app-border py-6">
                {(
                  [
                    { v: 6, s: "+", l: "Projects shipped" },
                    { v: null, l: "Frontend focus", text: "Next.js" },
                    { v: 8.29, d: 2, l: "B.Tech CGPA" },
                  ] as {
                    v: number | null;
                    d?: number;
                    s?: string;
                    text?: string;
                    l: string;
                  }[]
                ).map((s) => (
                  <div key={s.l} className="px-4 first:pl-0">
                    <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                      {s.v !== null ? (
                        <CountUp
                          value={s.v}
                          decimals={s.d ?? 0}
                          suffix={s.s ?? ""}
                        />
                      ) : (
                        s.text
                      )}
                    </p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wider app-faint">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
