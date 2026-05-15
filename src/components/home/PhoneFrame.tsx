"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Feature } from "@/lib/features";

type Props = {
  feature: Feature;
};

// Stylized phone mockup. Not a literal device — just enough chrome to feel like a phone.
export function PhoneFrame({ feature }: Props) {
  const Icon = feature.icon;

  return (
    <div className="relative mx-auto w-[240px] md:w-[230px] aspect-[9/18] select-none">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[3rem] bg-gold-400/10 blur-3xl"
      />

      <div className="relative h-full w-full rounded-[2.6rem] bg-gradient-to-b from-ink-700 to-ink-900 p-[3px] shadow-[0_30px_80px_-10px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="relative h-full w-full rounded-[2.4rem] bg-ink-950 overflow-hidden border border-white/[0.05]">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 h-6 w-24 rounded-full bg-ink-950 border border-white/[0.06]" />

          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-gold-900/20 via-transparent to-gold-900/30" />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 30%, rgba(220,179,59,0.25) 0%, transparent 60%)",
              }}
            />
          </div>

          <div className="relative h-full flex flex-col px-5 pt-12 pb-8">
            <div className="flex items-center justify-between text-[10px] text-white/60 font-medium">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 flex flex-col items-center justify-center text-center"
              >
                <div className="relative mb-6">
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-3xl bg-gold-gradient blur-2xl opacity-50 animate-pulse-gold"
                  />
                  <div className="relative h-24 w-24 rounded-3xl bg-gold-gradient flex items-center justify-center shadow-gold-glow">
                    <Icon className="h-12 w-12 text-ink-950" strokeWidth={1.8} />
                  </div>
                </div>
                <h3 className="text-white text-lg font-semibold tracking-tight mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed px-2">
                  {feature.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center mt-6">
              <div className="h-1 w-24 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
