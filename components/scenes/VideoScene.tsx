"use client";

import { useRef, useState } from "react";
import { Film, Play } from "lucide-react";
import { VIDEO_CONTENT } from "@/data/content";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function VideoScene() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleOverlayPlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
      setHasStarted(true);
    } catch {
      setHasStarted(true);
    }
  };

  return (
    <section
      id="video-of-us"
      aria-label="Video of us"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow={VIDEO_CONTENT.eyebrow}
          heading={VIDEO_CONTENT.heading}
          subtitle={VIDEO_CONTENT.subtitle}
        />

        <Reveal delay={0.18} className="mt-14 flex flex-col items-center">
          {/* Vertical cinematic film frame matching ved.mp4 (576x1024 -> 9:16) */}
          <div className="relative w-full max-w-[330px] rounded-2xl border border-[#E8D5B7]/25 bg-[#28151D]/75 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.75)] sm:max-w-[370px] sm:p-4">
            {/* Subtle film strip perforations on top and bottom */}
            <div
              aria-hidden="true"
              className="mb-2.5 flex items-center justify-between px-1 opacity-45"
            >
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#E8D5B7]">
                <Film className="h-3 w-3" />
                <span>Memory Reel</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#B9A7A6]">
                Chinnumma &amp; Muddumma
              </span>
            </div>

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#100B0D]">
              {hasError ? (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <Film className="mb-3 h-8 w-8 text-[#B77C85]" />
                  <p className="text-sm leading-relaxed text-[#B9A7A6]">
                    {VIDEO_CONTENT.fallbackText}
                  </p>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    src={VIDEO_CONTENT.src}
                    width={VIDEO_CONTENT.width}
                    height={VIDEO_CONTENT.height}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setHasStarted(true)}
                    onError={() => setHasError(true)}
                    className="h-full w-full object-contain"
                  >
                    <source src={VIDEO_CONTENT.src} type="video/mp4" />
                    {VIDEO_CONTENT.fallbackText}
                  </video>

                  {!hasStarted && (
                    <button
                      type="button"
                      onClick={handleOverlayPlay}
                      aria-label="Play video memory"
                      className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#100B0D]/40 transition-colors duration-300 hover:bg-[#100B0D]/25"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E8D5B7]/60 bg-[#28151D]/85 text-[#E8D5B7] shadow-[0_0_35px_rgba(232,213,183,0.3)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 translate-x-[1.5px]" />
                      </span>
                      <span className="mt-4 rounded-full bg-[#100B0D]/70 px-4 py-1 text-[11px] uppercase tracking-[0.24em] text-[#F6EDE5] backdrop-blur-sm">
                        Tap to play
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            <p className="mt-3.5 text-center font-hand text-xl text-[#E8D5B7]">
              {VIDEO_CONTENT.caption}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
