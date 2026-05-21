"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingCart, User, LogOut, ChevronDown, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { useCartStore } from "@/store/cartStore";
import { useShallow } from "zustand/react/shallow";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop#categories", label: "Categories" },
];

export function ShopNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { data: session } = useSession();
  const { itemCount, openDrawer } = useCartStore(
    useShallow((s) => ({ itemCount: s.itemCount(), openDrawer: s.openDrawer }))
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    if (!userMenuOpen) return;
    const handler = () => setUserMenuOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [userMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-[#060608]/95 backdrop-blur-xl border-b border-white/5 shadow-lg" : "bg-[#060608]/80 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative w-9 h-9 rounded-sm overflow-hidden border border-white/10 group-hover:border-[#E8A000]/50 transition-colors">
            <Image src="/images/logo/logo.png" alt="Speed Edge" fill sizes="36px" className="object-cover" />
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-base leading-none text-white tracking-tight">SPEED EDGE</div>
            <div className="text-[9px] text-[#E8A000] font-condensed tracking-widest uppercase">Auto Care</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative text-[#888899] hover:text-white text-sm font-medium transition-colors group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E8A000] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button
            onClick={openDrawer}
            className="relative flex items-center justify-center w-9 h-9 rounded-lg text-[#888899] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-[#E8A000] text-black text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          {/* User menu */}
          {session ? (
            <div className="relative hidden md:block" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#888899] hover:text-white hover:bg-white/5 transition-colors text-sm"
              >
                <User size={15} />
                <span className="max-w-[100px] truncate">{session.user.name?.split(" ")[0]}</span>
                <ChevronDown size={13} className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-1 w-48 bg-[#111114] border border-[#2A2A30] rounded-xl shadow-xl overflow-hidden"
                  >
                    <div className="px-3 py-2.5 border-b border-[#2A2A30]">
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
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#E8A000] hover:bg-[#E8A000]/10 transition-colors"
                        >
                          <Package size={14} />
                          Admin Panel
                        </Link>
                      )}
                    </div>
                    <div className="border-t border-[#2A2A30] py-1">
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
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/login"
                className="text-sm text-[#888899] hover:text-white transition-colors px-3 py-1.5"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-3 py-1.5 rounded-lg transition-colors"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 hover:border-[#E8A000]/40 text-[#888899] hover:text-white transition-all"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#0E0E10] border-t border-white/5"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm text-[#888899] hover:text-white hover:bg-white/5 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-white/5 space-y-1">
                {session ? (
                  <>
                    <Link href="/account" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#888899] hover:text-white hover:bg-white/5 transition-colors">
                      <User size={15} /> My Account
                    </Link>
                    <Link href="/account/orders" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#888899] hover:text-white hover:bg-white/5 transition-colors">
                      <Package size={15} /> My Orders
                    </Link>
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-[#888899] hover:text-red-400 hover:bg-red-400/5 transition-colors"
                    >
                      <LogOut size={15} /> Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm text-[#888899] hover:text-white hover:bg-white/5 transition-colors">
                      Sign in
                    </Link>
                    <Link href="/register" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[#E8A000] hover:bg-[#E8A000]/10 transition-colors">
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
