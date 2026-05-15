"use client";

import { motion } from "framer-motion";
import type { Feature } from "@/lib/features";
import { cn } from "@/lib/cn";

type Props = {
  feature: Feature;
  active: boolean;
  onSelect: () => void;
  style?: React.CSSProperties;
};

export function FeatureOrb({ feature, active, onSelect, style }: Props) {
  const Icon = feature.icon;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      style={style}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "group absolute z-10 flex items-center gap-3 rounded-2xl border backdrop-blur-xl",
        "px-3.5 py-3 text-left transition-all duration-300 ease-out",
        active
          ? "bg-gold-400/[0.12] border-gold-300/50 shadow-gold-glow"
          : "bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.07] hover:border-white/20"
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300",
          active
            ? "bg-gold-gradient text-ink-950 shadow-gold-glow"
            : "bg-white/[0.06] text-gold-200 group-hover:bg-gold-400/20"
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <span
        className={cn(
          "text-sm font-semibold whitespace-nowrap transition-colors duration-300",
          active ? "text-white" : "text-white/80 group-hover:text-white"
        )}
      >
        {feature.title}
      </span>
    </motion.button>
  );
}
