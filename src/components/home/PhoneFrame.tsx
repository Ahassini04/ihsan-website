"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Feature } from "@/lib/features";

const SHOT_CYCLE_MS = 2800;

type Props = {
  feature: Feature;
};

// Phone mockup whose screen is a real dark-mode screenshot of the feature.
// Screenshots are iPhone 17 captures (1206×2622), pre-compressed to WebP.
// A feature with several screenshots (e.g. Home + Lock Screen widgets)
// cross-fades between them while it's showing.
export function PhoneFrame({ feature }: Props) {
  const [shot, setShot] = useState(0);
  const count = feature.screenshots.length;

  useEffect(() => {
    setShot(0);
    if (count < 2) return;
    const id = setInterval(() => setShot((i) => (i + 1) % count), SHOT_CYCLE_MS);
    return () => clearInterval(id);
  }, [feature.id, count]);

  const src = feature.screenshots[shot] ?? feature.screenshots[0];

  return (
    <div className="relative mx-auto w-[230px] md:w-[215px] aspect-[1206/2622] select-none">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[3rem] bg-gold-400/10 blur-3xl"
      />

      <div className="relative h-full w-full rounded-[2.6rem] bg-gradient-to-b from-ink-700 to-ink-900 p-[3px] shadow-[0_30px_80px_-10px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="relative h-full w-full rounded-[2.4rem] bg-ink-950 overflow-hidden border border-white/[0.05]">
          <AnimatePresence initial={false}>
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={src}
                alt={`${feature.title} in the Ihsan app`}
                fill
                unoptimized
                priority={feature.id === "prayer"}
                sizes="230px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
