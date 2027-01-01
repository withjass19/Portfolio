"use client";

import { motion } from "framer-motion";

interface MaskedHeadingProps {
  lines: string[];
  className?: string;
  accentDot?: boolean;
  as?: "h1" | "h2" | "h3";
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function MaskedHeading({
  lines,
  className = "",
  accentDot = false,
  as = "h2",
}: MaskedHeadingProps) {
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, idx) => {
        const isLast = idx === lines.length - 1;
        return (
          <span key={line} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block will-change-transform"
              initial={{ y: "105%", opacity: 0.01 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.78,
                delay: idx * 0.09,
                ease: EASE,
              }}
            >
              {line}
              {accentDot && isLast && (
                <span className="text-[#c8ff3d]">.</span>
              )}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
