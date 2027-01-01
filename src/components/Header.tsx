"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

const NAV_LINKS = [
  { label: "Work", href: "#work", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Stack", href: "#stack", index: "03" },
  { label: "Contact", href: "#contact", index: "04" },
];

const istFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: DEVELOPER_PROFILE.timezone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribeClock(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

function getClockSnapshot() {
  return istFormatter.format(new Date());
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#top");
          }}
          className="group flex items-center gap-3"
          aria-label="Jaspreet Singh Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] font-mono text-[11px] font-medium tracking-wider text-zinc-100 transition-colors group-hover:border-[#c8ff3d] group-hover:text-[#c8ff3d]">
            {DEVELOPER_PROFILE.shortName}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight text-zinc-100 sm:inline">
            Jaspreet Singh
          </span>
        </a>

        {/* Live IST Clock & Availability (Desktop Center) */}
        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            <span className="text-zinc-500">CHD / IN</span>
            <span className="tabular-nums text-zinc-200">{timeIST} IST</span>
          </div>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff3d] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8ff3d]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.04em] text-zinc-300">
              Open to roles
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-[#f4f4f5]"
            >
              <span className="text-[10px] text-zinc-600 transition-colors group-hover:text-[#c8ff3d]">
                {item.index}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-zinc-100 transition-colors hover:border-[#c8ff3d] hover:text-[#c8ff3d] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/10 bg-[#0a0a0a]/95 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff3d]" />
                Available · CHD / Remote
              </span>
              <span className="tabular-nums text-zinc-200">{timeIST} IST</span>
            </div>
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="flex items-center justify-between rounded-sm py-3 font-display text-xl text-zinc-100 transition-colors hover:text-[#c8ff3d]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.index}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
