"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(Draggable);

/* drifting code glyphs that flee the cursor */
const GLYPHS = [
  { x: 6, y: 12, t: "{ }", s: 1.4 },
  { x: 88, y: 10, t: "</>", s: 1.1 },
  { x: 12, y: 78, t: "404", s: 1.6 },
  { x: 84, y: 74, t: "px", s: 1.2 },
  { x: 20, y: 30, t: "=>", s: 0.9 },
  { x: 76, y: 32, t: "::", s: 1.0 },
  { x: 4, y: 52, t: "var(", s: 0.85 },
  { x: 92, y: 50, t: ");", s: 1.1 },
  { x: 30, y: 8, t: "!", s: 1.5 },
  { x: 64, y: 86, t: "&&", s: 0.95 },
  { x: 46, y: 92, t: "0x1F", s: 0.8 },
  { x: 70, y: 14, t: "[]", s: 1.0 },
  { x: 8, y: 38, t: ";", s: 1.2 },
  { x: 90, y: 88, t: "//", s: 0.9 },
];

const PARTICLE_COLORS = ["var(--accent)", "var(--accent-2)", "var(--text)"];

export default function NotFound() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);
  const glyphsRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  // intro timeline + draggable tiles + glyph field + click bursts
  useEffect(() => {
    const stage = stageRef.current;
    const tiles = tilesRef.current;
    const glyphsBox = glyphsRef.current;
    const burstBox = burstRef.current;
    if (!stage || !tiles || !glyphsBox || !burstBox) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- intro ----------
    const intro = gsap.timeline({ delay: 0.15 });
    intro
      .fromTo(
        ".nf-fade",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" }
      )
      .fromTo(
        ".nf-tile",
        { y: 140, rotation: () => gsap.utils.random(-14, 14), opacity: 0 },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "back.out(1.6)",
        },
        "-=0.4"
      );
    if (reduced) intro.progress(1);

    // ---------- draggable 404 tiles ----------
    const tileEls = gsap.utils.toArray<HTMLElement>(".nf-tile", tiles);
    const draggables: Draggable[] = [];
    if (!reduced) {
      tileEls.forEach((el) => {
        const d = Draggable.create(el, {
          type: "x,y",
          bounds: stage,
          cursor: "grab",
          activeCursor: "grabbing",
          onPress() {
            gsap.killTweensOf(el);
            gsap.to(el, { scale: 1.07, duration: 0.25, ease: "power2.out" });
          },
          onDrag() {
            // tilt with drag velocity for a physical feel
            const v = gsap.utils.clamp(-16, 16, this.deltaX ?? 0);
            gsap.to(el, {
              rotation: v * 0.6,
              duration: 0.3,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onRelease() {
            // boomerang home with a springy settle
            gsap.to(el, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 1.5,
              ease: "elastic.out(1, 0.42)",
              overwrite: "auto",
            });
          },
        })[0];
        if (d) draggables.push(d);
      });
    }

    // ---------- glyph field: drift + repel ----------
    const glyphState: { el: HTMLElement; ox: number; oy: number; vx: number; vy: number; phase: number; speed: number }[] = [];
    if (!reduced) {
      GLYPHS.forEach((g, i) => {
        const el = document.createElement("span");
        el.textContent = g.t;
        el.className = "nf-glyph absolute font-mono font-semibold text-[var(--faint)] select-none";
        el.style.left = `${g.x}%`;
        el.style.top = `${g.y}%`;
        el.style.fontSize = `${g.s}rem`;
        el.style.opacity = "0.55";
        glyphsBox.appendChild(el);
        glyphState.push({
          el,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          phase: i * 1.7,
          speed: 0.6 + (i % 4) * 0.18,
        });
      });
    }

    const mouse = { x: -9999, y: -9999 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (reduced) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      glyphState.forEach((s) => {
        const gx = (parseFloat(s.el.style.left) / 100) * vw;
        const gy = (parseFloat(s.el.style.top) / 100) * vh;
        const dx = gx - mouse.x;
        const dy = gy - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.01) {
          const f = ((130 - dist) / 130) * 2.4;
          s.vx += (dx / dist) * f;
          s.vy += (dy / dist) * f;
        }
      });
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let raf = 0;
    const tick = () => {
      const t = performance.now() / 1000;
      glyphState.forEach((s) => {
        // spring back to origin
        s.vx += -s.ox * 0.03;
        s.vy += -s.oy * 0.03;
        s.vx *= 0.88;
        s.vy *= 0.88;
        s.ox += s.vx;
        s.oy += s.vy;
        const floatY = Math.sin(t * s.speed + s.phase) * 7;
        const floatX = Math.cos(t * s.speed * 0.7 + s.phase) * 5;
        s.el.style.transform = `translate(${s.ox + floatX}px, ${s.oy + floatY}px)`;
      });
      raf = requestAnimationFrame(tick);
    };
    if (!reduced) raf = requestAnimationFrame(tick);

    // ---------- click bursts ----------
    const spawnBurst = (x: number, y: number) => {
      const count = 12;
      for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        const size = gsap.utils.random(5, 11);
        p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${PARTICLE_COLORS[i % 3]};pointer-events:none;z-index:60;`;
        if (i % 3 === 0) p.style.borderRadius = "50%";
        burstBox.appendChild(p);
        const angle = gsap.utils.random(0, Math.PI * 2);
        const dist = gsap.utils.random(50, 190);
        gsap.to(p, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - gsap.utils.random(20, 80),
          rotation: gsap.utils.random(-220, 220),
          opacity: 0,
          duration: gsap.utils.random(0.7, 1.3),
          ease: "power2.out",
          onComplete: () => p.remove(),
        });
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      const t = e.target as HTMLElement;
      if (t.closest("a,button,.nf-tile")) return;
      spawnBurst(e.clientX, e.clientY);
    };
    stage.addEventListener("pointerdown", onPointerDown);

    return () => {
      intro.kill();
      draggables.forEach((d) => d.kill());
      window.removeEventListener("mousemove", onMouseMove);
      stage.removeEventListener("pointerdown", onPointerDown);
      cancelAnimationFrame(raf);
      glyphState.forEach((s) => s.el.remove());
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden app-bg"
    >
      {/* faint grid */}
      <div className="absolute inset-0 bg-grid-faint opacity-60" aria-hidden="true" />
      {/* drifting glyphs */}
      <div ref={glyphsRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* particle burst layer */}
      <div ref={burstRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* top bar */}
      <header className="nf-fade relative z-20 flex items-center justify-between px-5 py-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight app-text"
        >
          PKM<span className="text-[var(--accent)]"></span>
        </Link>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] app-faint">
          ERR::ROUTE_NOT_FOUND
        </span>
      </header>

      {/* stage */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-16">
        <p className="nf-fade font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
          Error 404 — Page not found
        </p>

        {/* draggable 404 tiles */}
        <div
          ref={tilesRef}
          className="nf-fade relative mt-10 flex items-center justify-center gap-3 sm:gap-5"
          role="img"
          aria-label="404"
        >
          {["4", "0", "4"].map((ch, i) => (
            <div
              key={i}
              className="nf-tile flex h-24 w-24 touch-none select-none items-center justify-center border-2 border-[var(--text)] bg-[var(--surface)] font-display text-5xl font-bold app-text shadow-[6px_6px_0_var(--accent)] sm:h-36 sm:w-36 sm:text-7xl"
              style={{ rotate: `${i === 1 ? -4 : i === 2 ? 4 : 0}deg` }}
            >
              <span className="nf-float inline-block">{ch}</span>
            </div>
          ))}
        </div>

        <h1 className="nf-fade sr-only">Page not found</h1>

        <div className="nf-fade mt-12 max-w-md text-center">
          <p className="font-serif-accent text-2xl italic leading-snug app-text sm:text-3xl">
            This page took a wrong turn —
            <br />
            <span className="text-[var(--accent)]">but it&apos;s still fun out here.</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed app-muted">
            Drag the numbers, poke the void, click anywhere for confetti. The
            page you wanted doesn&apos;t exist — the one you&apos;re on does.
          </p>
        </div>

        {/* actions */}
        <div className="nf-fade relative z-20 mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <Link
              href="/"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--text)] px-7 py-3.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-300 hover:bg-[var(--accent)] hover:text-white"
            >
              <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
              Return to safety
            </Link>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 rounded-full border app-border-strong px-7 py-3.5 text-sm font-semibold app-text transition-colors duration-300 hover:bg-[var(--glow)]"
            >
              <RotateCcw size={14} />
              Go back
            </button>
          </Magnetic>
        </div>
      </main>

      {/* footer strip */}
      <footer className="nf-fade relative z-10 flex items-center justify-between border-t app-border px-5 py-4 sm:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] app-faint">
          path=/lost · status=404
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] app-faint">
          Pankaj Mahto — Portfolio
        </span>
      </footer>
    </div>
  );
}
