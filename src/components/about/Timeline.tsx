"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Scheherazade_New } from "next/font/google";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { TIMELINE, type TimelineEntry } from "@/lib/timeline";
import { cn } from "@/lib/cn";

const arabicFont = Scheherazade_New({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const SMOOTH = [0.22, 1, 0.36, 1] as const;
const TILT_DEG = 6;

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  // Drives the gold trail, comet, and progress %.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 40%"],
  });
  const trailHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const cometTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const cometOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.95, 1],
    [0, 1, 1, 0]
  );
  const progressPct = useTransform(scrollYProgress, (v) =>
    Math.round(Math.min(1, Math.max(0, v)) * 100)
  );
  const [pct, setPct] = useState(0);
  useEffect(() => progressPct.on("change", setPct), [progressPct]);

  // Track which entry is currently centered in the viewport.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number((visible[0].target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) setActiveIdx(idx);
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0.1, 0.3, 0.6] }
    );
    rowRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const jumpTo = (idx: number) => {
    rowRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section ref={containerRef} className="relative mt-28">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          The{" "}
          <span className="bg-gold-gradient bg-clip-text text-transparent">
            journey
          </span>{" "}
          so far
        </h2>
        <p className="mt-3 text-white/60 md:text-lg">
          Moments that shaped Ihsan. Hover the cards, tap a dot to jump.
        </p>

        {/* Bismillah — invocation that opens the journey */}
        <div className="mt-7 flex items-center justify-center gap-2 sm:gap-3 px-2">
          <span
            aria-hidden
            className="h-px w-6 sm:w-12 bg-gradient-to-r from-transparent to-gold-300/60 shrink-0"
          />
          <p
            lang="ar"
            dir="rtl"
            className={`${arabicFont.className} font-bold text-lg sm:text-xl md:text-2xl leading-[2.2] py-1 text-gold-200 whitespace-nowrap`}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <span
            aria-hidden
            className="h-px w-6 sm:w-12 bg-gradient-to-l from-transparent to-gold-300/60 shrink-0"
          />
        </div>
      </div>

      {/* Floating progress chip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="sticky top-24 z-30 mx-auto mb-10 hidden md:flex w-fit items-center gap-2 rounded-full border border-gold-300/30 bg-ink-900/70 backdrop-blur-xl px-3.5 py-1.5 shadow-glass"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 rounded-full bg-gold-300 animate-ping opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-200" />
        </span>
        <span className="text-[11px] uppercase tracking-[0.18em] text-gold-200 font-semibold">
          Progress
        </span>
        <span className="text-xs text-white/80 tabular-nums w-8 text-right">
          {pct}%
        </span>
      </motion.div>

      <div className="relative mx-auto max-w-5xl">
        {/* Dotted axis */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-px"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.18) 0 4px, transparent 4px 10px)",
            backgroundSize: "1px 10px",
            backgroundRepeat: "repeat-y",
          }}
        />
        {/* Animated gold trail */}
        <motion.div
          aria-hidden
          style={{ height: trailHeight }}
          className="absolute top-0 left-6 md:left-1/2 md:-translate-x-1/2 w-[2px] rounded-full
                     bg-gradient-to-b from-gold-100 via-gold-300 to-gold-500
                     shadow-[0_0_14px_2px_rgba(220,179,59,0.55)]"
        />
        {/* Comet head */}
        <motion.div
          aria-hidden
          style={{ top: cometTop, opacity: cometOpacity }}
          className="absolute left-6 md:left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <span className="block h-3 w-3 rounded-full bg-gold-100 shadow-[0_0_22px_6px_rgba(247,233,182,0.7)]" />
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-gold-200 blur-[10px] opacity-80"
          />
        </motion.div>

        {/* Gold dust particles drifting down with the trail */}
        <DustParticles />

        <ol className="relative space-y-16 md:space-y-28">
          {TIMELINE.map((entry, idx) => (
            <TimelineRow
              key={entry.id}
              entry={entry}
              index={idx}
              total={TIMELINE.length}
              scrollYProgress={scrollYProgress}
              isActive={idx === activeIdx}
              ref={(node) => {
                rowRefs.current[idx] = node;
              }}
            />
          ))}
        </ol>
      </div>

      {/* Sticky mini-nav (desktop only) */}
      <nav
        aria-label="Timeline navigator"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-3 items-end"
      >
        {TIMELINE.map((e, i) => (
          <button
            key={e.id}
            onClick={() => jumpTo(i)}
            className="group flex items-center gap-2.5"
            aria-label={`Go to ${e.title}`}
          >
            <span
              className={cn(
                "text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-300",
                i === activeIdx
                  ? "text-gold-100 opacity-100 translate-x-0"
                  : "text-white/40 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {e.date}
            </span>
            <span
              className={cn(
                "relative inline-flex items-center justify-center transition-all duration-300",
                i === activeIdx ? "h-3 w-3" : "h-1.5 w-1.5"
              )}
            >
              <span
                className={cn(
                  "absolute inset-0 rounded-full transition-colors duration-300",
                  i === activeIdx
                    ? "bg-gold-300 shadow-[0_0_12px_3px_rgba(220,179,59,0.55)]"
                    : "bg-white/30 group-hover:bg-gold-300/70"
                )}
              />
            </span>
          </button>
        ))}
      </nav>
    </section>
  );
}

