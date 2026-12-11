"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[96] flex items-end justify-center bg-black/70 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-t-3xl border app-border app-surface sm:rounded-3xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border app-border glass app-text transition-colors hover:border-[var(--accent)]"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative h-56 overflow-hidden md:h-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.src}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  className="absolute inset-0 mix-blend-overlay"
                  style={{ backgroundColor: project.color, opacity: 0.35 }}
                />
              </div>
              <div className="flex flex-col p-7 md:p-9">
                <span className="font-mono text-xs tracking-[0.25em] text-gradient">
                  {project.subtitle}
                </span>
                <h3 className="font-display mt-3 text-3xl font-bold app-text">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed app-muted">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border app-border app-surface-2 px-3 py-1 text-xs font-medium app-text"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-3 pt-8">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.04]"
                  >
                    <ExternalLink size={15} /> Live Site
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border app-border-strong app-text px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--glow)]"
                  >
                    <Github size={15} /> Code
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
