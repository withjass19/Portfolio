"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export type CursorMode = "default" | "project" | "link";

function subscribePointerCapability(callback: () => void) {
  const hoverMql = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
  hoverMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    hoverMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getPointerCapabilitySnapshot() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    getServerSnapshot
  );
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }

      if (target.closest("[data-cursor='project']")) {
        setMode("project");
      } else if (
        target.closest(
          "a, button, [role='button'], input, textarea, [data-cursor='link']"
        )
      ) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isProject = mode === "project";
  const isLink = mode === "link";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: isProject ? 1 : isLink ? 0.85 : 1,
        width: isProject ? 84 : isLink ? 34 : 12,
        height: isProject ? 84 : isLink ? 34 : 12,
        backgroundColor: isProject
          ? "#c8ff3d"
          : isLink
          ? "rgba(200, 255, 61, 0.16)"
          : "#c8ff3d",
        borderWidth: isLink ? 1 : 0,
        borderColor: "rgba(200, 255, 61, 0.7)",
      }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 28,
        mass: 0.4,
      }}
    >
      <motion.span
        className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#0a0a0a]"
        animate={{
          opacity: isProject ? 1 : 0,
          scale: isProject ? 1 : 0.6,
        }}
        transition={{ duration: 0.18 }}
      >
        VIEW
      </motion.span>
    </motion.div>
  );
}
