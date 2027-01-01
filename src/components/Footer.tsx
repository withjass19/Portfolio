"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Download } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";
import { CopyEmailPill } from "./CopyEmailPill";

const noopSubscribe = () => () => {};
const getYearSnapshot = () => new Date().getFullYear();
const getYearServerSnapshot = () => 2027;

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = useSyncExternalStore(
    noopSubscribe,
    getYearSnapshot,
    getYearServerSnapshot
  );

  return (
    <footer className="border-t border-white/10 bg-[#080808] px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Portfolio · Edition {year}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl">
                Jaspreet Singh<span className="text-[#c8ff3d]">.</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyEmailPill variant="pill" />
              <a
                href="/resume.pdf"
                download="Jaspreet_Singh_Resume.pdf"
                type="application/pdf"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-300 backdrop-blur-md transition-colors hover:border-[#c8ff3d]/60 hover:text-[#c8ff3d]"
              >
                <Download className="h-3.5 w-3.5 text-[#c8ff3d]" />
                Resume
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-[#c8ff3d] hover:text-[#c8ff3d]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="flex flex-col gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {DEVELOPER_PROFILE.name} · {DEVELOPER_PROFILE.location}
          </span>
          <span>Built with Next.js · TypeScript · Tailwind · Lenis</span>
        </div>
      </div>
    </footer>
  );
}
