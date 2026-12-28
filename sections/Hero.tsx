"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { gsap, ScrollTrigger, SplitText, useScrollTo } from "@/components/ScrollManager";
import Magnetic from "@/components/Magnetic";
import { MorphBlob, DrawLine } from "@/components/MotionGraphics";
import Parallax from "@/components/Parallax";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollToId = useScrollTo();

  // Cinematic intro (starts as preloader lifts) + scroll parallax
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trigger = sectionRef.current;
    const els = gsap.utils.toArray<HTMLElement>(".hero-el");
    const tl = gsap.timeline({ delay: reduced ? 0.2 : 2.35 });
    tl.fromTo(
      els,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.08 }
    );

    // Split headline into chars for a masked per-line reveal
    const splits: SplitText[] = [];
    const chars: HTMLElement[] = [];
    if (!reduced) {
      gsap.utils.toArray<HTMLElement>(".hero-line").forEach((line) => {
        const split = new SplitText(line, { type: "chars", charsClass: "hero-char" });
        splits.push(split);
        chars.push(...(split.chars as HTMLElement[]));
      });
      if (chars.length) {
        tl.fromTo(
          chars,
          { yPercent: 115, rotate: 4 },
          { yPercent: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.028 },
          0.1
        );
      }
    }

    // Magnetic chars — gently attracted to the cursor once the intro ends
    let introDone = false;
    const mouse = { x: -9999, y: -9999 };
    const state = chars.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    function tick() {
      if (!introDone || reduced || !chars.length) return;
      const sec = sectionRef.current;
      if (!sec) return;
      const bounds = sec.getBoundingClientRect();
      const visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      for (let i = 0; i < chars.length; i++) {
        const s = state[i];
        s.tx = 0;
        s.ty = 0;
        if (visible) {
          const r = chars[i].getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = mouse.x - cx;
          const dy = mouse.y - cy;
          const dist = Math.hypot(dx, dy);
          const RADIUS = 150;
          if (dist < RADIUS && dist > 0.01) {
            const force = (1 - dist / RADIUS) * 18;
            s.tx = (dx / dist) * force;
            s.ty = (dy / dist) * force;
          }
        }
        s.x += (s.tx - s.x) * 0.14;
        s.y += (s.ty - s.y) * 0.14;
        if (Math.abs(s.x) > 0.05 || Math.abs(s.y) > 0.05) {
          gsap.set(chars[i], { x: s.x, y: s.y });
        } else if (s.x !== 0 || s.y !== 0) {
          s.x = 0;
          s.y = 0;
          gsap.set(chars[i], { x: 0, y: 0 });
        }
      }
    }
    gsap.ticker.add(tick);
    tl.eventCallback("onComplete", () => {
      introDone = true;
    });

    if (!reduced && contentRef.current && trigger) {
      gsap.to(contentRef.current, {
        y: -120,
        opacity: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => {
      tl.kill();
      window.removeEventListener("mousemove", onMouseMove);
      gsap.ticker.remove(tick);
      splits.forEach((s) => s.revert());
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === trigger) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="noise relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      {/* edge fades so type stays readable over the 3D scene */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--bg)]/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)]/80 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--bg)_95%)] opacity-60" aria-hidden="true" />

      {/* motion-vector accents with scroll parallax */}
      <Parallax speed={0.1} className="absolute inset-0">
        <MorphBlob className="-left-40 top-1/4 h-[30rem] w-[30rem] opacity-50" duration={18} />
      </Parallax>
      <Parallax speed={-0.08} className="absolute inset-0">
        <MorphBlob className="-right-40 bottom-0 h-[26rem] w-[26rem] opacity-40" colors={["var(--accent-2)", "var(--accent)"]} duration={24} />
      </Parallax>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-24 pt-32 text-center"
      >
        {/* meta row */}
        <div className="hero-el mb-10 flex flex-wrap items-center justify-center gap-4">
          <span className="inline-flex items-center gap-2.5 rounded-full border app-border glass px-4 py-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[var(--accent)]" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] app-muted">
              Available for opportunities
            </span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] app-faint">
            Pankaj Kumar Mahto — Software Engineer · Frontend
          </span>
        </div>

        {/* headline — each line masked, chars revealed by GSAP + magnetic on hover */}
        <h1 className="font-display text-[15vw] font-bold uppercase leading-[0.9] tracking-tight app-text sm:text-[12vw] lg:text-[9rem]">
          {[
            { text: "Engineering", cls: "" },
            { text: "The", cls: "text-gradient" },
            { text: "Impossible.", cls: "text-outline" },
          ].map((l) => (
            <span
              key={l.text}
              className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"
            >
              <span className={`hero-line glitch block ${l.cls}`} data-text={l.text}>
                {l.text}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-el mt-10 max-w-xl text-sm leading-relaxed app-muted sm:text-base">
          Currently a software engineer building modern web experiences with{" "}
          <span className="text-gradient">Next.js & TypeScript</span> — where
          engineering meets interaction design.
        </p>
        <DrawLine className="hero-el mt-6 h-3 w-64" delay={0.9} />

        <div className="hero-el mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("work");
              }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Explore My Work
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
              className="inline-flex items-center gap-2 rounded-full border app-border-strong app-text px-8 py-4 text-sm font-semibold transition-colors duration-300 hover:bg-[var(--glow)]"
            >
              Let&apos;s Connect
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href="https://github.com/Pankaj-Mahto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border app-border app-text transition-colors hover:border-[var(--accent)]"
              aria-label="GitHub profile"
            >
              <FaGithub size={18} />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <div className="flex items-center gap-3 rounded-full border app-border glass px-4 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] app-faint">
            Scroll to explore
          </span>
          <div className="h-8 w-px overflow-hidden bg-[var(--border)]">
            <div className="scroll-line h-full w-full bg-[var(--accent)]" />
          </div>
          <ArrowDown size={12} className="app-faint animate-bounce" />
        </div>
      </div>
    </section>
  );
}
