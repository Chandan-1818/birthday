"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { REASONS_CONTENT } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function ReasonsScene() {
  const prefersReducedMotion = useReducedMotion();
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const revealReason = (id: number) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const revealAll = () => {
    setRevealedIds(REASONS_CONTENT.items.map((item) => item.id));
  };

  const allRevealed = revealedIds.length === REASONS_CONTENT.items.length;

  return (
    <section
      id="reasons"
      aria-label="Little things I love about you"
      className="relative px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={REASONS_CONTENT.eyebrow}
          heading={REASONS_CONTENT.heading}
          subtitle={REASONS_CONTENT.subtitle}
        />

        {/* Progress counter and Open all control */}
        <Reveal
          delay={0.12}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <span
            aria-live="polite"
            className="rounded-full border border-[#E8D5B7]/25 bg-[#28151D]/75 px-4 py-1.5 text-xs tracking-[0.18em] text-[#E8D5B7]"
          >
            {revealedIds.length} of {REASONS_CONTENT.items.length} notes opened
          </span>
          {!allRevealed && (
            <button
              type="button"
              onClick={revealAll}
              className="cursor-pointer rounded-full border border-[#B77C85]/35 bg-[#28151D]/45 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#E8D5B7] transition-colors hover:border-[#E8D5B7]/60 hover:bg-[#3A2029]"
            >
              Open all
            </button>
          )}
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS_CONTENT.items.map((item, idx) => {
            const isOpen = revealedIds.includes(item.id);
            return (
              <Reveal key={item.id} delay={idx * 0.04} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => revealReason(item.id)}
                  aria-expanded={isOpen}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className={`relative flex h-full min-h-[196px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 ${
                    isOpen
                      ? "border-[#E8D5B7]/45 bg-gradient-to-br from-[#3A2029]/95 to-[#28151D]/95 shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                      : "border-[#E8D5B7]/15 bg-[#28151D]/55 hover:border-[#E8D5B7]/35"
                  }`}
                >
                  {/* Top row: note label and seal indicator */}
                  <div className="flex w-full items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B77C85]">
                      {item.label}
                    </span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? "border-[#E8D5B7]/50 bg-[#E8D5B7]/15 text-[#E8D5B7]"
                          : "border-[#B77C85]/35 bg-[#100B0D]/40 text-[#B77C85]"
                      }`}
                    >
                      {isOpen ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>

                  {/* Revealed keepsake message or sealed prompt */}
                  {isOpen ? (
                    <motion.p
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="mt-4 font-serif text-lg leading-relaxed text-[#F6EDE5] sm:text-[19px]"
                    >
                      {item.message}
                    </motion.p>
                  ) : (
                    <div className="mt-6 flex flex-col gap-1">
                      <p className="font-serif text-xl italic text-[#E8D5B7]/85">
                        Tap to open
                      </p>
                      <span className="h-px w-10 bg-[#B77C85]/40" />
                    </div>
                  )}
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
