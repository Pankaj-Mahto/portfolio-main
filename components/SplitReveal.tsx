"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, SplitText } from "@/components/ScrollManager";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** vertical travel in % of the word height */
  y?: number;
  stagger?: number;
};

/**
 * Splits text into words (each wrapped in an overflow mask) and plays a
 * masked rise reveal when scrolled into view. Re-splits on resize.
 */
export default function SplitReveal({
  children,
  className,
  delay = 0,
  y = 115,
  stagger = 0.045,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = new SplitText(el, {
      type: "words",
      mask: "words",
      wordsClass: "split-word",
      autoSplit: true,
    });

    const tween = gsap.fromTo(
      split.words,
      { yPercent: y },
      {
        yPercent: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [delay, y, stagger]);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
