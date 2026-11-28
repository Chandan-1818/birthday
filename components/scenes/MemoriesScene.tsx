"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { MEMORIES_CONTENT, type PhotoItem } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

function getCardSpanClass(hint: PhotoItem["layoutHint"], index: number): string {
  if (hint === "landscape") {
    return "md:col-span-8 md:col-start-3";
  }
  if (hint === "tall") {
    return "md:col-span-5 md:col-start-2";
  }
  if (hint === "feature") {
    return index % 2 === 0 ? "md:col-span-6" : "md:col-span-6 md:mt-12";
  }
  return index % 2 === 0 ? "md:col-span-5 md:col-start-2" : "md:col-span-5 md:mt-14";
}

function getAspectClass(photo: PhotoItem): string {
  if (photo.layoutHint === "landscape") return "aspect-[4/3]";
  if (photo.layoutHint === "tall") return "aspect-[9/16]";
  if (photo.width / photo.height < 0.7) return "aspect-[2/3]";
  return "aspect-[3/4]";
}

export function MemoriesScene() {
  const prefersReducedMotion = useReducedMotion();
  const photos = MEMORIES_CONTENT.photos;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="memories"
      aria-label="Our memories"
      className="relative px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={MEMORIES_CONTENT.eyebrow}
          heading={MEMORIES_CONTENT.heading}
          subtitle={MEMORIES_CONTENT.subtitle}
        />

        {/* Editorial asymmetric photo story */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-14">
          {photos.map((photo, index) => (
            <Reveal
              key={photo.id}
              delay={Math.min(index * 0.05, 0.2)}
              className={getCardSpanClass(photo.layoutHint, index)}
            >
              <motion.button
                type="button"
                onClick={() => setActiveIndex(index)}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                aria-label={`View memory: ${photo.caption}`}
                className="group block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B7]/70"
              >
                <div className="relative overflow-hidden rounded-xl border border-[#E8D5B7]/15 bg-[#28151D]/60 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-colors duration-500 group-hover:border-[#E8D5B7]/35 sm:p-3">
                  <div
                    className={`relative w-full overflow-hidden rounded-lg bg-[#100B0D] ${getAspectClass(
                      photo
                    )}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        photo.layoutHint === "landscape"
                          ? "(max-width: 768px) 92vw, 720px"
                          : "(max-width: 768px) 92vw, 480px"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{
                        objectPosition: photo.objectPosition ?? "50% 30%",
                      }}
                    />

                    {/* Subtle dark vignette at bottom */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100B0D]/60 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                    />

                    <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F6EDE5]/25 bg-[#100B0D]/60 text-[#F6EDE5] opacity-80 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 px-1.5 pt-3.5 pb-1">
                    <p className="font-serif text-lg leading-snug text-[#F6EDE5] sm:text-xl">
                      {photo.caption}
                    </p>
                    {photo.note && (
                      <span className="shrink-0 text-[10px] uppercase tracking-[0.22em] text-[#B77C85]">
                        {photo.note}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-screen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#100B0D]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8D5B7]/25 bg-[#28151D]/85 text-[#F6EDE5] transition-colors hover:border-[#E8D5B7]/60 sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col items-center"
            >
              <div className="relative h-[68svh] w-full sm:h-[75svh]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-4 flex w-full max-w-xl flex-col items-center gap-4 text-center">
                <p className="font-serif text-xl text-[#F6EDE5] sm:text-2xl">
                  {activePhoto.caption}
                </p>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8D5B7]/25 bg-[#28151D]/80 text-[#E8D5B7] transition-colors hover:border-[#E8D5B7]/60"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="text-xs tracking-[0.22em] text-[#B9A7A6]">
                    {activeIndex + 1} / {photos.length}
                  </span>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E8D5B7]/25 bg-[#28151D]/80 text-[#E8D5B7] transition-colors hover:border-[#E8D5B7]/60"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
