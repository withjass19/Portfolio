"use client";

import { type MouseEvent, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSocketdotio,
} from "react-icons/si";
import type { IconType } from "react-icons";

interface FloatingBadge {
  name: string;
  Icon: IconType;
  iconColor: string;
  positionClass: string;
  floatOffset: number;
  duration: number;
  delay: number;
  parallaxX: number;
  parallaxY: number;
}

const FLOATING_BADGES: FloatingBadge[] = [
  {
    name: "React",
    Icon: SiReact,
    iconColor: "#61DAFB",
    positionClass: "-left-5 top-8 sm:-left-7 sm:top-10",
    floatOffset: -8,
    duration: 4.6,
    delay: 0,
    parallaxX: -22,
    parallaxY: -16,
  },
  {
    name: "Next.js",
    Icon: SiNextdotjs,
    iconColor: "#F4F4F5",
    positionClass: "-right-4 -top-4 sm:-right-6 sm:-top-5",
    floatOffset: 7,
    duration: 5.2,
    delay: 0.4,
    parallaxX: 26,
    parallaxY: -18,
  },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    iconColor: "#68A063",
    positionClass: "-left-6 bottom-24 sm:-left-8 sm:bottom-28",
    floatOffset: -7,
    duration: 5.0,
    delay: 0.8,
    parallaxX: -18,
    parallaxY: 16,
  },
  {
    name: "MongoDB",
    Icon: SiMongodb,
    iconColor: "#47A248",
    positionClass: "-right-5 bottom-16 sm:-right-7 sm:bottom-20",
    floatOffset: 8,
    duration: 4.4,
    delay: 0.25,
    parallaxX: 22,
    parallaxY: 20,
  },
  {
    name: "Socket.io",
    Icon: SiSocketdotio,
    iconColor: "#E4E4E7",
    positionClass: "left-1/2 -bottom-5 -translate-x-1/2",
    floatOffset: -6,
    duration: 5.5,
    delay: 0.6,
    parallaxX: 12,
    parallaxY: 14,
  },
];

