"use client";

import { motion } from "framer-motion";

// Flashy backdrop for the phone showcase. Layers:
// 1. Pulsing radial halo
// 2. Outer conic-gradient sweep ring (rotates)
// 3. Outer dashed gold ring (slow counter-rotation)
// 4. Inner thin shimmer ring
// 5. Two orbiting bright "satellites" on different orbits
// 6. Scattered sparkle stars
export function OrbitalRings() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      {/* 1. Soft pulsing halo behind phone */}
      <motion.div
        className="absolute h-[320px] w-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232,198,85,0.25) 0%, rgba(232,198,85,0.06) 40%, transparent 70%)",
          filter: "blur(8px)",
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 2. Outer rotating conic sweep — like a radar beam */}
      <motion.div
        className="absolute h-[460px] w-[460px] rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(247,233,182,0.0) 200deg, rgba(247,233,182,0.45) 320deg, rgba(220,179,59,0.9) 350deg, transparent 360deg)",
          maskImage:
            "radial-gradient(circle, transparent 215px, black 218px, black 230px, transparent 233px)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 215px, black 218px, black 230px, transparent 233px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* 3. Outer dashed gold ring (counter-rotates slowly) */}
      <motion.svg
        viewBox="0 0 460 460"
        className="absolute h-[460px] w-[460px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7e9b6" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#dcb33b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a47e22" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <circle
          cx="230"
          cy="230"
          r="222"
          fill="none"
          stroke="url(#ringGold)"
          strokeWidth="1"
          strokeDasharray="2 8"
          opacity="0.55"
        />
      </motion.svg>

      {/* 4. Inner thin shimmer ring */}
      <motion.svg
        viewBox="0 0 350 350"
        className="absolute h-[350px] w-[350px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="175"
          cy="175"
          r="170"
          fill="none"
          stroke="rgba(247,233,182,0.20)"
          strokeWidth="1"
          strokeDasharray="1 6"
        />
      </motion.svg>

      {/* 5. Orbiting satellites */}
      <motion.div
        className="absolute h-[460px] w-[460px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-gold-200 shadow-[0_0_18px_6px_rgba(247,233,182,0.7)]"
        />
      </motion.div>

      <motion.div
        className="absolute h-[460px] w-[460px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <span
          className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-gold-300 shadow-[0_0_14px_4px_rgba(220,179,59,0.6)]"
        />
      </motion.div>

      <motion.div
        className="absolute h-[350px] w-[350px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <span
          className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-gold-100 shadow-[0_0_10px_3px_rgba(247,233,182,0.7)]"
        />
      </motion.div>

      {/* 6. Scattered sparkle stars */}
      {[
        { x: 10, y: 18, d: 2.4 },
        { x: 88, y: 22, d: 3.1 },
        { x: 14, y: 78, d: 2.7 },
        { x: 84, y: 80, d: 3.4 },
        { x: 50, y: 4, d: 2.2 },
        { x: 50, y: 96, d: 2.9 },
      ].map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold-200"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            boxShadow: "0 0 8px 2px rgba(247,233,182,0.6)",
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.4, 0.7] }}
          transition={{
            duration: s.d,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}
