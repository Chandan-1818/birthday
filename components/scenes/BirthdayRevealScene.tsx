"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BIRTHDAY_REVEAL_CONTENT } from "@/data/content";
import { Reveal } from "@/components/MotionPrimitives";

const CONFETTI_FLECKS = [
  { id: 1, left: "12%", top: "18%", delay: 0.2, duration: 6.5, size: 6 },
  { id: 2, left: "24%", top: "30%", delay: 1.1, duration: 7.2, size: 4 },
  { id: 3, left: "38%", top: "14%", delay: 0.6, duration: 5.8, size: 5 },
  { id: 4, left: "54%", top: "22%", delay: 1.7, duration: 6.9, size: 4 },
  { id: 5, left: "68%", top: "16%", delay: 0.4, duration: 7.4, size: 6 },
  { id: 6, left: "81%", top: "28%", delay: 1.4, duration: 6.2, size: 5 },
  { id: 7, left: "88%", top: "52%", delay: 0.9, duration: 7.0, size: 4 },
  { id: 8, left: "16%", top: "62%", delay: 2.0, duration: 6.6, size: 5 },
  { id: 9, left: "76%", top: "70%", delay: 1.3, duration: 7.5, size: 4 },
  { id: 10, left: "29%", top: "78%", delay: 0.7, duration: 6.1, size: 5 },
];

export function BirthdayRevealScene() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="birthday-reveal"
      aria-label="Birthday celebration"
      className="relative flex min-h-[88svh] items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Champagne & deep burgundy spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(232, 213, 183, 0.14) 0%, rgba(58, 32, 41, 0.55) 36%, rgba(16, 11, 13, 0.96) 76%)",
        }}
      />

      {/* Subtle golden flecks */}
      {!prefersReducedMotion &&
        CONFETTI_FLECKS.map((fleck) => (
          <motion.span
            key={fleck.id}
            aria-hidden="true"
            className="pointer-events-none absolute rotate-45 rounded-[1px] bg-[#E8D5B7]"
            style={{
              left: fleck.left,
              top: fleck.top,
              width: fleck.size,
              height: fleck.size * 1.4,
              boxShadow: "0 0 10px rgba(232, 213, 183, 0.35)",
            }}
            animate={{
              y: [-10, 14, -10],
              opacity: [0.15, 0.48, 0.15],
              rotate: [25, 70, 25],
            }}
            transition={{
              duration: fleck.duration,
              delay: fleck.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal delay={0.04}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-[#B77C85]">
            {BIRTHDAY_REVEAL_CONTENT.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <span className="inline-block rounded-full border border-[#E8D5B7]/35 bg-[#28151D]/70 px-5 py-1.5 text-xs font-medium tracking-[0.35em] text-[#E8D5B7] backdrop-blur-sm">
            {BIRTHDAY_REVEAL_CONTENT.dateLabel}
          </span>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.42em] text-[#B77C85] sm:text-sm">
            {BIRTHDAY_REVEAL_CONTENT.greeting}
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight sm:text-7xl md:text-8xl">
            <span className="bg-gradient-to-b from-[#F6EDE5] via-[#E8D5B7] to-[#B77C85] bg-clip-text text-transparent">
              CHINNUMMA
            </span>{" "}
            <span
              aria-hidden="true"
              className="inline-block text-[#B77C85] drop-shadow-[0_0_20px_rgba(183,124,133,0.45)]"
            >
              ❤️
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.58}>
          <p className="mt-7 font-serif text-2xl italic text-[#F6EDE5] sm:text-3xl">
            {BIRTHDAY_REVEAL_CONTENT.subline}
          </p>
        </Reveal>

        <Reveal delay={0.74}>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#B9A7A6] sm:text-base">
            {BIRTHDAY_REVEAL_CONTENT.closingLine}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
