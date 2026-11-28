"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CHILDHOOD_CONTENT } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function ChildhoodScene() {
  const prefersReducedMotion = useReducedMotion();
  const [photoOne, photoTwo] = CHILDHOOD_CONTENT.photos;

  return (
    <section
      id="childhood"
      aria-label="Childhood story"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Subtle nostalgic warm wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#100B0D] to-transparent"
      />

      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={CHILDHOOD_CONTENT.eyebrow}
          heading={CHILDHOOD_CONTENT.heading}
        />

        {/* Nostalgic storybook lead */}
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl text-center">
          <p className="font-serif text-xl italic text-[#E8D5B7] sm:text-2xl">
            {CHILDHOOD_CONTENT.lead}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#B9A7A6] sm:text-base">
            {CHILDHOOD_CONTENT.body}
          </p>
        </Reveal>

        {/* Two childhood keepsake frames in an asymmetric scrapbook layout */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
          {/* Childhood Photo 1 (landscape 720x565) */}
          <Reveal delay={0.15} className="md:col-span-6">
            <motion.figure
              whileHover={prefersReducedMotion ? undefined : { rotate: -0.5, y: -4 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="paper-texture relative mx-auto max-w-md rounded-sm p-3 pb-7 shadow-[0_22px_60px_rgba(0,0,0,0.65)] sm:p-4 sm:pb-8 md:-rotate-2"
            >
              {/* Subtle masking tape accent */}
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-1 bg-[#E8D5B7]/65 shadow-sm backdrop-blur-xs"
              />
              <div className="relative aspect-[720/565] w-full overflow-hidden rounded-[2px] bg-[#28151D]">
                <Image
                  src={photoOne.src}
                  alt={photoOne.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 440px"
                  className="object-cover sepia-[0.08] contrast-[1.02]"
                  style={{ objectPosition: photoOne.objectPosition }}
                  priority
                />
              </div>
              <figcaption className="mt-4 text-center font-hand text-xl text-[#3A2029] sm:text-2xl">
                {photoOne.caption}
              </figcaption>
            </motion.figure>
          </Reveal>

          {/* Childhood Photo 2 (portrait 737x1188) */}
          <Reveal delay={0.28} className="md:col-span-6">
            <motion.figure
              whileHover={prefersReducedMotion ? undefined : { rotate: 0.5, y: -4 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="paper-texture relative mx-auto max-w-[320px] rounded-sm p-3 pb-7 shadow-[0_22px_60px_rgba(0,0,0,0.65)] sm:max-w-[350px] sm:p-4 sm:pb-8 md:rotate-2"
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#E8D5B7]/65 shadow-sm backdrop-blur-xs"
              />
              <div className="relative aspect-[737/1188] w-full overflow-hidden rounded-[2px] bg-[#28151D]">
                <Image
                  src={photoTwo.src}
                  alt={photoTwo.alt}
                  fill
                  sizes="(max-width: 768px) 84vw, 350px"
                  className="object-cover sepia-[0.06] contrast-[1.02]"
                  style={{ objectPosition: photoTwo.objectPosition }}
                />
              </div>
              <figcaption className="mt-4 text-center font-hand text-xl text-[#3A2029] sm:text-2xl">
                {photoTwo.caption}
              </figcaption>
            </motion.figure>
          </Reveal>
        </div>

        {/* Storybook page-turn transition toward the Birthday Reveal */}
        <Reveal delay={0.2} className="mx-auto mt-16 max-w-xl text-center sm:mt-20">
          <div className="mx-auto mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#E8D5B7]/30" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#E8D5B7]/70">
              Turning the page
            </span>
            <span className="h-px w-12 bg-[#E8D5B7]/30" />
          </div>
          <p className="font-serif text-xl leading-relaxed text-[#F6EDE5]/95 italic sm:text-2xl">
            {CHILDHOOD_CONTENT.transitionLine}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
