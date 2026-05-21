"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronRight, ShoppingCart, User, LogOut, Package, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import { useCartStore } from "@/store/cartStore";
import { useShallow } from "zustand/react/shallow";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const { itemCount, openDrawer } = useCartStore(
    useShallow((s) => ({ itemCount: s.itemCount(), openDrawer: s.openDrawer }))
  );

  // On homepage use anchor links directly; on other pages prefix with /
  const isHome = pathname === "/";
  const navHref = (anchor: string) => (isHome ? anchor : `/${anchor}`);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handler = () => setUserMenuOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [userMenuOpen]);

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
          <Link href={isHome ? "#hero" : "/"} className="flex items-center gap-3 group">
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
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={navHref(link.href)}
                className="relative text-secondary hover:text-white transition-colors duration-200 text-sm font-medium group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <Link
              href="/shop"
              className={`relative text-sm font-medium transition-colors duration-200 group ${
                pathname.startsWith("/shop") ? "text-gold" : "text-secondary hover:text-white"
              }`}
            >
              Shop
              <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${pathname.startsWith("/shop") ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
          </div>

          {/* Desktop right actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Cart button */}
            <button
              onClick={openDrawer}
              className="relative flex items-center justify-center w-9 h-9 rounded-sm border border-white/10 hover:border-gold/40 text-secondary hover:text-gold transition-all duration-200"
              aria-label="Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {/* User session */}
            {session ? (
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setUserMenuOpen((o) => !o)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/10 hover:border-gold/40 text-secondary hover:text-white transition-all duration-200 text-sm"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="max-w-[80px] truncate">{session.user.name?.split(" ")[0]}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-[#111114] border border-[#2A2A30] rounded-xl shadow-xl overflow-hidden"
                    >
                      <div className="px-3 py-2.5 border-b border-[#1C1C21]">
                        <p className="text-xs font-medium text-[#F2F2F2] truncate">{session.user.name}</p>
                        <p className="text-xs text-[#555569] truncate">{session.user.email}</p>
                      </div>
                      <div className="py-1">
                        {[
                          { href: "/account", label: "My Account", icon: User },
                          { href: "/account/orders", label: "My Orders", icon: Package },
                        ].map(({ href, label, icon: Icon }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#888899] hover:text-[#F2F2F2] hover:bg-white/5 transition-colors"
                          >
                            <Icon size={14} />
                            {label}
                          </Link>
                        ))}
                        {["ADMIN", "SUPER_ADMIN"].includes(session.user.role) && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-gold hover:bg-gold/10 transition-colors"
                          >
                            <Package size={14} />
                            Admin Panel
                          </Link>
                        )}
                      </div>
                      <div className="border-t border-[#1C1C21] py-1">
                        <button
                          onClick={() => signOut({ callbackUrl: "/" })}
                          className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-[#888899] hover:text-red-400 hover:bg-red-400/5 transition-colors"
                        >
                          <LogOut size={14} />
                          Sign out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/10 hover:border-gold/40 text-secondary hover:text-gold transition-all duration-200 text-sm"
              >
                <User className="w-3.5 h-3.5" />
                Sign in
              </Link>
            )}

          </div>

          {/* Mobile right: cart + toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={openDrawer}
              className="relative flex items-center justify-center w-9 h-9 rounded-sm border border-white/10 hover:border-gold/40 text-secondary hover:text-gold transition-all"
              aria-label="Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-sm border border-white/10 hover:border-gold/40 text-primary hover:text-gold transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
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
                    href={navHref(link.href)}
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
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-4 text-secondary hover:text-white hover:bg-card rounded-sm transition-all duration-200 group"
                >
                  <span className="text-sm font-medium">Shop</span>
                  <ChevronRight className="w-4 h-4 text-muted group-hover:text-gold" />
                </Link>

                {/* Auth section */}
                <div className="pt-2 border-t border-white/5 space-y-1">
                  {session ? (
                    <>
                      <Link
                        href="/account"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 py-3 px-4 text-sm text-secondary hover:text-white hover:bg-card rounded-sm transition-all group"
                      >
                        <User className="w-4 h-4" /> My Account
                      </Link>
                      <Link
                        href="/account/orders"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 py-3 px-4 text-sm text-secondary hover:text-white hover:bg-card rounded-sm transition-all group"
                      >
                        <Package className="w-4 h-4" /> My Orders
                      </Link>
                      <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex items-center gap-2 w-full py-3 px-4 text-sm text-secondary hover:text-red-400 hover:bg-red-400/5 rounded-sm transition-all"
                      >
                        <LogOut className="w-4 h-4" /> Sign out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-3 px-4 text-sm text-secondary hover:text-white hover:bg-card rounded-sm transition-all"
                    >
                      <User className="w-4 h-4" /> Sign in / Register
                    </Link>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
