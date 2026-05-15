"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type Stat = {
  label: string;
  value: number;
  suffix?: string;
  format?: "compact" | "plain";
};

// TEMP — replace with real numbers.
const STATS: Stat[] = [
  { label: "Daily users", value: 12000, suffix: "+", format: "compact" },
  { label: "Countries", value: 48, suffix: "" },
  { label: "5-star reviews", value: 1240, suffix: "+", format: "compact" },
  { label: "App size", value: 18, suffix: " MB" },
];

export function Stats() {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {STATS.map((s, i) => (
          <StatCard key={s.label} stat={s} index={i} />
        ))}
      </div>
    </section>
  );
}

function StatCard({ stat, index }: Readonly<{ stat: Stat; index: number }>) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1400, bounce: 0 });
  const display = useTransform(spring, (v) =>
    formatNumber(Math.round(v), stat.format)
  );

  // Mirror current display string into state for ARIA + accessible reading.
  const [text, setText] = useState(formatNumber(0, stat.format));
  useEffect(() => display.on("change", setText), [display]);

  useEffect(() => {
    if (inView) mv.set(stat.value);
  }, [inView, mv, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative rounded-2xl border border-white/[0.08] bg-white/[0.03]",
        "backdrop-blur-xl p-5 md:p-6 shadow-glass overflow-hidden",
        "transition-colors duration-500 hover:border-gold-300/40 hover:bg-white/[0.05]"
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(247,233,182,0.16), transparent 70%)",
        }}
      />
      <div className="relative flex items-baseline gap-1">
        <motion.span className="text-3xl md:text-5xl font-bold tracking-tight text-white tabular-nums">
          {text}
        </motion.span>
        {stat.suffix ? (
          <span className="text-xl md:text-2xl font-semibold bg-gold-gradient bg-clip-text text-transparent">
            {stat.suffix}
          </span>
        ) : null}
      </div>
      <p className="relative mt-1.5 text-xs md:text-sm text-white/55 uppercase tracking-[0.14em] font-medium">
        {stat.label}
      </p>
    </motion.div>
  );
}

function formatNumber(n: number, format?: "compact" | "plain") {
  if (format === "compact") {
    if (n >= 1000) {
      const k = n / 1000;
      return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
    }
  }
  return n.toLocaleString();
}
