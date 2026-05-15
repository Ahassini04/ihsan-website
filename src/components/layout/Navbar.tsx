"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { DownloadButton } from "./DownloadButton";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(globalThis.scrollY > 16);
    onScroll();
    globalThis.addEventListener("scroll", onScroll, { passive: true });
    return () => globalThis.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever we navigate to a new route.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled ? "px-3 pt-3" : "px-0 pt-0"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex items-center justify-between",
          "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "will-change-[max-width,padding,background-color,border-color]",
          scrolled
            ? "max-w-5xl rounded-2xl border border-white/[0.10] bg-ink-950/70 px-4 sm:px-5 py-3 backdrop-blur-2xl shadow-glass"
            : "max-w-7xl border border-transparent bg-transparent px-4 sm:px-6 py-4 sm:py-5"
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 group min-w-0">
          <span className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl shadow-gold-glow blur-[2px] opacity-70 group-hover:opacity-100 transition-opacity"
            />
            <Image
              src="/logo.png"
              alt={`${SITE.name} app icon`}
              width={40}
              height={40}
              className="relative rounded-2xl"
              priority
            />
          </span>
          <span className="text-white font-semibold tracking-tight text-lg">
            {SITE.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-[15px] font-medium text-white/85 hover:text-gold-100 transition-colors duration-300 rounded-xl hover:bg-white/[0.06] tracking-[-0.005em]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <DownloadButton size="sm" label="Download" spin />
          </div>

          {/* Mobile hamburger — visible below md */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:border-white/20 transition"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 top-0 z-40"
            onClick={() => setMenuOpen(false)}
          >
            <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl" />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-3 mt-20 rounded-2xl border border-white/10 bg-ink-900/95 backdrop-blur-2xl shadow-glass overflow-hidden"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
              />
              <ul className="p-2">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition",
                          active
                            ? "bg-gold-300/10 text-gold-100 border border-gold-300/30"
                            : "text-white/85 hover:bg-white/[0.06] border border-transparent"
                        )}
                      >
                        {link.label}
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_2px_rgba(220,179,59,0.55)]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="px-3 pb-3 pt-1">
                <DownloadButton
                  className="w-full justify-center"
                  size="lg"
                  spin
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
