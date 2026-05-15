"use client";

import { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Compass, HeartHandshake, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Principle = {
  id: string;
  word: string;
  title: string;
  body: string;
  icon: LucideIcon;
};

// TEMP placeholder. Replace with the real principles.
const PRINCIPLES: Principle[] = [
  {
    id: "intention",
    word: "01",
    title: "Intention",
    body: "Every feature begins with purpose. We design for the moment, not the metric.",
    icon: HeartHandshake,
  },
  {
    id: "craft",
    word: "02",
    title: "Craft",
    body: "We obsess over the small details — the spacing, the easing, the silence between sounds.",
    icon: Sparkles,
  },
  {
    id: "direction",
    word: "03",
    title: "Direction",
    body: "Small, consistent steps. A companion for the long path, not a sprint.",
    icon: Compass,
  },
];

export function Principles() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="mt-20">
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          What we{" "}
          <span className="bg-gold-gradient bg-clip-text text-transparent">
            stand for
          </span>
        </h2>
        <p className="mt-3 text-white/60 md:text-lg">
          Three quiet principles that shape every decision.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <PrincipleCard
            key={p.id}
            principle={p}
            index={i}
            active={active === p.id}
            anyActive={active !== null}
            onEnter={() => setActive(p.id)}
            onLeave={() => setActive(null)}
          />
        ))}
      </div>
    </section>
  );
}

function PrincipleCard({
  principle,
  index,
  active,
  anyActive,
  onEnter,
  onLeave,
}: Readonly<{
  principle: Principle;
  index: number;
  active: boolean;
  anyActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
}>) {
  const Icon = principle.icon;
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 200, damping: 22, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 200, damping: 22, mass: 0.4 });
  const rotateX = useTransform(sy, [0, 1], [4, -4]);
  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const spotlight = useTransform(
    [sx, sy],
    (v: number[]) =>
      `radial-gradient(420px circle at ${v[0] * 100}% ${v[1] * 100}%, rgba(247,233,182,0.18), transparent 60%)`
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    onLeave();
  };

  return (
    <motion.div
      ref={ref}
      onPointerEnter={onEnter}
      onPointerLeave={handleLeave}
      onPointerMove={handleMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={cn(
        "group relative rounded-2xl border bg-white/[0.03] backdrop-blur-xl",
        "shadow-glass overflow-hidden p-6",
        "transition-[border-color,opacity,box-shadow] duration-500",
        active
          ? "border-gold-300/50 shadow-[0_30px_60px_-30px_rgba(220,179,59,0.45)]"
          : "border-white/[0.08]",
        anyActive && !active ? "opacity-60" : "opacity-100"
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight }}
      />

      {/* Index */}
      <div
        className="font-mono text-[10px] tracking-[0.22em] text-gold-300/80 mb-5"
        style={{ transform: "translateZ(30px)" }}
      >
        {principle.word}
      </div>

      {/* Icon */}
      <motion.div
        style={{ transform: "translateZ(40px)" }}
        animate={active ? { y: -2 } : { y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/[0.12] border border-gold-300/30 text-gold-100"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 rounded-xl blur-md transition-opacity duration-500",
            active ? "opacity-90 bg-gold-400/40" : "opacity-0"
          )}
        />
        <Icon className="relative h-6 w-6" strokeWidth={1.8} />
      </motion.div>

      <h3
        className="text-white font-semibold text-xl tracking-tight mb-2"
        style={{ transform: "translateZ(20px)" }}
      >
        {principle.title}
      </h3>
      <p
        className="text-white/65 text-sm leading-relaxed"
        style={{ transform: "translateZ(10px)" }}
      >
        {principle.body}
      </p>
    </motion.div>
  );
}
