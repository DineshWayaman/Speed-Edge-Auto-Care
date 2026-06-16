"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import {
  ChevronLeft, ChevronRight, Phone, ShoppingBag,
  Wrench, Snowflake, Paintbrush, CircleDot, Sparkles,
  ScanSearch, Zap, Star, CheckCircle2, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import type { HeroSlide } from "@prisma/client";

const FALLBACK_SLIDES = [
  {
    id: "fallback-1",
    eyebrow: "Summer Sale — Up to 30% Off",
    headline: ["Sri Lanka's #1", "Auto Care", "Platform"],
    highlightLine: 2,
    sub: "Shop genuine parts, book expert services, and keep your vehicle in peak condition — all in one place.",
    cta: { label: "Shop Now", href: "/shop" },
    ctaAlt: { label: "Book a Service", href: "#contact" },
    trust: "500+ Happy Customers",
    stat: "10+ Years Experience",
    productEmoji: "🛢️",
    productLabel: "Motor Oils & Lubricants",
    imageUrl: null as string | null,
  },
  {
    id: "fallback-2",
    eyebrow: "OEM Genuine Parts — Nationwide Delivery",
    headline: ["Quality Parts", "Delivered to", "Your Door"],
    highlightLine: 2,
    sub: "From filters and spark plugs to shock absorbers — genuine parts for Toyota, Honda, Suzuki and more.",
    cta: { label: "Browse Parts", href: "/shop" },
    ctaAlt: { label: "View Services", href: "#services" },
    trust: "Genuine OEM Parts",
    stat: "98% Satisfaction Rate",
    productEmoji: "⚙️",
    productLabel: "Filters & Spare Parts",
    imageUrl: null as string | null,
  },
  {
    id: "fallback-3",
    eyebrow: "Professional Workshop — Colombo 05",
    headline: ["Expert Auto", "Service You", "Can Trust"],
    highlightLine: 2,
    sub: "Certified technicians, transparent pricing, and on-time delivery for all makes and models.",
    cta: { label: "Book Appointment", href: "#contact" },
    ctaAlt: { label: "Our Services", href: "#services" },
    trust: "Certified Technicians",
    stat: "8 Service Types",
    productEmoji: "🔧",
    productLabel: "Workshop Services",
    imageUrl: null as string | null,
  },
];

const QUICK_CATEGORIES = [
  { label: "Lubricants",  icon: <Zap className="w-4 h-4" />,        href: "/shop" },
  { label: "Oil Filters", icon: <CircleDot className="w-4 h-4" />,   href: "/shop" },
  { label: "Air Filters", icon: <Sparkles className="w-4 h-4" />,    href: "/shop" },
  { label: "Spare Parts", icon: <Wrench className="w-4 h-4" />,      href: "/shop" },
  { label: "Accessories", icon: <ShoppingBag className="w-4 h-4" />, href: "/shop" },
  { label: "AC Service",  icon: <Snowflake className="w-4 h-4" />,   href: "#contact" },
  { label: "Body Repair", icon: <Paintbrush className="w-4 h-4" />,  href: "#contact" },
  { label: "Inspections", icon: <ScanSearch className="w-4 h-4" />,  href: "#contact" },
];

const FALLBACK_EMOJIS = ["🛢️", "⚙️", "🔧"];
const FALLBACK_LABELS = ["Motor Oils & Lubricants", "Filters & Spare Parts", "Workshop Services"];

function mapDbSlide(s: HeroSlide, index: number) {
  const lines = [s.headlineLine1, s.headlineLine2, s.headlineLine3].filter(Boolean);
  return {
    id: s.id,
    eyebrow: s.eyebrow,
    headline: lines.length ? lines : [s.headlineLine1],
    highlightLine: s.highlightLine,
    sub: s.subtitle,
    cta: { label: s.primaryBtnText, href: s.primaryBtnHref },
    ctaAlt: s.secondaryBtnText && s.secondaryBtnHref
      ? { label: s.secondaryBtnText, href: s.secondaryBtnHref }
      : null,
    trust: s.trust,
    stat: s.stat,
    imageUrl: s.imageUrl,
    imageAlt: s.imageAlt,
    productEmoji: FALLBACK_EMOJIS[index % FALLBACK_EMOJIS.length],
    productLabel: FALLBACK_LABELS[index % FALLBACK_LABELS.length],
  };
}

interface HeroCarouselProps {
  slides?: HeroSlide[];
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const activeSlides =
    slides && slides.length > 0
      ? slides.map(mapDbSlide)
      : FALLBACK_SLIDES;

