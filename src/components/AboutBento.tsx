"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  RefreshCw,
  Terminal,
} from "lucide-react";
import { AGILE_PHASES, DEVELOPER_PROFILE } from "@/data/portfolio";
import { MaskedHeading } from "./MaskedHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutBento() {
  const [activePhaseId, setActivePhaseId] = useState(AGILE_PHASES[0].id);
  const activePhase =
    AGILE_PHASES.find((phase) => phase.id === activePhaseId) ?? AGILE_PHASES[0];

  return (
    <section
      id="about"
      className="relative border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400"
            >
              <span className="text-[#c8ff3d]">(02)</span>&nbsp;About &amp;
              Process
            </motion.p>
            <MaskedHeading
              lines={["How I Build"]}
              className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-6xl"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="max-w-[44ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]"
          >
            Grounded in computer applications fundamentals and sharpened by
            iterative Agile sprints shaped around actual users.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Card 1: Profile Manifesto (Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8 md:col-span-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              <span className="flex items-center gap-2 text-zinc-300">
                <Terminal className="h-3.5 w-3.5 text-[#c8ff3d]" />
                Profile
              </span>
              <span>MERN · Next.js</span>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-[#f4f4f5] sm:text-3xl">
                Full Stack Web Developer focused on shipping useful, maintainable
                software — from database schema to tactile UI.
              </h3>
              <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                I enjoy turning everyday friction — like overpriced campus
                textbooks or remote military uniform orders — into clean,
                dependable web applications. Every feature is planned lean,
                tested continuously, and refined through honest feedback.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.12em]">
              <div>
                <span className="block text-zinc-500">Base</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-zinc-200">
                  <MapPin className="h-3 w-3 text-[#c8ff3d]" />
                  Chandigarh, IN
                </span>
              </div>
              <div>
                <span className="block text-zinc-500">Target Roles</span>
                <span className="mt-0.5 block text-zinc-200">
                  Full-Time &amp; Internships
                </span>
              </div>
              <div>
                <span className="block text-zinc-500">Preferred Regions</span>
                <span className="mt-0.5 block text-zinc-200">
                  CHD · Mohali · PKL · Remote
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Agile Process (Span 5) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8 md:col-span-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="flex items-center gap-2 text-zinc-300">
                <RefreshCw className="h-3.5 w-3.5 text-[#c8ff3d]" />
                Agile Cycle
              </span>
              <span className="text-[#c8ff3d]">Interactive</span>
            </div>

            {/* Interactive Step Selector */}
            <div
              role="tablist"
              aria-label="Agile sprint phases"
              className="mt-6 grid grid-cols-4 gap-1.5 rounded-lg border border-white/10 bg-[#0a0a0a] p-1"
            >
              {AGILE_PHASES.map((phase) => {
                const isActive = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`relative rounded-md py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? "text-[#0a0a0a]"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="agile-phase-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[#c8ff3d]"
                      />
                    )}
                    <span className="relative z-10">{phase.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Content */}
            <div className="mt-6 min-h-[148px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#c8ff3d]">
                    Phase {activePhase.step}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-medium tracking-[-0.02em] text-[#f4f4f5]">
                    {activePhase.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {activePhase.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-500">
              Output:&nbsp;
              <span className="text-zinc-300">{activePhase.artifact}</span>
            </div>
          </motion.div>

          {/* Card 3: Education (Span 6) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8 md:col-span-3 lg:col-span-6"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
              <GraduationCap className="h-4 w-4 text-[#c8ff3d]" />
              Education
            </div>

            <div className="mt-6 space-y-5">
              {DEVELOPER_PROFILE.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={
                    idx > 0 ? "border-t border-white/10 pt-5" : undefined
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-medium text-[#f4f4f5]">
                      {edu.degree}
                    </h4>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c8ff3d]">
                      {edu.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Experience (Span 6) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8 md:col-span-3 lg:col-span-6"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="flex items-center gap-2 text-zinc-300">
                <Briefcase className="h-4 w-4 text-[#c8ff3d]" />
                Experience
              </span>
              <span className="text-zinc-500">Internship</span>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#f4f4f5]">
                {DEVELOPER_PROFILE.experience.role}
              </h4>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#c8ff3d]">
                {DEVELOPER_PROFILE.experience.company}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {DEVELOPER_PROFILE.experience.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3d]" />
              <span>{DEVELOPER_PROFILE.availabilityDetail}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