function OrbitBadge({
  badge,
  smoothX,
  smoothY,
}: {
  badge: FloatingBadge;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smoothX, [-0.5, 0.5], [-badge.parallaxX, badge.parallaxX]);
  const y = useTransform(smoothY, [-0.5, 0.5], [-badge.parallaxY, badge.parallaxY]);
  const Icon = badge.Icon;

  return (
    <motion.div
      style={{ x, y }}
      className={`pointer-events-none absolute z-20 hidden sm:block ${badge.positionClass}`}
    >
      <motion.div
        animate={{ y: [0, badge.floatOffset, 0] }}
        transition={{
          duration: badge.duration,
          delay: badge.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0d0d10]/85 px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl will-change-transform"
      >
        <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: badge.iconColor }} />
        <span className="font-mono text-[10px] tracking-[0.06em] text-zinc-200">
          {badge.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Normalized mouse coordinates (-0.5 to 0.5) for 3D tilt & badge parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Pixel coordinates inside card for spotlight border & frosted glow
  const spotX = useMotionValue(220);
  const spotY = useMotionValue(180);
  const spotOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 26, mass: 0.55 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothSpotOpacity = useSpring(spotOpacity, {
    stiffness: 260,
    damping: 30,
  });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);

  const innerSpotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}px ${spotY}px, rgba(200, 255, 61, 0.08), rgba(139, 92, 246, 0.05) 42%, transparent 72%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(52, 211, 153, 0.55), rgba(167, 139, 250, 0.35) 35%, rgba(255, 255, 255, 0.08) 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    mouseX.set(px / rect.width - 0.5);
    mouseY.set(py / rect.height - 0.5);
    spotX.set(px);
    spotY.set(py);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
      className="relative mx-auto w-full max-w-[490px] px-0 sm:px-6 lg:ml-auto lg:mr-0 lg:px-4"
    >
      {/* Ambient Radial Aurora Glow Blobs (muted violet + emerald + champagne gold) */}
      <div aria-hidden="true" className="pointer-events-none absolute -inset-12 -z-10">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-violet-500/50 opacity-20 blur-3xl" />
        <div className="absolute bottom-2 left-2 h-60 w-60 rounded-full bg-emerald-400/50 opacity-20 blur-3xl" />
        <div className="absolute right-12 bottom-6 h-40 w-40 rounded-full bg-amber-200/45 opacity-20 blur-3xl" />
      </div>

      {/* Subtle architectural orbit ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[112%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.07] sm:block"
      />

      {/* Interactive Tilt Stage */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative [perspective:1200px]"
      >
        {/* Floating Orbiting Tech Badges (Desktop & Tablet) */}
        {FLOATING_BADGES.map((badge) => (
          <OrbitBadge
            key={badge.name}
            badge={badge}
            smoothX={smoothX}
            smoothY={smoothY}
          />
        ))}

        {/* 3D Tilt Glassmorphic Developer Card */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative rounded-2xl p-[1px] will-change-transform"
        >
          {/* Base hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10"
          />

          {/* Mouse-tracking spotlight border layer */}
          <motion.div
            aria-hidden="true"
            style={{
              background: borderSpotlight,
              opacity: smoothSpotOpacity,
            }}
            className="pointer-events-none absolute inset-0 rounded-2xl"
          />

          {/* Frosted Glass Card Surface */}
          <div className="relative overflow-hidden rounded-2xl bg-[#0b0b0f]/80 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
            {/* Inner translucent sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white/[0.03]"
            />

            {/* Mouse-tracking inner radial spotlight */}
            <motion.div
              aria-hidden="true"
              style={{
                background: innerSpotlight,
                opacity: smoothSpotOpacity,
              }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Top Bar: macOS Dots + Filename */}
            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/75" />
              </div>
              <span className="font-mono text-[11px] tracking-[0.06em] text-zinc-400">
                jaspreet.config.ts
              </span>
              <span className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber-200/85">
                TS
              </span>
            </div>

            {/* Syntax-Highlighted Config Code Snippet */}
            <div className="relative px-5 py-6 font-mono text-[12px] leading-[1.85] sm:px-6 sm:text-[13px]">
              <CodeLine num={1}>
                <span className="text-violet-300">export const</span>{" "}
                <span className="text-zinc-100">developer</span>{" "}
                <span className="text-zinc-500">=</span>{" "}
                <span className="text-zinc-400">{"{"}</span>
              </CodeLine>
              <CodeLine num={2}>
                <span className="pl-4 text-zinc-400">name</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-emerald-300">&quot;Jaspreet Singh&quot;</span>
                <span className="text-zinc-500">,</span>
              </CodeLine>
              <CodeLine num={3}>
                <span className="pl-4 text-zinc-400">role</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-emerald-300">&quot;MERN Full Stack&quot;</span>
                <span className="text-zinc-500">,</span>
              </CodeLine>
              <CodeLine num={4}>
                <span className="pl-4 text-zinc-400">location</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-emerald-300">&quot;Chandigarh, IN&quot;</span>
                <span className="text-zinc-500">,</span>
              </CodeLine>
              <CodeLine num={5}>
                <span className="pl-4 text-zinc-400">methodology</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-amber-200">&quot;Agile&quot;</span>
                <span className="text-zinc-500">,</span>
              </CodeLine>
              <CodeLine num={6}>
                <span className="pl-4 text-zinc-400">projects</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="text-zinc-400">[</span>
                <span className="text-sky-300">&quot;ReRead&quot;</span>
                <span className="text-zinc-500">,</span>{" "}
                <span className="text-sky-300">&quot;Choice Tailor&quot;</span>
                <span className="text-zinc-400">]</span>
                <span className="text-zinc-500">,</span>
              </CodeLine>
              <CodeLine num={7}>
                <span className="inline-flex items-center pl-4">
                  <span className="text-zinc-400">status</span>
                  <span className="text-zinc-500">:</span>&nbsp;
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] leading-none text-emerald-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    &quot;Open to Work&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                </span>
              </CodeLine>
              <CodeLine num={8}>
                <span className="text-zinc-400">{"}"}</span>{" "}
                <span className="text-violet-300">as const</span>
                <span className="text-zinc-500">;</span>
              </CodeLine>
            </div>

            {/* Bottom Mini-Stats Strip */}
            <div className="relative grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-white/[0.02]">
              <div className="px-3 py-3.5 text-center sm:px-4">
                <span className="block font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                  2 Live Apps
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  Shipped
                </span>
              </div>
              <div className="px-3 py-3.5 text-center sm:px-4">
                <span className="block font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                  MERN + Next.js
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  Core Stack
                </span>
              </div>
              <div className="px-3 py-3.5 text-center sm:px-4">
                <span className="block font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                  Agile Workflow
                </span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-zinc-500">
                  Sprints
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Clean Mobile Tech Badge Strip (replaces floating edges on small screens) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:hidden">
        {FLOATING_BADGES.map(({ name, Icon, iconColor }) => (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md"
          >
            <Icon className="h-3 w-3" style={{ color: iconColor }} />
            {name}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function CodeLine({
  num,
  children,
}: {
  num: number;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="w-4 shrink-0 select-none text-right text-[11px] tabular-nums text-zinc-600"
      >
        {num}
      </span>
      <div className="min-w-0 flex-1 whitespace-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
    </div>
  );
}
