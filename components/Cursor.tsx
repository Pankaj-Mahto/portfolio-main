"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const dot = useRef({ x: -100, y: -100 });
  const spot = useRef({ x: -100, y: -100 });
  const vel = useRef({ x: 0, y: 0 });
  const last = useRef({ x: 0, y: 0, t: 0 });
  const scrollVel = useRef(0);
  const lastScroll = useRef(0);
  const stretch = useRef({ sx: 1, sy: 1, rot: 0 });
  const clicked = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none-desktop");

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - last.current.t);
      vel.current.x = ((e.clientX - last.current.x) / dt) * 16;
      vel.current.y = ((e.clientY - last.current.y) / dt) * 16;
      last.current = { x: e.clientX, y: e.clientY, t: now };
      pos.current = { x: e.clientX, y: e.clientY };
      dot.current = { x: e.clientX, y: e.clientY };
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScroll.current;
      lastScroll.current = y;
      // exponential smoothing of scroll velocity
      scrollVel.current = scrollVel.current * 0.7 + Math.min(Math.abs(dy) * 0.9, 60) * 0.3;
    };

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest?.(
        "a, button, [data-hover], input, textarea, [role='button'], canvas"
      );
      ringRef.current?.classList.toggle("is-hover", !!t);
      const labelled = (e.target as HTMLElement).closest?.("[data-cursor-label]");
      if (labelled) {
        setLabel(labelled.getAttribute("data-cursor-label") || "View");
        labelRef.current?.classList.add("is-visible");
        ringRef.current?.classList.add("is-label");
      } else {
        setLabel("");
        labelRef.current?.classList.remove("is-visible");
        ringRef.current?.classList.remove("is-label");
      }
    };

    const onDown = () => { clicked.current = true; };
    const onUp = () => { clicked.current = false; };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (spotRef.current) spotRef.current.style.opacity = "0";
    };
    const onEnter = () => {
      if (ringRef.current) ringRef.current.style.opacity = "1";
      if (spotRef.current) spotRef.current.style.opacity = "1";
    };

    let raf = 0;
    const loop = () => {
      // ring follows with heavy lag for a smooth trailing feel
      ring.current.x += (pos.current.x - ring.current.x) * 0.09;
      ring.current.y += (pos.current.y - ring.current.y) * 0.09;
      // dot trails slightly too — no instant snapping
      dot.current.x += (pos.current.x - dot.current.x) * 0.35;
      dot.current.y += (pos.current.y - dot.current.y) * 0.35;
      // spotlight trails heavier
      spot.current.x += (pos.current.x - spot.current.x) * 0.045;
      spot.current.y += (pos.current.y - spot.current.y) * 0.045;

      // pointer velocity → directional stretch
      const speed = Math.min(Math.hypot(vel.current.x, vel.current.y), 40);
      vel.current.x *= 0.86;
      vel.current.y *= 0.86;
      const dir = Math.atan2(vel.current.y, vel.current.x);
      const stretchAmt = Math.min(speed / 40, 1) * 0.55;

      // scroll velocity → vertical/horizontal shake + rotation
      const sv = scrollVel.current;
      scrollVel.current *= 0.92;
      const scrollStretch = Math.min(sv / 50, 1);
      const shake = Math.sin(performance.now() * 0.045) * scrollStretch * 6;

      // click feedback
      const clickScale = clicked.current ? 0.8 : 1;

      const sx = (1 + stretchAmt * Math.abs(Math.cos(dir)) + scrollStretch * 0.35) * clickScale;
      const sy = (1 + stretchAmt * Math.abs(Math.sin(dir)) + scrollStretch * 0.55) * clickScale;
      const rot = (dir * 180) / Math.PI * stretchAmt * 0.4 + shake * 0.6;

      stretch.current = { sx, sy, rot };

      const transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%) rotate(${rot}deg) scale(${sx}, ${sy})`;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dot.current.x}px, ${dot.current.y}px) translate(-50%,-50%)`;
      }
      if (ringRef.current) ringRef.current.style.transform = transform;
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%)`;
      }
      if (spotRef.current) {
        spotRef.current.style.transform = `translate(${spot.current.x}px, ${spot.current.y}px) translate(-50%,-50%) scale(${1 + scrollStretch * 0.15})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={spotRef} className="cursor-spot" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={labelRef} className="cursor-label" aria-hidden="true">
        {label}
      </div>
    </>
  );
}
