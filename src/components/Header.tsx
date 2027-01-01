"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work", index: "01" },
  { id: "about", label: "About", href: "#about", index: "02" },
  { id: "stack", label: "Stack", href: "#stack", index: "03" },
  { id: "contact", label: "Contact", href: "#contact", index: "04" },
];

const istFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: DEVELOPER_PROFILE.timezone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

let currentTimeIST = "--:--:--";

function subscribeClock(callback: () => void) {
  const update = () => {
    const next = istFormatter.format(new Date());
    if (next !== currentTimeIST) {
      currentTimeIST = next;
      callback();
    }
  };
  update();
  const id = window.setInterval(update, 1000);
  return () => window.clearInterval(id);
}

function getClockSnapshot() {
  return currentTimeIST;
}

function getClockServerSnapshot() {
  return "--:--:--";
}

export function Header() {
  const { scrollTo } = useSmoothScroll();
  const timeIST = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track currently visible section for floating pill layoutId highlight
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const handleScrollTop = () => {
      if (window.scrollY < 260) setActiveId("");
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", handleScrollTop);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (href: string, id?: string) => {
    setMobileOpen(false);
    if (id) setActiveId(id);
    if (href === "#top") setActiveId("");
    scrollTo(href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0b0b0e]/70 px-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#top");
          }}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Jaspreet Singh Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-mono text-[10px] font-medium tracking-wider text-zinc-100 transition-colors group-hover:border-[#c8ff3d] group-hover:text-[#c8ff3d]">
            {DEVELOPER_PROFILE.shortName}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight text-zinc-100 sm:inline">
            Jaspreet
          </span>
        </a>

        {/* Desktop Floating Glass Nav Links with layoutId Active Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.id);
                }}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex items-baseline gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-[#0a0a0a]"
                    : "text-zinc-400 hover:text-[#f4f4f5]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-[#c8ff3d]"
                  />
                )}
                <span
                  className={`relative z-10 text-[9px] ${
                    isActive ? "text-[#0a0a0a]/70" : "text-zinc-600"
                  }`}
                >
                  {item.index}
                </span>
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Side: Live IST Clock + Subtle Resume Download CTA */}
        <div className="hidden items-center gap-3.5 md:flex">
          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400 xl:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="tabular-nums text-zinc-300">{timeIST} IST</span>
          </div>

          <a
            href="/resume.pdf"
            download="Jaspreet_Singh_Resume.pdf"
            type="application/pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-100 transition-colors hover:border-[#c8ff3d]/70 hover:bg-[#c8ff3d]/10 hover:text-[#c8ff3d]"
          >
            <Download className="h-3 w-3" />
            Resume
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="/resume.pdf"
            download="Jaspreet_Singh_Resume.pdf"
            type="application/pdf"
            aria-label="Download Resume"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-200 transition-colors hover:border-[#c8ff3d] hover:text-[#c8ff3d]"
          >
            <Download className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-100 transition-colors hover:border-[#c8ff3d] hover:text-[#c8ff3d]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1280px] rounded-2xl border border-white/10 bg-[#0b0b0e]/95 px-5 pb-5 pt-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available · CHD / Remote
              </span>
              <span className="tabular-nums text-zinc-200">{timeIST} IST</span>
            </div>
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href, item.id);
                      }}
                      className={`flex items-center justify-between rounded-lg px-2 py-2.5 font-display text-lg transition-colors ${
                        isActive
                          ? "bg-[#c8ff3d]/10 text-[#c8ff3d]"
                          : "text-zinc-100 hover:text-[#c8ff3d]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.index}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="/resume.pdf"
              download="Jaspreet_Singh_Resume.pdf"
              type="application/pdf"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#c8ff3d] px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
