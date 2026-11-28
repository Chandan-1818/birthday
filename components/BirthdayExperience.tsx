"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { ChapterDivider } from "@/components/MotionPrimitives";
import { OpeningScene } from "@/components/scenes/OpeningScene";
import { ChildhoodScene } from "@/components/scenes/ChildhoodScene";
import { BirthdayRevealScene } from "@/components/scenes/BirthdayRevealScene";
import { MemoriesScene } from "@/components/scenes/MemoriesScene";
import { VideoScene } from "@/components/scenes/VideoScene";
import { ReasonsScene } from "@/components/scenes/ReasonsScene";
import { TimelineScene } from "@/components/scenes/TimelineScene";
import { LoveLetterScene } from "@/components/scenes/LoveLetterScene";
import { FinalSurpriseScene } from "@/components/scenes/FinalSurpriseScene";

export function BirthdayExperience() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpened, setIsOpened] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const handleOpen = () => {
    setIsOpened(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#100B0D] text-[#F6EDE5]">
      <AmbientBackdrop />

      {/* Scene 1 — Full-screen Opening Mystery */}
      <AnimatePresence>
        {!isOpened && <OpeningScene onOpen={handleOpen} />}
      </AnimatePresence>

      {/* Continuous Story Chapters (Revealed smoothly after opening) */}
      {isOpened && (
        <>
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX }}
              className="fixed top-0 right-0 left-0 z-40 h-[2px] origin-left bg-gradient-to-r from-[#B77C85] via-[#E8D5B7] to-[#B77C85]/80"
            />
          )}
          <motion.main
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.25 }}
            className="relative z-10 pb-16"
          >
            {/* Chapter I — Childhood Story */}
            <ChildhoodScene />
            <ChapterDivider />

            {/* Chapter II — Birthday Celebration */}
            <BirthdayRevealScene />
            <ChapterDivider />

            {/* Chapter III — Treasured Frames */}
            <MemoriesScene />
            <ChapterDivider />

            {/* Chapter IV — Moving Memory */}
            <VideoScene />
            <ChapterDivider />

            {/* Chapter V — Keepsakes */}
            <ReasonsScene />
            <ChapterDivider />

            {/* Chapter VI — Our Story */}
            <TimelineScene />
            <ChapterDivider />

            {/* Chapter VII — A Private Note */}
            <LoveLetterScene />
            <ChapterDivider />

            {/* Final Surprise */}
            <FinalSurpriseScene />
          </motion.main>
        </>
      )}
    </div>
  );
}
