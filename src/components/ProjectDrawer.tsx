"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { ProjectItem } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;

    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      resume();
    };
  }, [project, onClose, pause, resume]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`case-study-title-${project.id}`}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close case study"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Sliding Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.48, ease: EASE }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-white/10 bg-[#0d0d0d] shadow-2xl"
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0d0d0d]/90 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                <span className="text-[#c8ff3d]">CASE {project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-colors hover:border-[#c8ff3d] hover:text-[#c8ff3d]"
                aria-label="Close case study drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c8ff3d]">
                {project.category}
              </p>
              <h2
                id={`case-study-title-${project.id}`}
                className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-5xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-base text-zinc-400 sm:text-lg">
                {project.subtitle}
              </p>

              {/* Hero Mockup Image (already includes browser frame) */}
              <div className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top"
                />
              </div>

              {/* Quick Metrics */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-md border border-white/10 bg-white/[0.02] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-zinc-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    01 · Problem
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c8ff3d]">
                    02 · Solution
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-[#c8ff3d]" />
                  <span>03 · Key Features</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200 sm:text-[15px]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff3d]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-[#c8ff3d]" />
                  <span>04 · Tech Stack</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Agile Sprints */}
              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <GitBranch className="h-3.5 w-3.5 text-[#c8ff3d]" />
                  <span>05 · Agile Sprint Process</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.agileProcess}
                </p>

                <div className="mt-5 space-y-3">
                  {project.sprints.map((sprint) => (
                    <div
                      key={sprint.sprint}
                      className="rounded-md border border-white/10 bg-[#141414] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c8ff3d]">
                          {sprint.sprint}
                        </span>
                        <span className="font-display text-sm font-medium text-zinc-100">
                          {sprint.title}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                        {sprint.focus}
                      </p>
                      <p className="mt-2 border-t border-white/5 pt-2 font-mono text-[11px] leading-relaxed text-zinc-500">
                        Feedback loop: {sprint.feedbackLoop}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-8">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3d] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(200,255,61,0.3)] active:translate-y-0"
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.07] hover:text-white active:translate-y-0"
                >
                  <SiGithub className="h-4 w-4" />
                  GitHub
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto font-mono text-xs uppercase tracking-[0.14em] text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
