import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 text-center text-[#f4f4f5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_45%,rgba(200,255,61,0.06),transparent_70%)]"
      />

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
          <span className="text-[#c8ff3d]">(404)</span>&nbsp;Page Not Found
        </p>

        <h1 className="mt-4 font-display text-[clamp(5rem,18vw,10rem)] font-semibold leading-none tracking-[-0.05em] text-[#f4f4f5]">
          404<span className="text-[#c8ff3d]">.</span>
        </h1>

        <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-zinc-400 sm:text-base">
          This route doesn&apos;t exist or has been moved. Head back to the
          portfolio to explore featured projects and engineering notes.
        </p>

        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8ff3d] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
