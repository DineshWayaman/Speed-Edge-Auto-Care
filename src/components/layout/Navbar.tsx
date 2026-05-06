"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import InstallAppButton from "@/components/ui/InstallAppButton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── Top announcement bar (desktop only) ── */}
      <div className="hidden lg:block fixed top-0 left-0 right-0 z-[60] bg-black/95 border-b border-white/5">
        <div className="container-base py-2.5 flex justify-between items-center">
          <div className="flex items-center gap-6 text-xs text-secondary">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex items-center gap-1.5 hover:text-gold transition-colors duration-200"
            >
              <Phone className="w-3 h-3 text-gold" />
              {BUSINESS.phone}
            </a>
            <span className="text-white/20">|</span>
            <span>Mon – Sat: 8:00 AM – 6:00 PM</span>
          </div>
          <div className="text-xs text-muted flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold/60" />
            {BUSINESS.address}
          </div>
        </div>
      </div>

      {/* ── Main Navigation ── */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-400 ${
          isScrolled
            ? "top-0 lg:top-[37px] bg-base/95 backdrop-blur-2xl border-b border-white/5 shadow-card-lg"
            : "top-0 lg:top-[37px] bg-transparent"
        }`}
      >
        <div className="container-base py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-sm overflow-hidden border border-white/10 group-hover:border-gold/50 transition-colors duration-300">
              <Image
                src="/images/logo/logo.png"
                alt="Speed Edge Auto Care"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-lg leading-none text-white tracking-tight">
                SPEED EDGE
              </div>
              <div className="text-[10px] text-gold font-condensed tracking-widest uppercase">
                Auto Care
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-secondary hover:text-white transition-colors duration-200 text-sm font-medium group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <InstallAppButton className="btn-secondary" />
            <a href="#contact" className="btn-primary">
              Book a Service
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-sm border border-white/10 hover:border-gold/40 text-primary hover:text-gold transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden bg-surface border-b border-white/5"
            >
              <div className="container-base py-5 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between py-3 px-4 text-secondary hover:text-white hover:bg-card rounded-sm transition-all duration-200 group"
                  >
                    <span className="text-sm font-medium">{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-muted group-hover:text-gold transition-colors duration-200" />
                  </motion.a>
                ))}
                <div className="pt-3">
                  <InstallAppButton className="btn-secondary w-full justify-center" />
                </div>
                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-primary w-full"
                  >
                    Book a Service
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
