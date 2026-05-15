"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { DownloadButton } from "./DownloadButton";

// Mobile-only floating CTA. Desktop already has Navbar download button always visible.
// Suppressed on the home page so it doesn't compete with the on-page CTA there.
export function FloatingDownloadCTA() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (isHome) return;
    const onScroll = () => setVisible(globalThis.scrollY > 400);
    onScroll();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (isHome) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="md:hidden fixed bottom-4 inset-x-4 z-40"
        >
          <DownloadButton className="w-full justify-center" size="lg" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
