"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquarePlus } from "lucide-react";
import { DownloadButton } from "@/components/layout/DownloadButton";
import { GlassButton } from "@/components/ui/GlassButton";

export function DownloadCTA() {
  return (
    <section className="relative pt-10 pb-8 md:pt-14 md:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <DownloadButton size="lg" />

        <GlassButton
          href="/feature-request"
          size="lg"
          tone="neutral"
          leftIcon={<MessageSquarePlus className="h-4 w-4 text-gold-200" />}
          rightIcon={
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          }
        >
          Request a feature
        </GlassButton>
      </motion.div>
    </section>
  );
}
