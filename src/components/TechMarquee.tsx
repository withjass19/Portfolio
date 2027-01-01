"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { MARQUEE_ITEMS } from "@/data/portfolio";

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function TechMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.2], {
    clamp: false,
  });

  const directionFactor = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * 2.1 * (delta / 1000);

    if (velocityFactor.get() < -0.1) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0.1) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(velocityFactor.get()), 4);
    baseX.set(baseX.get() - moveBy);
  });

  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Core technology stack marquee"
      className="relative overflow-hidden border-y border-white/10 bg-[#0d0d0d] py-5 sm:py-6"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent sm:w-28"
      />

      <motion.div
        style={{ x }}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="font-display text-xl font-medium tracking-[-0.02em] text-zinc-200 transition-colors hover:text-[#c8ff3d] sm:text-3xl">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="mx-6 h-1.5 w-1.5 rounded-full bg-[#c8ff3d]/70 sm:mx-9"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
