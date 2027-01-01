"use client";

import { motion } from "framer-motion";
import { STACK_GROUPS } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function StackSection() {
  return (
    <section
      id="stack"
      className="relative border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <span className="text-[#c8ff3d]">(03)</span>&nbsp;Technical
              Arsenal
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
              Core Stack
            </h2>
          </div>

          <p className="max-w-[42ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            A focused, open-source full-stack toolkit built for fast iteration,
            clean API design, and dependable data modeling.
          </p>
        </motion.div>

        <div className="mt-4 divide-y divide-white/10 border-b border-white/10">
          {STACK_GROUPS.map((group, idx) => (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
              className="group grid gap-6 py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:items-center md:px-4"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-[#c8ff3d]">
                  {group.index}
                </span>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#f4f4f5] sm:text-3xl">
                  {group.label}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-zinc-400 md:col-span-4">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#111111] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 transition-colors group-hover:border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
