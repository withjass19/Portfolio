"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

interface CopyEmailPillProps {
  variant?: "card" | "pill";
}

export function CopyEmailPill({ variant = "pill" }: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const emailText = DEVELOPER_PROFILE.links.emailDisplay;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = emailText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
    } catch {
      // Fallback: silently continue to show feedback only on success
      return;
    }

    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {variant === "card" ? (
        <motion.button
          type="button"
          onClick={handleCopy}
          whileTap={{ scale: 0.98 }}
          aria-label="Copy email address"
          className="group flex w-full items-center justify-between rounded-lg border border-white/10 bg-[#111111] px-4 py-3.5 text-left transition-colors hover:border-[#c8ff3d]/60"
        >
          <span className="flex min-w-0 items-center gap-3">
            <Mail className="h-4 w-4 shrink-0 text-[#c8ff3d]" />
            <span className="truncate font-mono text-xs text-zinc-200">
              {emailText}
            </span>
          </span>
          <span className="ml-3 flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 transition-colors group-hover:text-[#c8ff3d]">
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </span>
        </motion.button>
      ) : (
        <motion.button
          type="button"
          onClick={handleCopy}
          whileTap={{ scale: 0.97 }}
          aria-label="Copy email address"
          className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[11px] text-zinc-300 backdrop-blur-md transition-colors hover:border-[#c8ff3d]/60 hover:text-zinc-100"
        >
          <Mail className="h-3.5 w-3.5 text-[#c8ff3d]" />
          <span>{emailText}</span>
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-[#c8ff3d]" />
          )}
        </motion.button>
      )}

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#0d120f]/95 px-5 py-2.5 font-mono text-xs text-emerald-200 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
              <Check className="h-3 w-3" />
            </span>
            <span>Email copied!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
