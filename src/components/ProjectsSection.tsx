"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectDrawer } from "./ProjectDrawer";

const EASE = [0.22, 1, 0.36, 1] as const;

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const isOffset = index % 2 === 1;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: EASE }}
      className={`group flex flex-col ${isOffset ? "lg:mt-20" : ""}`}
    >
      {/* Interactive Visual Frame */}
      <button
        type="button"
        data-cursor="project"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.title} case study`}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#121212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8ff3d]"
      >
        <motion.div
          style={{ y: imageY }}
          className="absolute -inset-y-[8%] inset-x-0 will-change-transform"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={index === 0}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </motion.div>

        {/* Subtle editorial gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/75 via-transparent to-[#0a0a0a]/25 opacity-80 transition-opacity duration-500 group-hover:opacity-60"
        />

        {/* Index & Category overlay pills */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-[#0a0a0a]/65 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#c8ff3d] backdrop-blur-md">
              {project.index}
            </span>
            <span className="rounded-full border border-white/15 bg-[#0a0a0a]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
              {project.category}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-2">
              Open Case Study
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0a0a0a]/70 text-zinc-100 backdrop-blur-md transition-colors duration-300 group-hover:border-[#c8ff3d] group-hover:bg-[#c8ff3d] group-hover:text-[#0a0a0a]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </button>

      {/* Card Meta Copy */}
      <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-3xl">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left transition-colors hover:text-[#c8ff3d]"
            >
              {project.title}
            </button>
          </h3>
          <span className="font-mono text-[11px] tabular-nums text-zinc-500">
            {project.year}
          </span>
        </div>

        <p className="text-sm font-medium text-zinc-300">{project.subtitle}</p>
        <p className="max-w-[54ch] text-sm leading-relaxed text-zinc-400">
          {project.solution}
        </p>

        {/* Tech Tags */}
        <div className="mt-1 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <div className="mt-2 flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#c8ff3d] transition-opacity hover:opacity-80"
          >
            Read Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            View Code on GitHub ↗
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="work"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span className="text-[#c8ff3d]">(01)</span>&nbsp;Selected Work
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
          </div>

          <p className="max-w-[42ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Two real-world full-stack applications shipped iteratively — click
            either showcase to inspect architecture, sprints, and user feedback
            loops.
          </p>
        </motion.div>

        {/* 2-Column Editorial Staggered Grid */}
        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal/Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
