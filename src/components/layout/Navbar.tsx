"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-primary-dark/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-accent-gold/40 p-1 sm:p-1.5 bg-primary-dark shadow-[0_0_15px_rgba(201,169,110,0.2)] group-hover:border-accent-gold transition-colors flex items-center justify-center">
              <img
                src="/images/logos/eagle-logo.svg"
                alt="Shahbaz Emblem"
                className="w-full h-full object-contain filter brightness-110 drop-shadow"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-heading)] text-lg sm:text-xl md:text-2xl font-bold text-gold-gradient tracking-wide">
                SHAHBAZ
              </span>
              <span className="text-accent-gold/70 text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase -mt-1 font-medium">
                Tailoring Excellence
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-cream hover:text-accent-gold transition-colors duration-300 text-sm tracking-wide uppercase font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://wa.me/923165376708?text=Hello%20Shahbaz%20Tailoring%20Excellence!"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-[16px] bg-gradient-to-r from-accent-gold to-accent-gold-light text-primary-dark text-xs uppercase tracking-wider font-bold hover:shadow-[0_0_20px_rgba(201,169,110,0.35)] transition-all duration-300 hover:scale-105"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-accent-gold"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-[2px] bg-accent-gold"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-accent-gold"
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-primary-dark/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-heading)] text-3xl text-accent-gold-light hover:text-accent-gold transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
