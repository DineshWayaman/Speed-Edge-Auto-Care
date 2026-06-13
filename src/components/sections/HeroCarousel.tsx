"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { ChevronLeft, ChevronRight, Phone, ShoppingBag, Wrench, Snowflake, Paintbrush, CircleDot, Sparkles, ScanSearch, Zap } from "lucide-react";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    eyebrow: "🔥 Summer Sale — Up to 30% Off Products",
    headline: "Sri Lanka's #1\nAuto Care\nPlatform",
    sub: "Shop genuine parts, book expert services, and keep your vehicle in peak condition — all in one place.",
    cta: { label: "Shop Now", href: "/shop" },
    ctaAlt: { label: "Book a Service", href: "#contact" },
    pill: { text: "500+ Happy Customers", icon: "⭐" },
    stat: { value: "10+", label: "Years Experience" },
    productEmoji: "🛢️",
    productLabel: "Motor Oils & Lubricants",
    productBg: "#FFF7ED",
    accentColor: "#DC2626",
  },
  {
    id: 2,
    eyebrow: "✅ OEM Genuine Parts — Nationwide Delivery",
    headline: "Quality Parts\nDelivered to\nYour Door",
    sub: "From filters and spark plugs to shock absorbers — genuine parts for Toyota, Honda, Suzuki and more.",
    cta: { label: "Browse Parts", href: "/shop" },
    ctaAlt: { label: "View Services", href: "#services" },
    pill: { text: "Genuine OEM Parts", icon: "🔩" },
    stat: { value: "98%", label: "Satisfaction Rate" },
    productEmoji: "⚙️",
    productLabel: "Filters & Spare Parts",
    productBg: "#F0FDF4",
    accentColor: "#DC2626",
  },
  {
    id: 3,
    eyebrow: "🚗 Professional Workshop — Colombo 05",
    headline: "Expert Auto\nService You\nCan Trust",
    sub: "Certified technicians, transparent pricing, and on-time delivery for all makes and models.",
    cta: { label: "Book Appointment", href: "#contact" },
    ctaAlt: { label: "Our Services", href: "#services" },
    pill: { text: "Certified Technicians", icon: "🏆" },
    stat: { value: "8", label: "Service Types" },
    productEmoji: "🔧",
    productLabel: "Workshop Services",
    productBg: "#EFF6FF",
    accentColor: "#DC2626",
  },
];

const QUICK_CATEGORIES = [
  { label: "Lubricants",      icon: <Zap className="w-4 h-4" />,         href: "/shop" },
  { label: "Oil Filters",     icon: <CircleDot className="w-4 h-4" />,    href: "/shop" },
  { label: "Air Filters",     icon: <Sparkles className="w-4 h-4" />,     href: "/shop" },
  { label: "Spare Parts",     icon: <Wrench className="w-4 h-4" />,       href: "/shop" },
  { label: "Accessories",     icon: <ShoppingBag className="w-4 h-4" />,  href: "/shop" },
  { label: "AC Service",      icon: <Snowflake className="w-4 h-4" />,    href: "#contact" },
  { label: "Body Repair",     icon: <Paintbrush className="w-4 h-4" />,   href: "#contact" },
  { label: "Inspections",     icon: <ScanSearch className="w-4 h-4" />,   href: "#contact" },
];