  return (
    <div id="hero">
      {/* ── Main carousel ── */}
      <section className="relative w-full bg-white overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".hero-dots" }}
          navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
          loop
          className="hero-swiper"
        >
          {activeSlides.map((slide, slideIndex) => (
            <SwiperSlide key={slide.id}>
              <div className="min-h-[560px] md:min-h-[620px] flex items-center relative overflow-hidden bg-white">

                {/* Subtle grid texture */}
                <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

                {/* Red radial accent — top right */}
                <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(220,38,38,0.08) 0%, transparent 60%)" }} />

                {/* Red accent block — far right edge */}
                <div className="absolute right-0 top-0 h-full w-[3px] bg-gradient-to-b from-transparent via-[#DC2626]/30 to-transparent hidden lg:block" />

                <div className="container-base relative z-10 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">

                  {/* ── Left: text ── */}
                  <div>
                    {/* Eyebrow badge */}
                    {slide.eyebrow && (
                      <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5 mb-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] flex-shrink-0" />
                        <span className="text-xs text-[#DC2626] font-semibold tracking-wide">{slide.eyebrow}</span>
                      </div>
                    )}

                    {/* Headline */}
                    <h1
                      className="font-display font-extrabold leading-[1.05] tracking-tight mb-5"
                      style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}
                    >
                      {slide.headline.map((line, i) => (
                        <span
                          key={i}
                          className={`block ${i === slide.highlightLine ? "text-[#DC2626]" : "text-gray-950"}`}
                        >
                          {line}
                        </span>
                      ))}
                    </h1>

                    {/* Sub-headline */}
                    {slide.sub && (
                      <p className="text-gray-500 text-[15px] leading-relaxed mb-8 max-w-[440px]">
                        {slide.sub}
                      </p>
                    )}

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={slide.cta.href}
                        className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold px-6 py-3 rounded-lg transition-all shadow-md shadow-red-100 hover:shadow-red-200 hover:-translate-y-0.5"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        {slide.cta.label}
                      </Link>
                      {slide.ctaAlt && (
                        <a
                          href={slide.ctaAlt.href}
                          className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 hover:border-red-200 text-gray-700 hover:text-[#DC2626] text-sm font-bold px-6 py-3 rounded-lg transition-all shadow-sm"
                        >
                          <Phone className="w-4 h-4" />
                          {slide.ctaAlt.label}
                        </a>
                      )}
                    </div>

                    {/* Trust signals */}
                    {(slide.trust || slide.stat) && (
                      <div className="flex flex-wrap items-center gap-3 mt-7">
                        <div className="flex items-center gap-1.5">
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500 font-semibold">4.9/5</span>
                        </div>
                        {slide.trust && (
                          <>
                            <span className="text-gray-200 select-none">·</span>
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626] flex-shrink-0" />
                              <span className="text-xs text-gray-500 font-medium">{slide.trust}</span>
                            </div>
                          </>
                        )}
                        {slide.stat && (
                          <>
                            <span className="text-gray-200 select-none">·</span>
                            <span className="text-xs text-gray-500 font-medium">{slide.stat}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* ── Right: image or product showcase card ── */}
                  <div className="hidden lg:flex justify-center lg:justify-end">
                    {slide.imageUrl ? (
                      /* Real image from admin */
                      <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/80 border border-gray-100">
                        <Image
                          src={slide.imageUrl}
                          alt={("imageAlt" in slide ? slide.imageAlt : undefined) || slide.headline[0]}
                          fill
                          className="object-cover"
                          priority={slideIndex === 0}
                          sizes="320px"
                        />
                        {/* Discount badge overlay */}
                        <div className="absolute top-3 right-3 bg-[#DC2626] text-white rounded-2xl px-3 py-2 shadow-lg shadow-red-300/50 text-center">
                          <p className="text-lg font-black leading-none">30%</p>
                          <p className="text-[9px] font-bold uppercase tracking-wide opacity-80">OFF</p>
                        </div>
                      </div>
                    ) : (
                      /* Fallback emoji card */
                      <div className="relative w-80 h-80">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-2xl shadow-gray-200/80 overflow-hidden">
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                            <div className="w-28 h-28 rounded-2xl bg-white shadow-md border border-gray-100 flex items-center justify-center">
                              <span className="text-6xl leading-none">{slide.productEmoji}</span>
                            </div>
                            <div className="text-center">
                              <p className="text-gray-800 font-bold text-base">{slide.productLabel}</p>
                              <p className="text-gray-400 text-sm mt-1">Available in our shop</p>
                            </div>
                            <Link
                              href="/shop"
                              className="mt-1 inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors shadow-md shadow-red-200"
                            >
                              Browse Products
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                        <div className="absolute -top-3 -right-3 bg-[#DC2626] text-white rounded-2xl px-3 py-2 shadow-lg shadow-red-300/50 text-center">
                          <p className="text-lg font-black leading-none">30%</p>
                          <p className="text-[9px] font-bold uppercase tracking-wide opacity-80">OFF</p>
                        </div>
                        <div className="absolute -bottom-3 -left-3 bg-white rounded-2xl px-3 py-2 shadow-lg border border-gray-100 flex items-center gap-2">
                          <span className="text-amber-400">⭐</span>
                          <div>
                            <p className="text-xs font-bold text-gray-800 leading-none">4.9/5</p>
                            <p className="text-[9px] text-gray-400">500+ reviews</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination dots */}
        <div className="hero-dots absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2" />

        {/* Nav arrows */}
        <button
          className="hero-prev absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white hover:bg-gray-50 border border-gray-200 hover:border-red-200 rounded-full hidden sm:flex items-center justify-center text-gray-500 hover:text-[#DC2626] shadow-sm transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          className="hero-next absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white hover:bg-gray-50 border border-gray-200 hover:border-red-200 rounded-full hidden sm:flex items-center justify-center text-gray-500 hover:text-[#DC2626] shadow-sm transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* ── Category quick-links bar ── */}
      <div className="bg-white border-y border-gray-100 shadow-sm">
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