// Particle motes drifting down the axis. Pure decoration.
function DustParticles() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-px"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 -translate-x-1/2 block h-1 w-1 rounded-full bg-gold-200"
          style={{ boxShadow: "0 0 8px 2px rgba(247,233,182,0.6)" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: ["0%", "120vh"], opacity: [0, 0.9, 0] }}
          transition={{
            duration: 9 + (i % 3) * 2,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1.4,
          }}
        />
      ))}
    </div>
  );
}

type RowProps = Readonly<{
  entry: TimelineEntry;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isActive: boolean;
}>;

const TimelineRow = ({
  ref,
  entry,
  index,
  total,
  scrollYProgress,
  isActive,
}: RowProps & { ref: (node: HTMLLIElement | null) => void }) => {
  const isLeft = index % 2 === 0;
  const Icon = entry.icon;

  const slot = (index + 0.5) / total;
  const activate = useTransform(
    scrollYProgress,
    [Math.max(0, slot - 0.06), slot],
    [0, 1]
  );

  return (
    <li
      ref={ref}
      data-idx={index}
      className="relative md:grid md:grid-cols-2 md:gap-12 scroll-mt-32"
    >
      {/* Stub line to the marker */}
      <div
        aria-hidden
        className={cn(
          "hidden md:block absolute top-[1.65rem] h-px bg-gradient-to-r",
          isLeft
            ? "left-1/2 w-9 from-gold-300/60 to-gold-300/0"
            : "right-1/2 w-9 from-gold-300/0 to-gold-300/60"
        )}
      />

      {/* Marker (positioning on plain div so framer-motion transform doesn't override) */}
      <div
        className={cn(
          "absolute top-3 -translate-x-1/2 z-10 left-6",
          isLeft
            ? "md:left-[calc(50%_+_2.5rem)]"
            : "md:left-[calc(50%_-_2.5rem)]"
        )}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: SMOOTH }}
          className="relative"
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 -m-2 rounded-full bg-gold-300/40"
            animate={{ scale: [1, 1.7, 1], opacity: [0.45, 0, 0.45] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeOut",
              delay: index * 0.25,
            }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-0 -m-3 rounded-full bg-gold-400/40 blur-md"
            style={{ opacity: activate }}
          />
          <span
            className={cn(
              "relative flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-ink-950 border-2 transition-all duration-300",
              isActive
                ? "border-gold-100 shadow-[0_0_28px_-2px_rgba(220,179,59,0.85)] scale-110"
                : "border-gold-100/50 shadow-[0_0_22px_-2px_rgba(220,179,59,0.55)]"
            )}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </span>
        </motion.div>
      </div>

      {/* Card column */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: SMOOTH, delay: 0.08 }}
        className={cn(
          "relative pl-16 md:pl-0",
          isLeft
            ? "md:col-start-1 md:pr-10 md:flex md:justify-end"
            : "md:col-start-2 md:pl-10"
        )}
      >
        <TiltCard entry={entry} index={index} alignRight={isLeft} />
      </motion.div>
    </li>
  );
};

// Card with subtle 3D mouse-tilt + animated number badge.
function TiltCard({
  entry,
  index,
  alignRight,
}: Readonly<{
  entry: TimelineEntry;
  index: number;
  alignRight: boolean;
}>) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 200, damping: 22, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 200, damping: 22, mass: 0.4 });
  const rotateX = useTransform(sy, [0, 1], [TILT_DEG, -TILT_DEG]);
  const rotateY = useTransform(sx, [0, 1], [-TILT_DEG, TILT_DEG]);
  const spotlight = useTransform(
    [sx, sy],
    (v: number[]) =>
      `radial-gradient(360px circle at ${v[0] * 100}% ${v[1] * 100}%, rgba(247,233,182,0.18), transparent 60%)`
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
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={cn(
        "group relative inline-block w-full max-w-md will-change-transform",
        "rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl",
        "shadow-glass overflow-hidden",
        "transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:border-gold-300/40",
        "hover:shadow-[0_30px_60px_-30px_rgba(220,179,59,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]"
      )}
    >
      {/* Top gold hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
      />
      {/* Cursor-follow spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight }}
      />

      {/* Number badge */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={cn(
          "absolute top-3 z-10 inline-flex items-center gap-1.5",
          alignRight ? "right-4" : "left-4"
        )}
        style={{ transform: "translateZ(40px)" }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-gold-300/80">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="h-px w-6 bg-gradient-to-r from-gold-300/60 to-transparent" />
      </motion.div>

      {entry.image ? (
        <div className="relative h-44 w-full overflow-hidden">
          <Image
            src={entry.image}
            alt={entry.title}
            fill
            sizes="(min-width: 768px) 28rem, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        </div>
      ) : null}

      <div
        className={cn("p-5 pt-7", alignRight && "md:text-right")}
        style={{ transform: "translateZ(20px)" }}
      >
        <div
          className={cn(
            "inline-flex items-center gap-2 mb-2.5 rounded-full border border-gold-300/30 bg-gold-400/[0.06] px-2.5 py-1",
            alignRight && "md:flex-row-reverse"
          )}
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-gold-300"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(220,179,59,0.7)",
                "0 0 0 6px rgba(220,179,59,0)",
                "0 0 0 0 rgba(220,179,59,0)",
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-200">
            {entry.date}
          </span>
        </div>
        <h3 className="text-white font-semibold text-lg tracking-tight mb-1.5">
          {entry.title}
        </h3>
        <p className="text-white/65 text-sm leading-relaxed">{entry.body}</p>
      </div>
    </motion.div>
  );
}
