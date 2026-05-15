"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative pt-24 md:pt-28 pb-12 md:pb-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] sm:whitespace-nowrap"
        >
          Path to{" "}
          <span className="bg-gold-gradient bg-clip-text text-transparent">
            excellence.
          </span>
        </motion.h1>
      </div>
    </section>
  );
}
