"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
};

// Matches the Hero's signature opacity + rise on page mount.
// Use to wrap the top-level content of a route so it animates on
// initial load and refresh, mirroring the home page.
export function PageEnter({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
