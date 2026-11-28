"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left mr-auto";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-[#B77C85]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-normal leading-[1.15] tracking-tight text-[#F6EDE5] sm:text-5xl">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#B9A7A6] sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function ChapterDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-xs items-center justify-center gap-4 py-8 opacity-60 sm:py-12"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E8D5B7]/40" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#E8D5B7]/70" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E8D5B7]/40" />
    </div>
  );
}
