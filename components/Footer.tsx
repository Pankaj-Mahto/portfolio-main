"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { gsap, SplitText } from "@/components/ScrollManager";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { useScrollTo } from "./ScrollManager";

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollToId = useScrollTo();
  const wordRef = useRef<HTMLParagraphElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // giant wordmark drifts & fades as the footer leaves view
  useEffect(() => {
    const word = wordRef.current;
    const section = sectionRef.current;
    if (!word || !section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        word,
        { yPercent: 22 },
        {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        }
      );

      // SplitText — letters rise one by one from below inside per-char masks
      const split = new SplitText(word, {
        type: "chars",
        mask: "chars",
        charsClass: "footer-char",
      });
      gsap.fromTo(
        split.chars,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.15,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: { trigger: word, start: "top 92%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="app-bg-2 border-t app-border">
      <div className="mx-auto max-w-7xl px-6 pt-20">
        <Reveal>
          <p
            ref={wordRef}
            aria-hidden="true"
            className="text-stroke select-none text-center font-display text-[18vw] font-bold leading-[0.85] tracking-tight opacity-60 md:text-[11rem]"
          >
            PANKAJ
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              <p className="font-display text-3xl font-bold tracking-tight app-text sm:text-5xl">
                Let&apos;s <span className="text-gradient">talk</span>
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed app-muted">
                Software Engineer — Next.js, TypeScript, React. Building
                interfaces that feel effortless.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {[
                { icon: FaGithub, href: "https://github.com/Pankaj-Mahto", label: "GitHub" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/pankaj-mahto/", label: "LinkedIn" },
                { icon: FaTwitter, href: "https://x.com/PankajMahto365", label: "X / Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <Magnetic key={label} strength={0.3}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border app-border app-surface app-text transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                  >
                    <Icon size={18} />
                  </a>
                </Magnetic>
              ))}
              <Magnetic strength={0.3}>
                <button
                  onClick={() => scrollToId("home")}
                  aria-label="Back to top"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform hover:scale-110"
                >
                  <ArrowUp size={18} />
                </button>
              </Magnetic>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t app-border pt-6 text-xs app-faint sm:flex-row sm:items-center">
          <p>© {year} Pankaj Kumar Mahto. All rights reserved.</p>
          <p className="font-mono tracking-wider">Panipat, Haryana, India</p>
        </div>
      </div>
    </footer>
  );
}
