"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu, X, Phone, ChevronRight, ShoppingCart, User, LogOut,
  Package, ChevronDown, Search, Wrench, Snowflake, Paintbrush,
  CircleDot, Sparkles, ScanSearch, Shield,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { BUSINESS, SERVICES } from "@/lib/constants";
import { useCartStore } from "@/store/cartStore";
import { useShallow } from "zustand/react/shallow";

interface NavGrandChild { id: string; name: string; slug: string; }
interface NavChild { id: string; name: string; slug: string; children: NavGrandChild[]; }
interface NavRootCategory { id: string; name: string; slug: string; children: NavChild[]; }

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  maintenance: <Wrench className="w-4 h-4" />,
  repairs:     <Wrench className="w-4 h-4" />,
  ac:          <Snowflake className="w-4 h-4" />,
  paint:       <Paintbrush className="w-4 h-4" />,
  alignment:   <CircleDot className="w-4 h-4" />,
  detailing:   <Sparkles className="w-4 h-4" />,
  inspection:  <ScanSearch className="w-4 h-4" />,
  accident:    <Shield className="w-4 h-4" />,
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen]         = useState(false);
  const [servicesOpen, setServicesOpen]         = useState(false);
  const [categoriesOpen, setCategoriesOpen]     = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen]     = useState(false);
  const [navCategories, setNavCategories]       = useState<NavRootCategory[]>([]);
  const [searchQuery, setSearchQuery]           = useState("");
  const pathname  = usePathname();
  const router    = useRouter();
  const { data: session } = useSession();
  const { itemCount, openDrawer } = useCartStore(
    useShallow((s) => ({ itemCount: s.itemCount(), openDrawer: s.openDrawer }))
  );

  const isHome = pathname === "/";

  const servicesRef   = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const userRef       = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (categoriesRef.current && !categoriesRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setNavCategories)
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">

      {/* ── Tier 2: Main header (Logo + Search + Account) ── */}
      <div className="border-b border-gray-100">
        <div className="container-base py-3 flex items-center gap-4">
          {/* Logo */}
          <Link href={isHome ? "#hero" : "/"} className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative w-10 h-10 rounded overflow-hidden border border-gray-200 group-hover:border-red-300 transition-colors duration-200">
              <Image
                src="/images/logo/logo.png"
                alt="Speed Edge Auto Care"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-lg leading-none text-gray-900 tracking-tight font-bold">
                SPEED EDGE
              </div>
              <div className="text-[10px] text-[#DC2626] font-condensed tracking-widest uppercase font-semibold">
                Auto Care
              </div>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-auto">
            <div className="flex w-full rounded-md overflow-hidden border border-gray-200 hover:border-gray-300 focus-within:border-[#DC2626] transition-colors">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products and services..."
                className="flex-1 px-4 py-2.5 text-sm text-gray-700 outline-none bg-white placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="px-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors flex items-center"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0 ml-auto md:ml-0">
            {/* Phone (desktop) */}
            <a
              href={`tel:${BUSINESS.phone}`}
              className="hidden xl:flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#DC2626] transition-colors mr-2"
            >
              <Phone className="w-4 h-4 text-[#DC2626]" />
              <span className="font-medium">{BUSINESS.phone}</span>
            </a>

            {/* Cart */}
            <button
              onClick={openDrawer}
              className="relative flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:border-red-300 text-gray-600 hover:text-[#DC2626] transition-all duration-200"
              aria-label="Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-[#DC2626] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {/* User */}
            {session ? (
              <div className="relative hidden lg:block" ref={userRef}>
                <button
                  onClick={() => setUserMenuOpen((o) => !o)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded border border-gray-200 hover:border-red-300 text-gray-600 hover:text-gray-900 transition-all text-sm"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="max-w-[80px] truncate font-medium">{session.user.name?.split(" ")[0]}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden"
                    >
                      <div className="px-3 py-2.5 border-b border-gray-100">
                        <p className="text-xs font-semibold text-gray-800 truncate">{session.user.name}</p>
                        <p className="text-xs text-gray-400 truncate">{session.user.email}</p>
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
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                          >
                            <Icon size={14} />
                            {label}
                          </Link>
                        ))}
                        {["ADMIN", "SUPER_ADMIN"].includes(session.user.role) && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#DC2626] hover:bg-red-50 transition-colors"
                          >
                            <Package size={14} />
                            Admin Panel
                          </Link>
                        )}
                      </div>
                      <div className="border-t border-gray-100 py-1">
                        <button
                          onClick={() => signOut({ callbackUrl: "/" })}
                          className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors"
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
                className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded border border-gray-200 hover:border-red-300 text-gray-600 hover:text-[#DC2626] transition-all text-sm font-medium"
              >
                <User className="w-3.5 h-3.5" />
                Sign in
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded border border-gray-200 hover:border-red-300 text-gray-600 hover:text-[#DC2626] transition-all"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Tier 3: Primary navigation bar ── */}
      <div className="hidden lg:block bg-white border-b border-gray-100">
        <div className="container-base flex items-center justify-between">
          <nav className="flex items-center gap-1">
            {/* Home */}
            <Link
              href="/"
              className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 ${
                pathname === "/"
                  ? "text-[#DC2626] border-[#DC2626]"
                  : "text-gray-700 hover:text-[#DC2626] border-transparent hover:border-red-200"
              }`}
            >
              HOME
            </Link>

            {/* Services dropdown */}
            <div className="relative" ref={servicesRef}>
              <button
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                className="flex items-center gap-1 px-4 py-3 text-sm font-semibold text-gray-700 hover:text-[#DC2626] border-b-2 border-transparent hover:border-red-200 transition-colors"
              >
                SERVICES <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    className="absolute left-0 top-full bg-white border border-gray-100 rounded-xl shadow-lg w-64 py-2 z-50"
                  >
                    {SERVICES.map((service) => (
                      <a
                        key={service.id}
                        href={isHome ? `#services` : `/#services`}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#DC2626] hover:bg-red-50 transition-colors"
                      >
                        <span className="text-[#DC2626] flex-shrink-0">
                          {SERVICE_ICONS[service.id] ?? <Wrench className="w-4 h-4" />}
                        </span>
                        {service.title}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Categories mega-menu */}
            <div className="relative" ref={categoriesRef}>
              <button
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
                className={`flex items-center gap-1 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  pathname.startsWith("/shop/category")
                    ? "text-[#DC2626] border-[#DC2626]"
                    : "text-gray-700 hover:text-[#DC2626] border-transparent hover:border-red-200"
                }`}
              >
                CATEGORIES <ChevronDown className={`w-3.5 h-3.5 transition-transform ${categoriesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {categoriesOpen && navCategories.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    onMouseEnter={() => setCategoriesOpen(true)}
                    onMouseLeave={() => setCategoriesOpen(false)}
                    className="absolute left-0 top-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 p-5 min-w-[580px]"
                  >
                    <div className="grid grid-cols-4 gap-5">
                      {navCategories.map((root) => (
                        <div key={root.slug}>
                          <Link
                            href={`/shop/category/${root.slug}`}
                            onClick={() => setCategoriesOpen(false)}
                            className="block text-[11px] font-bold uppercase tracking-wider text-[#DC2626] mb-2.5 hover:underline"
                          >
                            {root.name}
                          </Link>
                          <ul className="space-y-1">
                            {root.children.map((child) => (
                              <li key={child.slug}>
                                <Link
                                  href={`/shop/category/${root.slug}/${child.slug}`}
                                  onClick={() => setCategoriesOpen(false)}
                                  className="block text-sm text-gray-600 hover:text-[#DC2626] transition-colors py-0.5"
                                >
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <Link
                        href="/shop"
                        onClick={() => setCategoriesOpen(false)}
                        className="text-xs text-gray-400 hover:text-[#DC2626] transition-colors font-medium"
                      >
                        View all products →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shop */}
            <Link
              href="/shop"
              className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 ${
                pathname === "/shop"
                  ? "text-[#DC2626] border-[#DC2626]"
                  : "text-gray-700 hover:text-[#DC2626] border-transparent hover:border-red-200"
              }`}
            >
              SHOP
            </Link>

            {/* About */}
            <Link
              href="/about"
              className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 ${
                pathname === "/about"
                  ? "text-[#DC2626] border-[#DC2626]"
                  : "text-gray-700 hover:text-[#DC2626] border-transparent hover:border-red-200"
              }`}
            >
              ABOUT
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 ${
                pathname === "/contact"
                  ? "text-[#DC2626] border-[#DC2626]"
                  : "text-gray-700 hover:text-[#DC2626] border-transparent hover:border-red-200"
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Book appointment CTA */}
          <Link
            href="/contact"
            className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded transition-colors my-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            Book Appointment
          </Link>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white border-b border-gray-100"
          >
            {/* Mobile search */}
            <div className="px-4 pt-3 pb-2">
              <form onSubmit={handleSearch} className="flex rounded-md overflow-hidden border border-gray-200">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 px-3 py-2.5 text-sm text-gray-700 outline-none"
                />
                <button type="submit" className="px-3 bg-[#DC2626] text-white">
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="container-base py-3 space-y-0.5">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: isHome ? "#services" : "/#services" },
                { label: "Shop", href: "/shop" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map(({ label, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {href.startsWith("/") && !href.startsWith("/#") ? (
                    <Link
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3 px-3 text-gray-700 hover:text-[#DC2626] hover:bg-red-50 rounded-md transition-all group"
                    >
                      <span className="text-sm font-semibold">{label}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#DC2626]" />
                    </Link>
                  ) : (
                    <a
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3 px-3 text-gray-700 hover:text-[#DC2626] hover:bg-red-50 rounded-md transition-all group"
                    >
                      <span className="text-sm font-semibold">{label}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#DC2626]" />
                    </a>
                  )}
                </motion.div>
              ))}

              {/* Mobile categories */}
              {navCategories.length > 0 && (
                <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.24 }}>
                  <button
                    onClick={() => setMobileCatsOpen((o) => !o)}
                    className="flex items-center justify-between w-full py-3 px-3 text-gray-700 hover:text-[#DC2626] hover:bg-red-50 rounded-md transition-all"
                  >
                    <span className="text-sm font-semibold">Categories</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileCatsOpen ? "rotate-180" : ""}`} />
                  </button>
                  {mobileCatsOpen && (
                    <div className="ml-3 mt-1 space-y-1 border-l-2 border-red-100 pl-3">
                      {navCategories.map((root) => (
                        <div key={root.slug}>
                          <Link
                            href={`/shop/category/${root.slug}`}
                            onClick={() => { setIsMobileMenuOpen(false); setMobileCatsOpen(false); }}
                            className="block py-1.5 text-sm font-semibold text-[#DC2626]"
                          >
                            {root.name}
                          </Link>
                          {root.children.map((child) => (
                            <Link
                              key={child.slug}
                              href={`/shop/category/${root.slug}/${child.slug}`}
                              onClick={() => { setIsMobileMenuOpen(false); setMobileCatsOpen(false); }}
                              className="block py-1 text-sm text-gray-600 hover:text-[#DC2626] pl-3 transition-colors"
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Mobile book appointment */}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold uppercase tracking-wider rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                Book Appointment
              </Link>

              {/* Auth */}
              <div className="pt-3 border-t border-gray-100 space-y-0.5">
                {session ? (
                  <>
                    <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-3 px-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-all">
                      <User className="w-4 h-4" /> My Account
                    </Link>
                    <Link href="/account/orders" onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-3 px-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-all">
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    <button onClick={() => signOut({ callbackUrl: "/" })}
                      className="flex items-center gap-2 w-full py-3 px-3 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-md transition-all">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </>
                ) : (
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-3 px-3 text-sm text-gray-600 hover:text-[#DC2626] hover:bg-red-50 rounded-md transition-all">
                    <User className="w-4 h-4" /> Sign in / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
