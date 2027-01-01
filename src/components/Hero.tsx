"use client";

import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-16"
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(200,255,61,0.06),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden h-full w-full max-w-[1440px] lg:block"
      >
        <div className="absolute inset-y-0 left-12 w-px bg-white/[0.04]" />
        <div className="absolute inset-y-0 right-12 w-px bg-white/[0.04]" />
      </div>

      {/* Top Meta Bar */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="relative mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff3d] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8ff3d]" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.03em] text-zinc-200">
            {DEVELOPER_PROFILE.availability}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
          <MapPin className="h-3.5 w-3.5 text-[#c8ff3d]" />
          <span>{DEVELOPER_PROFILE.location}</span>
        </div>
      </motion.div>

      {/* Center Monumental Typography */}
      <div className="relative mx-auto my-auto w-full max-w-[1440px] py-12 lg:py-16">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 sm:mb-7"
        >
          <span className="text-[#c8ff3d]">(00)</span>&nbsp;
          {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.specialization}
        </motion.p>

        <h1 className="font-display font-semibold leading-[0.92] tracking-[-0.045em] text-[#f4f4f5]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block text-[clamp(3.2rem,10.5vw,9.8rem)]"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
            >
              Jaspreet
            </motion.span>
          </span>
          <span className="flex flex-wrap items-baseline gap-x-6 overflow-hidden pb-2">
            <motion.span
              className="block text-[clamp(3.2rem,10.5vw,9.8rem)] text-zinc-100"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            >
              Singh<span className="text-[#c8ff3d]">.</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36, ease: EASE }}
              className="mb-2 hidden max-w-[30ch] font-sans text-sm font-normal leading-relaxed tracking-normal text-zinc-400 xl:inline-block"
            >
              Engineering full-stack web products with React, Node.js, MongoDB
              &amp; real-time sockets — shipped iteratively in Agile sprints.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38, ease: EASE }}
          className="mt-6 max-w-[46ch] text-base leading-relaxed text-zinc-400 sm:text-lg xl:hidden"
        >
          Engineering full-stack web products with React, Node.js, MongoDB &amp;
          real-time sockets — shipped iteratively in Agile sprints.
        </motion.p>
      </div>

      {/* Bottom Action Row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.44, ease: EASE }}
        className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("#work")}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#c8ff3d] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Selected Work
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-[#c8ff3d]/70 hover:text-[#c8ff3d]"
          >
            Start a Conversation
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
          <div>
            <span className="block text-zinc-600">Education</span>
            <span className="text-zinc-300">MSc IT · BCA · PGGC-11</span>
          </div>
          <div className="hidden sm:block">
            <span className="block text-zinc-600">Scroll</span>
            <span className="text-zinc-300">Explore Index ↓</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
