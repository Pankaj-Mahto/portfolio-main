"use client";

import { useEffect, useState } from "react";
import IconCloud from "./ui/icon-cloud";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "nodedotjs",
  "express",
  "nextdotjs",
  "mongodb",
  "tailwindcss",
  "git",
  "github",
  "figma",
  "vercel",
  "visualstudiocode",
  "html5",
  "css3",
];

export default function IconCloudDemo() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // IconCloud generates random canvas IDs — render client-only to avoid
  // SSR/hydration mismatches.
  if (!mounted) {
    return (
      <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg px-20 pb-20 pt-8 bg-transparent">
        <div className="h-[40vh] w-full max-w-[70vh]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg px-20 pb-20 pt-8 bg-transparent">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}
