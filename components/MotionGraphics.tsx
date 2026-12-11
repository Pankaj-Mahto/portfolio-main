"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* MorphBlob — organic blob that continuously morphs its border-radius */
/* ------------------------------------------------------------------ */
interface MorphBlobProps {
  className?: string;
  colors?: [string, string];
  duration?: number;
}

export function MorphBlob({
  className = "",
  colors = ["var(--accent)", "var(--accent-2)"],
  duration = 18,
}: MorphBlobProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${colors[0]}55, transparent 60%), radial-gradient(circle at 70% 70%, ${colors[1]}44, transparent 60%)`,
        animation: `blob-morph ${duration}s ease-in-out infinite alternate`,
        filter: "blur(30px)",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* DrawLine — SVG path that draws itself on scroll into view           */
/* ------------------------------------------------------------------ */
export function DrawLine({
  className = "",
  delay = 0,
  flip = false,
}: {
  className?: string;
  delay?: number;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <motion.path
        d="M0 6 C 40 0, 80 12, 120 6 S 190 2, 200 6"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* OrbitBadge — circular rotating text badge (SVG textPath)            */
/* ------------------------------------------------------------------ */
export function OrbitBadge({
  text = "OPEN TO WORK • FULL-STACK • MERN • ",
  className = "",
  size = 120,
}: {
  text?: string;
  className?: string;
  size?: number;
}) {
  const id = `orbit-path-${text.length}`;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id={id}
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text className="fill-[var(--muted)] font-mono" style={{ fontSize: 8.2 }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-2.5 w-2.5 rounded-full bg-[var(--accent-2)] animate-pulse-dot" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CornerBrackets — animated corner marks that draw in on hover        */
/* ------------------------------------------------------------------ */
export function CornerBrackets({ className = "" }: { className?: string }) {
  const base =
    "absolute h-6 w-6 transition-all duration-500 ease-out group-hover:h-9 group-hover:w-9";
  const line = "absolute bg-[var(--accent)] transition-all duration-500";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* top-left */}
      <span className={`${base} left-4 top-4`}>
        <span className={`${line} left-0 top-0 h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100`} />
        <span className={`${line} left-0 top-0 h-full w-[3px] origin-top scale-y-0 group-hover:scale-y-100`} />
      </span>
      {/* top-right */}
      <span className={`${base} right-4 top-4`}>
        <span className={`${line} right-0 top-0 h-[3px] w-full origin-right scale-x-0 group-hover:scale-x-100`} />
        <span className={`${line} right-0 top-0 h-full w-[3px] origin-top scale-y-0 group-hover:scale-y-100`} />
      </span>
      {/* bottom-left */}
      <span className={`${base} bottom-4 left-4`}>
        <span className={`${line} bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100`} />
        <span className={`${line} bottom-0 left-0 h-full w-[3px] origin-bottom scale-y-0 group-hover:scale-y-100`} />
      </span>
      {/* bottom-right */}
      <span className={`${base} bottom-4 right-4`}>
        <span className={`${line} bottom-0 right-0 h-[3px] w-full origin-right scale-x-0 group-hover:scale-x-100`} />
        <span className={`${line} bottom-0 right-0 h-full w-[3px] origin-bottom scale-y-0 group-hover:scale-y-100`} />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FloatShapes — cluster of geometric SVG shapes with parallax drift   */
/* ------------------------------------------------------------------ */
const SHAPES = [
  { type: "circle", x: "8%", y: "15%", size: 46, dur: 7, delay: 0 },
  { type: "square", x: "85%", y: "10%", size: 34, dur: 9, delay: 1.2 },
  { type: "triangle", x: "78%", y: "70%", size: 40, dur: 8, delay: 0.6 },
  { type: "diamond", x: "12%", y: "75%", size: 30, dur: 10, delay: 2 },
  { type: "plus", x: "50%", y: "5%", size: 26, dur: 6, delay: 0.8 },
];

export function FloatShapes({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {SHAPES.map((s, i) => (
        <motion.div
          key={i}
          className="absolute opacity-[0.14] dark:opacity-[0.2]"
          style={{ left: s.x, top: s.y }}
          animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 40 40">
            {s.type === "circle" && (
              <circle cx="20" cy="20" r="16" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
            )}
            {s.type === "square" && (
              <rect x="6" y="6" width="28" height="28" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 4" />
            )}
            {s.type === "triangle" && (
              <polygon points="20,4 36,34 4,34" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
            )}
            {s.type === "diamond" && (
              <polygon points="20,2 38,20 20,38 2,20" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="3 3" />
            )}
            {s.type === "plus" && (
              <path d="M18 4h4v14h14v4H22v14h-4V22H4v-4h14z" fill="var(--accent)" />
            )}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* WaveDivider — animated sine-wave divider between sections           */
/* ------------------------------------------------------------------ */
export function WaveDivider({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-16 overflow-hidden ${className}`}>
      <motion.svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={flip ? { transform: "scaleY(-1)" } : undefined}
        animate={{ x: [0, -72, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <path
          d="M0 30 Q 60 5, 120 30 T 240 30 T 360 30 T 480 30 T 600 30 T 720 30 T 840 30 T 960 30 T 1080 30 T 1200 30 T 1320 30 T 1440 30 V60 H0 Z"
          fill="var(--glow)"
          opacity="0.5"
        />
        <path
          d="M0 30 Q 60 5, 120 30 T 240 30 T 360 30 T 480 30 T 600 30 T 720 30 T 840 30 T 960 30 T 1080 30 T 1200 30 T 1320 30 T 1440 30"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </motion.svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollParallax — wraps children with scroll-linked translate/scale  */
/* ------------------------------------------------------------------ */
export function ScrollParallax({
  children,
  speed = 0.15,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* TiltCardInner — layered 3D card face for depth                      */
/* ------------------------------------------------------------------ */
export function TiltCardInner({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      {/* faux depth layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-[var(--accent)]/20"
        style={{ transform: "translateZ(-30px)" }}
      />
    </div>
  );
}
