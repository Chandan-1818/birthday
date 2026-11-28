"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  driftX: number;
}

// Deterministic particle layout to keep SSR and hydration completely stable.
const PARTICLES: ParticleSpec[] = [
  { id: 1, left: "8%", top: "14%", size: 3, duration: 11, delay: 0.2, opacity: 0.35, driftX: 14 },
  { id: 2, left: "18%", top: "72%", size: 2, duration: 14, delay: 1.5, opacity: 0.25, driftX: -12 },
  { id: 3, left: "27%", top: "33%", size: 4, duration: 13, delay: 0.8, opacity: 0.28, driftX: 10 },
  { id: 4, left: "36%", top: "82%", size: 2.5, duration: 16, delay: 2.1, opacity: 0.3, driftX: -16 },
  { id: 5, left: "49%", top: "22%", size: 3, duration: 12, delay: 0.5, opacity: 0.24, driftX: 12 },
  { id: 6, left: "61%", top: "64%", size: 3.5, duration: 15, delay: 1.9, opacity: 0.32, driftX: -10 },
  { id: 7, left: "73%", top: "18%", size: 2, duration: 11, delay: 1.1, opacity: 0.28, driftX: 15 },
  { id: 8, left: "82%", top: "48%", size: 4, duration: 17, delay: 0.4, opacity: 0.22, driftX: -14 },
  { id: 9, left: "91%", top: "79%", size: 2.5, duration: 13, delay: 2.4, opacity: 0.34, driftX: 8 },
  { id: 10, left: "14%", top: "46%", size: 2, duration: 15, delay: 1.3, opacity: 0.2, driftX: 11 },
  { id: 11, left: "66%", top: "88%", size: 3, duration: 12, delay: 0.9, opacity: 0.26, driftX: -13 },
  { id: 12, left: "43%", top: "54%", size: 2, duration: 14, delay: 2.8, opacity: 0.2, driftX: 9 },
];

export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Warm atmospheric light leaks */}
      <div
        className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(58,32,41,0.85) 0%, rgba(40,21,29,0.4) 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[38%] -right-36 h-[480px] w-[480px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(183,124,133,0.45) 0%, rgba(40,21,29,0.3) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-44 left-1/3 h-[500px] w-[500px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,213,183,0.22) 0%, rgba(58,32,41,0.35) 50%, transparent 75%)",
        }}
      />

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0 opacity-60 mix-blend-overlay" />

      {/* Soft floating dust motes */}
      {!prefersReducedMotion &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-[#E8D5B7]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              boxShadow: "0 0 8px rgba(232, 213, 183, 0.45)",
            }}
            initial={{ opacity: p.opacity * 0.6, y: 0, x: 0 }}
            animate={{
              opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
              y: [-16, 16, -16],
              x: [0, p.driftX, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
    </div>
  );
}
