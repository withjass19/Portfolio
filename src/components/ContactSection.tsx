"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const [serverStatus, setServerStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerStatus("idle");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        setServerStatus("error");
        setServerMessage(
          payload?.error ||
            "Could not send your message right now. Please try again shortly."
        );
        return;
      }

      setServerStatus("success");
      setServerMessage(
        "Message delivered! Thanks for reaching out — I'll get back to you shortly."
      );
      reset();
    } catch {
      setServerStatus("error");
      setServerMessage(
        "Network error while sending your message. Please check your connection and try again."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial CTA & Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                <span className="text-[#c8ff3d]">(04)</span>&nbsp;Get in Touch
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
                Let&apos;s build something meaningful
                <span className="text-[#c8ff3d]">.</span>
              </h2>
              <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {DEVELOPER_PROFILE.availabilityDetail} Drop a quick note about
                a role, internship, or project idea — every message lands
                straight in my inbox.
              </p>
            </div>

            <div className="mt-10 space-y-3 border-t border-white/10 pt-8">
              <a
                href={DEVELOPER_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-white/10 bg-[#111111] px-4 py-3.5 transition-colors hover:border-[#c8ff3d]/60"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#c8ff3d]" />
                  <span className="font-mono text-xs text-zinc-200">
                    github.com/withjass19
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff3d]" />
              </a>

              <a
                href={DEVELOPER_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-white/10 bg-[#111111] px-4 py-3.5 transition-colors hover:border-[#c8ff3d]/60"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#c8ff3d]" />
                  <span className="font-mono text-xs text-zinc-200">
                    linkedin.com/in/jaspreet-s-2227a6226
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff3d]" />
              </a>

              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#111111] px-4 py-3.5">
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#c8ff3d]" />
                  <span className="font-mono text-xs text-zinc-300">
                    {DEVELOPER_PROFILE.links.emailDisplay}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  Direct
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Name <span className="text-[#c8ff3d]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                    className="w-full rounded-md border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#c8ff3d] focus:outline-none disabled:opacity-60"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      role="alert"
                      className="mt-1.5 font-mono text-[11px] text-rose-400"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Email <span className="text-[#c8ff3d]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                    className="w-full rounded-md border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#c8ff3d] focus:outline-none disabled:opacity-60"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-1.5 font-mono text-[11px] text-rose-400"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject / Role */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                >
                  Subject / Role <span className="text-[#c8ff3d]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="e.g. Junior MERN Developer Role — Chandigarh / Remote"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  {...register("subject")}
                  className="w-full rounded-md border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#c8ff3d] focus:outline-none disabled:opacity-60"
                />
                {errors.subject && (
                  <p
                    id="subject-error"
                    role="alert"
                    className="mt-1.5 font-mono text-[11px] text-rose-400"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                >
                  Message <span className="text-[#c8ff3d]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share a quick overview of the role, team, or project timeline..."
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  {...register("message")}
                  className="w-full resize-none rounded-md border border-white/10 bg-[#0a0a0a] px-4 py-3 text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#c8ff3d] focus:outline-none disabled:opacity-60"
                />
                {errors.message && (
                  <p
                    id="message-error"
                    role="alert"
                    className="mt-1.5 font-mono text-[11px] text-rose-400"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Server Feedback Alert */}
              <AnimatePresence mode="wait">
                {serverStatus !== "idle" && (
                  <motion.div
                    key={serverStatus}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-3 rounded-md border px-4 py-3 text-sm ${
                      serverStatus === "success"
                        ? "border-[#c8ff3d]/40 bg-[#c8ff3d]/10 text-[#e4ff9e]"
                        : "border-rose-500/40 bg-rose-500/10 text-rose-200"
                    }`}
                  >
                    {serverStatus === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff3d]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span>{serverMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c8ff3d] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                <span className="font-mono text-[11px] text-zinc-500">
                  Powered by Resend · Instant email delivery
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