export default function HeroCarousel() {
  return (
    <div id="hero">
      {/* ── Main carousel ── */}
      <section className="relative w-full bg-[#111827] overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".hero-dots" }}
          navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
          loop
          className="hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="min-h-[520px] md:min-h-[560px] flex items-center relative overflow-hidden">
                {/* Background texture */}
                <div className="absolute inset-0 bg-dot-pattern opacity-[0.06] pointer-events-none" />
                {/* Subtle red glow */}
                <div
                  className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${slide.accentColor}22 0%, transparent 65%)` }}
                />

                <div className="container-base relative z-10 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

                  {/* ── Left: text ── */}
                  <div>
                    {/* Eyebrow */}
                    <div className="inline-flex items-center gap-2 bg-white/8 border border-white/10 rounded-full px-3.5 py-1.5 mb-6">
                      <span className="text-xs text-gray-300 font-medium">{slide.eyebrow}</span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-display font-extrabold text-white leading-[1.05] tracking-tight mb-4"
                      style={{ fontSize: "clamp(2.4rem, 5.5vw, 4rem)" }}>
                      {slide.headline.split("\n").map((line, i) => (
                        <span key={i} className={`block ${i === 2 ? "text-[#DC2626]" : ""}`}>{line}</span>
                      ))}
                    </h1>

                    {/* Sub */}
                    <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md">
                      {slide.sub}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-3">
                      <Link href={slide.cta.href}
                        className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-red-900/30">
                        <ShoppingBag className="w-4 h-4" />
                        {slide.cta.label}
                      </Link>
                      <a href={slide.ctaAlt.href}
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors">
                        <Phone className="w-4 h-4" />
                        {slide.ctaAlt.label}
                      </a>
                    </div>

                    {/* Trust pill */}
                    <div className="flex items-center gap-2 mt-7">
                      <span className="text-base">{slide.pill.icon}</span>
                      <span className="text-xs text-gray-400 font-medium">{slide.pill.text}</span>
                      <span className="mx-2 text-gray-600">·</span>
                      <span className="text-xs text-gray-400 font-medium">{slide.stat.value} {slide.stat.label}</span>
                    </div>
                  </div>

                  {/* ── Right: product showcase card ── */}
                  <div className="hidden lg:flex justify-center lg:justify-end">
                    <div className="relative w-80 h-80">
                      {/* Main card */}
                      <div className="absolute inset-0 rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
                        style={{ background: slide.productBg }}>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                          <span className="text-8xl leading-none">{slide.productEmoji}</span>
                          <div className="text-center">
                            <p className="text-gray-600 font-bold text-base">{slide.productLabel}</p>
                            <p className="text-gray-400 text-sm mt-1">Available in our shop</p>
                          </div>
                          <Link href="/shop"
                            className="mt-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors">
                            Browse Products
                          </Link>
                        </div>
                      </div>

                      {/* Floating discount badge */}
                      <div className="absolute -top-3 -right-3 bg-[#DC2626] text-white rounded-2xl px-3 py-2 shadow-lg text-center">
                        <p className="text-lg font-black leading-none">30%</p>
                        <p className="text-[9px] font-bold uppercase tracking-wide opacity-80">OFF</p>
                      </div>

                      {/* Floating rating */}
                      <div className="absolute -bottom-3 -left-3 bg-white rounded-2xl px-3 py-2 shadow-lg border border-gray-100 flex items-center gap-2">
                        <span className="text-amber-400 text-sm">⭐</span>
                        <div>
                          <p className="text-xs font-bold text-gray-800 leading-none">4.9/5</p>
                          <p className="text-[9px] text-gray-400">500+ reviews</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination dots */}
        <div className="hero-dots absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2" />

        {/* Nav arrows */}
        <button className="hero-prev absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full hidden sm:flex items-center justify-center text-white transition-all" aria-label="Prev">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button className="hero-next absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white/10 hover:bg-white/20 border border-white/15 rounded-full hidden sm:flex items-center justify-center text-white transition-all" aria-label="Next">
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* ── Category quick-links bar ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="container-base">
          <div className="flex items-stretch overflow-x-auto scrollbar-none">
            {QUICK_CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="flex flex-col items-center gap-1.5 px-4 sm:px-5 py-4 min-w-max text-gray-500 hover:text-[#DC2626] hover:bg-red-50 border-b-2 border-transparent hover:border-[#DC2626] transition-all duration-200 group flex-1"
              >
                <span className="text-gray-400 group-hover:text-[#DC2626] transition-colors">
                  {cat.icon}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
