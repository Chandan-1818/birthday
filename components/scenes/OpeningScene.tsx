"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { OPENING_CONTENT } from "@/data/content";

interface OpeningSceneProps {
  onOpen: () => void;
}

export function OpeningScene({ onOpen }: OpeningSceneProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Opening surprise"
      initial={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-30 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#100B0D] px-6 py-12 text-center"
    >
      {/* Soft radial burgundy and champagne ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(58, 32, 41, 0.62) 0%, rgba(40, 21, 29, 0.42) 38%, rgba(16, 11, 13, 0.98) 78%)",
        }}
      />

      {/* Animated subtle halo behind center text */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.35, 0.55, 0.35],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#B77C85]/20 blur-[90px] sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#E8D5B7]/20 bg-[#28151D]/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E8D5B7]/85 backdrop-blur-sm"
        >
          <Sparkles className="h-3 w-3 text-[#B77C85]" />
          <span>29 November</span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-normal leading-[1.15] tracking-tight text-[#F6EDE5] sm:text-6xl"
        >
          {OPENING_CONTENT.headline}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-6 max-w-md text-base leading-relaxed text-[#B9A7A6] sm:text-lg"
        >
          {OPENING_CONTENT.subtitle}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-4 font-hand text-2xl text-[#E8D5B7] sm:text-3xl"
        >
          {OPENING_CONTENT.signature}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onOpen}
            className="group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-[#E8D5B7]/45 bg-[#28151D]/85 px-8 py-4 text-sm font-medium uppercase tracking-[0.22em] text-[#F6EDE5] shadow-[0_0_35px_rgba(232,213,183,0.16)] transition-all duration-500 hover:scale-[1.03] hover:border-[#E8D5B7] hover:bg-[#3A2029] hover:shadow-[0_0_48px_rgba(232,213,183,0.3)] active:scale-[0.98]"
          >
            <span className="relative z-10">{OPENING_CONTENT.ctaLabel}</span>
            <span
              aria-hidden="true"
              className="relative z-10 inline-block h-1.5 w-1.5 rounded-full bg-[#E8D5B7] transition-transform duration-300 group-hover:scale-125"
            />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
