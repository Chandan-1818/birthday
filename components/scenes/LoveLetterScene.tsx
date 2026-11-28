"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";
import { LOVE_LETTER_CONTENT } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function LoveLetterScene() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="love-letter"
      aria-label="Love letter"
      className="relative px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow={LOVE_LETTER_CONTENT.eyebrow}
          heading={LOVE_LETTER_CONTENT.heading}
        />

        <div className="mt-14">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <Reveal key="closed-envelope" delay={0.1}>
                <motion.button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  aria-label="Open love letter"
                  className="group relative mx-auto block w-full max-w-lg cursor-pointer overflow-hidden rounded-2xl border border-[#E8D5B7]/30 bg-gradient-to-br from-[#3A2029] via-[#28151D] to-[#1A0E13] p-8 text-center shadow-[0_30px_70px_rgba(0,0,0,0.65)] transition-colors duration-500 hover:border-[#E8D5B7]/55 sm:p-12"
                >
                  {/* Envelope flap lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-30"
                    style={{
                      background:
                        "linear-gradient(155deg, transparent 49%, rgba(232,213,183,0.4) 50%, transparent 51%), linear-gradient(205deg, transparent 49%, rgba(232,213,183,0.4) 50%, transparent 51%)",
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center py-6">
                    {/* Wax seal */}
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E8D5B7]/45 bg-[#52212E] text-[#E8D5B7] shadow-[0_0_30px_rgba(183,124,133,0.35)] transition-transform duration-500 group-hover:scale-110">
                      <Heart className="h-6 w-6 fill-[#B77C85]/50 text-[#E8D5B7]" />
                    </span>

                    <p className="mt-7 font-serif text-2xl text-[#F6EDE5] sm:text-3xl">
                      For Chinnumma
                    </p>
                    <p className="mt-2 font-hand text-xl text-[#E8D5B7]/90">
                      From Muddumma
                    </p>

                    <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E8D5B7]/30 bg-[#100B0D]/45 px-5 py-2 text-xs uppercase tracking-[0.24em] text-[#E8D5B7] transition-colors group-hover:border-[#E8D5B7]/60">
                      <MailOpen className="h-3.5 w-3.5" />
                      <span>{LOVE_LETTER_CONTENT.envelopePrompt}</span>
                    </span>
                  </div>
                </motion.button>
              </Reveal>
            ) : (
              <motion.article
                key="opened-letter"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="paper-texture relative mx-auto max-w-2xl rounded-xl border border-[#E8D5B7]/40 px-6 py-10 text-[#28151D] shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:px-12 sm:py-14"
              >
                {/* Decorative top accent */}
                <div className="mb-8 flex items-center justify-between border-b border-[#3A2029]/15 pb-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#3A2029]/70">
                    29 November
                  </span>
                  <Heart className="h-4 w-4 text-[#B77C85]" />
                </div>

                <p className="font-hand text-3xl font-semibold text-[#28151D] sm:text-4xl">
                  {LOVE_LETTER_CONTENT.salutation}
                </p>

                <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-[#28151D]/90 sm:text-base">
                  {LOVE_LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: Math.min(0.08 * index, 0.55),
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="mt-10 flex flex-wrap items-end justify-between gap-4"
                >
                  <p className="font-hand text-3xl font-semibold text-[#3A2029] sm:text-4xl">
                    {LOVE_LETTER_CONTENT.signature}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer text-xs uppercase tracking-[0.2em] text-[#3A2029]/60 underline decoration-[#3A2029]/25 underline-offset-4 transition-colors hover:text-[#3A2029]"
                  >
                    Fold letter
                  </button>
                </motion.div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
