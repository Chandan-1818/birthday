"use client";

import { TIMELINE_CONTENT } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function TimelineScene() {
  return (
    <section
      id="our-story"
      aria-label="Our story"
      className="relative px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow={TIMELINE_CONTENT.eyebrow}
          heading={TIMELINE_CONTENT.heading}
        />

        <div className="relative mt-16 pl-7 sm:pl-10">
          {/* Glowing vertical champagne-rose thread */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-transparent via-[#E8D5B7]/45 to-transparent sm:left-3.5"
          />

          <div className="space-y-10 sm:space-y-12">
            {TIMELINE_CONTENT.entries.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.08} className="relative">
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[23px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#E8D5B7]/70 bg-[#28151D] shadow-[0_0_16px_rgba(232,213,183,0.45)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8D5B7]" />
                </span>

                <div className="rounded-2xl border border-[#E8D5B7]/12 bg-[#28151D]/45 p-6 backdrop-blur-xs transition-colors duration-300 hover:border-[#E8D5B7]/28 sm:p-7">
                  <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B77C85]">
                    {entry.chapter}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#F6EDE5] sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B9A7A6] sm:text-base">
                    {entry.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
