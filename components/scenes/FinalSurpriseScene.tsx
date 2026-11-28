"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { FINAL_SURPRISE_CONTENT } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

export function FinalSurpriseScene() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="final-surprise"
      aria-label="Final surprise"
      className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-36"
    >
      {/* Warm luminous finale glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(183, 124, 133, 0.16) 0%, rgba(58, 32, 41, 0.42) 38%, rgba(16, 11, 13, 0.98) 78%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Soft heart glow emblem */}
        <Reveal delay={0.05}>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: [1, 1.08, 1],
                    opacity: [0.85, 1, 0.85],
                  }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="mb-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8D5B7]/35 bg-[#28151D]/80 shadow-[0_0_50px_rgba(183,124,133,0.4)]"
          >
            <Heart className="h-6 w-6 fill-[#B77C85]/60 text-[#E8D5B7]" />
          </motion.div>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="font-serif text-2xl italic text-[#E8D5B7] sm:text-3xl">
            {FINAL_SURPRISE_CONTENT.lead}
          </p>
        </Reveal>

        {/* Subtle pause indicator */}
        <Reveal delay={0.45}>
          <span
            aria-hidden="true"
            className="my-7 block h-8 w-px bg-gradient-to-b from-transparent via-[#E8D5B7]/50 to-transparent"
          />
        </Reveal>

        <Reveal delay={0.65}>
          <h2 className="font-serif text-3xl font-normal leading-[1.2] text-[#F6EDE5] sm:text-5xl">
            {FINAL_SURPRISE_CONTENT.revealLine}
          </h2>
        </Reveal>

        <Reveal delay={0.85}>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#B9A7A6] sm:text-lg">
            {FINAL_SURPRISE_CONTENT.followLine}
          </p>
        </Reveal>

        <Reveal delay={1.0}>
          <p className="mt-12 bg-gradient-to-r from-[#F6EDE5] via-[#E8D5B7] to-[#F6EDE5] bg-clip-text font-serif text-3xl font-medium text-transparent sm:text-5xl">
            {FINAL_SURPRISE_CONTENT.birthdayWish}
          </p>
        </Reveal>

        <Reveal delay={1.15}>
          <p className="mt-4 font-hand text-3xl text-[#E8D5B7] sm:text-4xl">
            {FINAL_SURPRISE_CONTENT.signOff}
          </p>
        </Reveal>

        {/* Closing keepsake footer */}
        <Reveal delay={1.25} className="mt-20 w-full border-t border-[#E8D5B7]/15 pt-8">
          <p className="font-serif text-base italic text-[#F6EDE5]/85 sm:text-lg">
            {FINAL_SURPRISE_CONTENT.footerDate}
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.26em] text-[#B9A7A6]/80">
            {FINAL_SURPRISE_CONTENT.footerTag}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
