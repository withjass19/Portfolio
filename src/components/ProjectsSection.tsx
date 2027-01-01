"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectDrawer } from "./ProjectDrawer";
import { MaskedHeading } from "./MaskedHeading";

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
  const isOffset = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: EASE }}
      className={`group flex flex-col ${isOffset ? "lg:mt-20" : ""}`}
    >
      {/* Clean Single Mockup Frame — starts at object-top, pans smoothly on hover */}
      <button
        type="button"
        data-cursor="project"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.title} case study`}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] text-left transition-[border-color,box-shadow] duration-500 ease-out group-hover:border-[#c8ff3d]/35 group-hover:shadow-[0_0_0_1px_rgba(200,255,61,0.12),0_18px_48px_rgba(200,255,61,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8ff3d]"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={index === 0}
          className="object-cover object-top transition-[object-position,transform] duration-[2400ms] ease-in-out will-change-transform group-hover:scale-[1.03] group-hover:object-bottom"
        />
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

        {/* Action Links */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#c8ff3d] px-4.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#0a0a0a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(200,255,61,0.28)]"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            )}

            <motion.a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.07] hover:text-white"
            >
              <SiGithub className="h-3.5 w-3.5" />
              GitHub
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-[#c8ff3d]"
          >
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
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
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400"
            >
              <span className="text-[#c8ff3d]">(01)</span>&nbsp;Selected Work
            </motion.p>
            <MaskedHeading
              lines={["Featured Projects"]}
              className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-6xl"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="max-w-[42ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]"
          >
            Two real-world full-stack applications shipped iteratively — click
            either showcase to inspect architecture, sprints, and user feedback
            loops.
          </motion.p>
        </div>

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
