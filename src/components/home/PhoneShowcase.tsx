"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FEATURES } from "@/lib/features";
import { PhoneFrame } from "./PhoneFrame";
import { FeatureOrb } from "./FeatureOrb";
import { OrbitalRings } from "./OrbitalRings";
import { cn } from "@/lib/cn";

const AUTOPLAY_MOBILE_MS = 4500;
const AUTOPLAY_DESKTOP_MS = 6000;

const ORBIT_POSITIONS = [
  { top: "2%", left: "2%" },
  { top: "2%", right: "2%" },
  { top: "28%", left: "-3%" },
  { top: "28%", right: "-3%" },
  { top: "54%", left: "-3%" },
  { top: "54%", right: "-3%" },
  { top: "80%", left: "2%" },
  { top: "80%", right: "2%" },
] as const;

export function PhoneShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const lastProgScrollRef = useRef(0);

  useEffect(() => {
    if (paused || interacted) return;
    const isDesktop =
      globalThis.window !== undefined &&
      globalThis.matchMedia("(min-width: 768px)").matches;
    const ms = isDesktop ? AUTOPLAY_DESKTOP_MS : AUTOPLAY_MOBILE_MS;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % FEATURES.length);
    }, ms);
    return () => clearInterval(id);
  }, [paused, interacted]);

  // Programmatic scroll-into-view when active is changed by clicks/dots/autoplay.
  // We mark a brief window after scroll calls so the user-scroll listener doesn't
  // fight back during the smooth animation.
  const scrollActiveIntoView = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(`[data-idx="${idx}"]`);
    if (!card) return;
    lastProgScrollRef.current = Date.now();
    el.scrollTo({
      left: card.offsetLeft - el.clientWidth / 2 + card.clientWidth / 2,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollActiveIntoView(active);
  }, [active]);

  // User-driven scroll: drive a per-card proximity value (0..1) entirely via
  // DOM `setProperty` (no React rerenders during the swipe). `setActive` only
  // fires once the scroll settles, which keeps the dots/phone from flickering
  // and prevents React's reconciliation from competing with the user's drag.
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    let raf = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let pendingBest = 0;

    const paintProximity = () => {
      const center = el.scrollLeft + el.clientWidth / 2;
      const cards = el.querySelectorAll<HTMLElement>("[data-idx]");
      let bestEased = 0;
      let bestIdx = 0;
      cards.forEach((c) => {
        const cardCenter = c.offsetLeft + c.clientWidth / 2;
        const dist = Math.abs(cardCenter - center);
        const p = Math.max(0, 1 - dist / c.clientWidth);
        const eased = p * p * (3 - 2 * p);
        c.style.setProperty("--p", eased.toFixed(3));
        if (eased > bestEased) {
          bestEased = eased;
          bestIdx = Number(c.dataset.idx);
        }
      });
      pendingBest = bestIdx;
    };

    paintProximity();

    const onScroll = () => {
      const sinceProg = Date.now() - lastProgScrollRef.current;
      const userScroll = sinceProg > 1000;
      if (userScroll) setInteracted(true);

      // Live visual update — cheap, no React touch.
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(paintProximity);

      // Commit the active feature only after the scroll has gone quiet, so
      // the phone above and the dots below don't flicker during the drag.
      if (idleTimer) clearTimeout(idleTimer);
      if (userScroll) {
        idleTimer = setTimeout(() => {
          setActive((prev) => (prev === pendingBest ? prev : pendingBest));
        }, 120);
      }
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, []);

  // Any touch or tap on the carousel is also a user interaction.
  const handleTouchStart = () => {
    setPaused(true);
    setInteracted(true);
  };
  const handleTouchEnd = () => setPaused(false);

  // A deliberate pick stops autoplay for the rest of this visit.
  const selectFeature = (idx: number) => {
    setInteracted(true);
    setActive(idx);
  };

  const activeFeature = useMemo(() => FEATURES[active], [active]);

  // Warm the cache so switching features never flashes an empty screen.
  useEffect(() => {
    FEATURES.flatMap((f) => f.screenshots).forEach((src) => {
      const img = new globalThis.Image();
      img.src = src;
    });
  }, []);

  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6">
        {/* Desktop: orbit layout */}
        <div className="hidden md:block">
          <div className="relative mx-auto h-[500px] max-w-5xl">
            <div className="relative h-full w-full">
              <OrbitalRings />

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <PhoneFrame feature={activeFeature} />
              </div>

              <div className="absolute inset-0">
                {FEATURES.map((f, idx) => {
                  const pos = ORBIT_POSITIONS[idx % ORBIT_POSITIONS.length];
                  return (
                    <FeatureOrb
                      key={f.id}
                      feature={f}
                      active={idx === active}
                      onSelect={() => selectFeature(idx)}
                      style={pos}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 h-12 max-w-md text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeFeature.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="text-white/60 text-sm leading-relaxed"
              >
                {activeFeature.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: phone + horizontal swipe carousel */}
        <div className="md:hidden">
          <div className="flex flex-col items-center">
            <PhoneFrame feature={activeFeature} />

            <div className="mt-8 w-full -mx-6 px-6">
              {/* Carousel + standalone glow overlay (lives outside the scroller
                  so it is never clipped by overflow-x: auto). */}
              <div className="relative">
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[78%] rounded-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(232,198,85,0.32) 0%, rgba(220,179,59,0.16) 45%, transparent 75%)",
                    filter: "blur(22px)",
                  }}
                />
                <div
                  ref={carouselRef}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={handleTouchEnd}
                  className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory py-6 scrollbar-hide"
                  style={{
                    scrollbarWidth: "none",
                    WebkitOverflowScrolling: "touch",
                  }}
                >
                {FEATURES.map((f, idx) => {
                  const Icon = f.icon;
                  return (
                    <button
                      key={f.id}
                      data-idx={idx}
                      onClick={() => selectFeature(idx)}
                      className="snap-center shrink-0 w-[78%] rounded-2xl border backdrop-blur-xl p-5 text-left"
                      style={{
                        // `--p` is owned entirely by the scroll handler; do
                        // NOT set it here or React rerenders will fight JS.
                        opacity: "calc(0.6 + 0.4 * var(--p, 0))",
                        backgroundColor:
                          "rgb(220 179 59 / calc(var(--p, 0) * 0.08))",
                        borderColor:
                          "color-mix(in srgb, rgba(255,255,255,0.08), rgba(220,179,59,0.5) calc(var(--p, 0) * 100%))",
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06]">
                          {/* Inactive (gold-200) icon — always painted */}
                          <Icon
                            className="h-5 w-5 text-gold-200"
                            strokeWidth={2}
                          />
                          {/* Active layer — gold gradient bg + dark icon,
                              alpha-fades in continuously with `--p`. */}
                          <span
                            aria-hidden
                            className="absolute inset-0 flex items-center justify-center rounded-xl bg-gold-gradient"
                            style={{ opacity: "var(--p, 0)" }}
                          >
                            <Icon
                              className="h-5 w-5 text-ink-950"
                              strokeWidth={2}
                            />
                          </span>
                        </span>
                        <span className="text-white font-semibold">{f.title}</span>
                      </div>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {f.description}
                      </p>
                    </button>
                  );
                })}
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 mt-2">
                {FEATURES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectFeature(idx)}
                    aria-label={`Show feature ${idx + 1}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      idx === active ? "w-6 bg-gold-300" : "w-1.5 bg-white/20"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
