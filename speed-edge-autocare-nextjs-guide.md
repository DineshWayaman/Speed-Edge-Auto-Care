# Speed Edge Auto Care — Next.js 15 Website Design & Development Guide
> **For GitHub Copilot:** This is the single source of truth for building the Speed Edge Auto Care static business website. Follow every section precisely — design tokens, component structure, SEO setup, copy, and file organization are all defined here. Do not deviate unless explicitly instructed.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Tech Stack & Setup](#2-tech-stack--setup)
3. [Project Structure](#3-project-structure)
4. [Design System](#4-design-system)
5. [SEO & Metadata Configuration](#5-seo--metadata-configuration)
6. [Page Architecture — All Sections](#6-page-architecture--all-sections)
7. [Component Specifications](#7-component-specifications)
8. [Animations & Interactions](#8-animations--interactions)
9. [Responsive Behavior](#9-responsive-behavior)
10. [Accessibility Requirements](#10-accessibility-requirements)
11. [Performance Requirements](#11-performance-requirements)
12. [Deployment Notes](#12-deployment-notes)
13. [Final Checklist](#13-final-checklist)

---

## 1. Project Overview

**Business Name:** Speed Edge Auto Care  
**Business Type:** Multi-brand automotive service center  
**Target Market:** Sri Lanka — vehicle owners seeking premium, reliable auto care  
**Website Goal:** Static showcase site to build credibility, present services, and drive phone/WhatsApp inquiries  
**Scope:** Single-page layout (all sections on homepage). No e-commerce, no product catalog, no CMS at launch.

### Brand Personality
- **Professional & Trustworthy** — customers entrust their most valuable assets
- **Fast & Efficient** — "Speed Edge" signals precision and performance
- **Modern & Premium** — above average vs typical Sri Lankan auto workshops
- **Approachable** — clear, friendly, jargon-free communication

---

## 2. Tech Stack & Setup

### Stack
| Layer | Technology |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Language | **TypeScript** (strict mode) |
| Styling | **Tailwind CSS v4** |
| Animations | **Framer Motion v11** |
| Icons | **Lucide React** |
| Fonts | **Google Fonts** via `next/font/google` |
| Form handling | **Formspree** (static form endpoint) |
| Images | **next/image** with WebP optimization |
| Deployment | **Vercel** (recommended) or any Node host |

### Initial Setup Commands

```bash
npx create-next-app@latest speed-edge-autocare \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --turbopack

cd speed-edge-autocare

# Install additional dependencies
npm install framer-motion lucide-react
```

### `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizeCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1920],
  },
};

export default nextConfig;
```

### `tsconfig.json` (strict settings — keep as generated, ensure these are set)

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

---

## 3. Project Structure

```
speed-edge-autocare/
├── src/
│   ├── app/
│   │   ├── layout.tsx           ← Root layout: fonts, metadata, global styles
│   │   ├── page.tsx             ← Homepage: assembles all sections
│   │   ├── globals.css          ← Tailwind base + CSS custom properties
│   │   ├── sitemap.ts           ← Auto-generated sitemap
│   │   └── robots.ts            ← robots.txt config
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── WhyUsSection.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/
│   │       ├── SectionLabel.tsx
│   │       ├── AnimatedCounter.tsx
│   │       ├── ServiceCard.tsx
│   │       ├── TestimonialCard.tsx
│   │       ├── WhatsAppButton.tsx   ← Floating fixed button
│   │       └── ScrollReveal.tsx     ← Framer Motion wrapper
│   ├── lib/
│   │   ├── constants.ts         ← Business info, nav links, services data, etc.
│   │   └── fonts.ts             ← next/font/google configuration
│   └── types/
│       └── index.ts             ← Shared TypeScript interfaces
├── public/
│   ├── images/
│   │   ├── logo/
│   │   │   ├── logo.png
│   │   │   └── logo-white.png
│   │   ├── hero/
│   │   │   └── hero-bg.jpg
│   │   ├── about/
│   │   ├── services/
│   │   ├── gallery/
│   │   └── team/
│   ├── favicon.ico
│   └── og-image.jpg             ← 1200×630px Open Graph image
└── .env.local                   ← FORMSPREE_ID etc.
```

---

## 4. Design System

### 4.1 Fonts — `src/lib/fonts.ts`

```ts
import { Bebas_Neue, Barlow, Barlow_Condensed } from "next/font/google";

export const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-condensed",
  display: "swap",
});
```

Apply in `src/app/layout.tsx`:
```tsx
import { bebasNeue, barlow, barlowCondensed } from "@/lib/fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable}`}
    >
      <body className="font-body bg-base text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
```

### 4.2 CSS Custom Properties + Tailwind Config — `src/app/globals.css`

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-brand:          #E8A000;
  --color-brand-dark:     #C07800;
  --color-brand-light:    #FFD166;

  --color-base:           #0D0D0D;
  --color-surface:        #161616;
  --color-elevated:       #1F1F1F;
  --color-light:          #F5F5F0;

  --color-text-primary:   #F0EFE9;
  --color-text-secondary: #A8A49A;
  --color-text-dark:      #1A1A1A;
  --color-text-muted:     #6B6862;

  --color-border:         #2A2A2A;
  --color-border-light:   #E0DEDA;
  --color-whatsapp:       #25D366;
  --color-accent-green:   #2ECC71;

  /* Typography */
  --font-display:    var(--font-display);
  --font-body:       var(--font-body);
  --font-condensed:  var(--font-condensed);

  /* Spacing & Radii */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   20px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-glow:  0 0 30px rgba(232, 160, 0, 0.25);
  --shadow-card:  0 2px 20px rgba(0, 0, 0, 0.5);
  --shadow-lg:    0 8px 32px rgba(0, 0, 0, 0.6);
}

/* Base resets */
html {
  scroll-behavior: smooth;
}

* {
  box-sizing: border-box;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Custom utility classes */
.section-py {
  padding-top: clamp(4rem, 8vw, 7rem);
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.container-base {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding-left: clamp(1.25rem, 5vw, 2rem);
  padding-right: clamp(1.25rem, 5vw, 2rem);
}

.text-hero {
  font-size: clamp(3.5rem, 8vw, 7rem);
  font-family: var(--font-display);
  line-height: 1.0;
  letter-spacing: -0.01em;
}

.gradient-brand {
  background: linear-gradient(135deg, #E8A000, #FFD166);
}

.gradient-hero {
  background: linear-gradient(135deg, #0D0D0D 0%, #1A1200 60%, #0D0D0D 100%);
}
```

### 4.3 TypeScript Types — `src/types/index.ts`

```ts
export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  vehicle: string;
  rating: number;
  quote: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}
```

### 4.4 Constants — `src/lib/constants.ts`

```ts
import type { ServiceItem, TestimonialItem, StatItem, NavLink } from "@/types";

export const BUSINESS = {
  name: "Speed Edge Auto Care",
  tagline: "Precision. Performance. Trust.",
  phone: "+94 XX XXX XXXX",       // ← Replace
  whatsapp: "94XXXXXXXXX",         // ← Replace (no + sign, no spaces)
  email: "info@speededgeautocare.lk",
  address: "[Street Address], [City], Sri Lanka",  // ← Replace
  mapEmbedUrl: "https://maps.google.com/maps?...", // ← Replace with actual embed URL
  hours: "Monday – Saturday: 8:00 AM – 6:00 PM",
  social: {
    facebook: "https://facebook.com/speededgeautocare",
    instagram: "https://instagram.com/speededgeautocare",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home",     href: "#hero" },
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Contact",  href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "maintenance",
    icon: "🔧",
    title: "Periodic Maintenance",
    description:
      "Oil changes, filter replacements, fluid top-ups, and full inspection to keep your vehicle in peak condition. Recommended every 5,000–10,000 km.",
  },
  {
    id: "repairs",
    icon: "🛠️",
    title: "General Repairs",
    description:
      "From engine diagnostics to suspension work, our certified technicians handle all types of mechanical faults with precision and speed.",
  },
  {
    id: "ac",
    icon: "❄️",
    title: "AC Maintenance & Repair",
    description:
      "Gas recharging, compressor servicing, leak detection, and full air conditioning system overhaul to keep you cool on the road.",
  },
  {
    id: "paint",
    icon: "🎨",
    title: "Body Paint & Dent Repair",
    description:
      "Professional-grade colour matching and dent removal to restore your vehicle's exterior to showroom condition.",
  },
  {
    id: "alignment",
    icon: "⭕",
    title: "Wheel Alignment & Balancing",
    description:
      "Precision laser alignment and wheel balancing to prevent tyre wear and ensure a smoother, safer, more fuel-efficient drive.",
  },
  {
    id: "detailing",
    icon: "✨",
    title: "Full Body Wash & Detailing",
    description:
      "Interior and exterior detailing services that clean, polish, and protect your vehicle — leaving it looking and feeling brand new.",
  },
  {
    id: "inspection",
    icon: "🔍",
    title: "Vehicle Inspections",
    description:
      "Pre-purchase inspections, emission checks, and full diagnostic scans to give you a complete picture of your vehicle's health.",
  },
  {
    id: "accident",
    icon: "🛡️",
    title: "Accident Repairs",
    description:
      "Structural repairs, panel beating, and full restoration work performed to manufacturer standards after collisions or accidents.",
  },
];

export const STATS: StatItem[] = [
  { value: 500,  suffix: "+", label: "Happy Customers" },
  { value: 10,   suffix: "+", label: "Years of Service" },
  { value: 8,    suffix: "",  label: "Services Offered" },
  { value: 98,   suffix: "%", label: "Customer Satisfaction" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Kasun Perera",
    vehicle: "Toyota Aqua, 2020",
    rating: 5,
    quote:
      "Speed Edge completely transformed my car's condition. The team was professional, honest, and delivered on time. I won't take my car anywhere else in Colombo!",
  },
  {
    id: "t2",
    name: "Dilini Jayawardena",
    vehicle: "Honda Fit, 2018",
    rating: 5,
    quote:
      "Excellent AC repair service — quick diagnosis, genuine parts, and fair pricing. I was back on the road within a few hours. Highly recommended!",
  },
  {
    id: "t3",
    name: "Nimal Fernando",
    vehicle: "Suzuki Swift, 2021",
    rating: 5,
    quote:
      "I was nervous about the body paint repair after my accident, but the result was flawless. You genuinely cannot tell there was any damage. Outstanding craftsmanship!",
  },
  {
    id: "t4",
    name: "Ruwan Dissanayake",
    vehicle: "Mitsubishi Outlander, 2017",
    rating: 5,
    quote:
      "Brought in my SUV for its 50,000 km service. Thorough inspection report, transparent billing, and the car drives better than it has in years. Great team!",
  },
];

export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Speed Edge Auto Care, I would like to book a service."
);
```

---

## 5. SEO & Metadata Configuration

### Root Layout Metadata — `src/app/layout.tsx`

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.speededgeautocare.lk"),
  title: {
    default: "Speed Edge Auto Care | Professional Car Service & Repairs in Sri Lanka",
    template: "%s | Speed Edge Auto Care",
  },
  description:
    "Speed Edge Auto Care offers expert car servicing, repairs, AC maintenance, body paint, wheel alignment and more in [City], Sri Lanka. Trusted by hundreds of vehicle owners. Book your appointment today.",
  keywords: [
    "car service Sri Lanka",
    "auto repair Sri Lanka",
    "vehicle maintenance Colombo",
    "car workshop Sri Lanka",
    "body paint repair",
    "wheel alignment Sri Lanka",
    "AC repair car Sri Lanka",
    "car wash Sri Lanka",
    "Speed Edge Auto Care",
    "periodic maintenance",
  ],
  authors: [{ name: "Speed Edge Auto Care" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.speededgeautocare.lk",
    title: "Speed Edge Auto Care | Expert Car Service in Sri Lanka",
    description:
      "Professional car servicing, repairs, and auto care solutions in [City], Sri Lanka. Fast, reliable, and affordable.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Speed Edge Auto Care — Professional Car Service in Sri Lanka",
      },
    ],
    siteName: "Speed Edge Auto Care",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Speed Edge Auto Care | Expert Car Service in Sri Lanka",
    description:
      "Professional car servicing, repairs, and auto care solutions in Sri Lanka.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://www.speededgeautocare.lk",
  },
};
```

### Local Business JSON-LD Schema

Create `src/components/SchemaMarkup.tsx` as a Server Component:

```tsx
export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Speed Edge Auto Care",
    image: "https://www.speededgeautocare.lk/images/logo/logo.png",
    url: "https://www.speededgeautocare.lk",
    telephone: "+94XXXXXXXXX",
    address: {
      "@type": "PostalAddress",
      streetAddress: "[Street Address]",
      addressLocality: "[City]",
      addressRegion: "[Province]",
      postalCode: "[Postal Code]",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "[LAT]",
      longitude: "[LONG]",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/speededgeautocare",
      "https://www.instagram.com/speededgeautocare",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

Import `<SchemaMarkup />` inside `<head>` via `layout.tsx`.

### Sitemap — `src/app/sitemap.ts`

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.speededgeautocare.lk",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

### Robots — `src/app/robots.ts`

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.speededgeautocare.lk/sitemap.xml",
  };
}
```

---

## 6. Page Architecture — All Sections

### `src/app/page.tsx` — Homepage Assembly

```tsx
import Navbar            from "@/components/layout/Navbar";
import Footer            from "@/components/layout/Footer";
import HeroSection       from "@/components/sections/HeroSection";
import AboutSection      from "@/components/sections/AboutSection";
import ServicesSection   from "@/components/sections/ServicesSection";
import WhyUsSection      from "@/components/sections/WhyUsSection";
import StatsSection      from "@/components/sections/StatsSection";
import GallerySection    from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection    from "@/components/sections/ContactSection";
import WhatsAppButton    from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyUsSection />
        <StatsSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
```

> **Note:** All section components are **React Server Components** by default (no `"use client"` directive) unless they use browser APIs, state, or Framer Motion. Only add `"use client"` to components that require it (Navbar mobile menu, AnimatedCounter, ContactForm, ScrollReveal wrappers).

---

### SECTION: Navbar — `src/components/layout/Navbar.tsx`

**`"use client"` — required for scroll state and mobile toggle**

**Structure:**
```
[Top Info Bar — hidden on mobile]
  Left: Phone icon + tel link
  Center: Opening hours
  Right: Facebook + Instagram icon links

[Main Nav Bar]
  Left: Logo image (next/image)
  Center (desktop): Nav links
  Right: "Book a Service" CTA + Hamburger (mobile)
```

**Scroll behavior:** Add `scrolled` state via `useEffect` + `window.addEventListener('scroll', ...)`. On scroll > 80px, apply `bg-base/95 backdrop-blur-md border-b border-border shadow-lg`. Transition with `transition-all duration-300`.

**Mobile menu:** Full-screen overlay, slides down from top. Use Framer Motion `AnimatePresence` + `motion.div` with `initial={{ opacity: 0, y: -20 }}` → `animate={{ opacity: 1, y: 0 }}`.

**Nav link active state:** Use Next.js `usePathname()` + hash detection to apply `text-brand` to active section.

**"Book a Service" button:**
```tsx
<a
  href="#contact"
  className="
    bg-gradient-to-r from-brand to-brand-light
    text-black font-bold text-sm uppercase tracking-widest
    px-5 py-2.5 rounded-full
    transition-all duration-150
    hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(232,160,0,0.4)]
  "
>
  Book a Service
</a>
```

---

### SECTION: Hero — `src/components/sections/HeroSection.tsx`

**Server Component**

**Full viewport height, dark overlay on background image:**
```tsx
<section
  id="hero"
  className="relative min-h-screen flex items-center overflow-hidden"
>
  {/* Background image */}
  <Image
    src="/images/hero/hero-bg.jpg"
    alt="Speed Edge Auto Care workshop interior"
    fill
    priority
    className="object-cover object-center"
    sizes="100vw"
  />
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-[#1A1200]/80 to-black/90" />

  {/* Content */}
  <div className="container-base relative z-10 pt-24">
    ...
  </div>
</section>
```

**Hero content (left-aligned on desktop, centered on mobile):**

```
[Small label — uppercase, amber, condensed font, letter-spacing widest]
  "TRUSTED AUTO CARE IN SRI LANKA"

[H1 — Bebas Neue (font-display), text-hero, white, tight leading]
  "WHERE PRECISION
   MEETS PERFORMANCE"

[Lead paragraph — body font, text-lg/xl, text-secondary, max-w-xl]
  "Expert car servicing, repairs, and maintenance for all vehicle makes and models.
   Your vehicle deserves the best — and that's exactly what we deliver."

[CTA row — flex gap-4, flex-wrap]
  [Primary button] "Book a Service" → #contact
  [Secondary/outline button] "Explore Services" → #services

[Trust badges — flex row, gap-6, mt-10, flex-wrap]
  🔧 Certified Technicians
  🚗 All Vehicle Brands  
  ⭐ 500+ Happy Customers
  📍 [City], Sri Lanka
```

**SEO note:** The `<h1>` tag must contain: `"Where Precision Meets Performance — Speed Edge Auto Care"`. The visual display text can use `aria-hidden` decorative spans. One `<h1>` per page only.

**Scroll indicator (bottom center, animated bounce):**
```tsx
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
  <ChevronDown className="w-6 h-6 text-brand" />
</div>
```

---

### SECTION: About — `src/components/sections/AboutSection.tsx`

**Server Component**  
**Background:** `bg-light` (off-white contrast break from dark hero)

```
[Section Label — amber]  "ABOUT US"
[H2 — dark, font-display]
  "More Than Just a Workshop — We're Your Car Care Partner"
```

**Two-column layout (desktop): text left (55%) | image right (45%)**

**Left — Body copy:**
```
Paragraph 1:
"At Speed Edge Auto Care, we believe your vehicle is more than just a machine — it's
your daily companion. Since our founding, we have been committed to delivering
workshop-grade expertise with dealership-level professionalism, right here in [City]."

Paragraph 2:
"Our team of experienced, certified technicians works across all makes and models —
Japanese, European, Korean, and local — using the latest diagnostic tools and
high-quality parts to keep your vehicle running at its best."
```

**Three key points (icon + bold title + short text):**
```
🏆 Expert Technicians
   Industry-trained professionals with years of hands-on experience across all vehicle brands.

🔩 Quality Parts & Products
   We use only OEM-grade and manufacturer-approved parts to ensure lasting performance.

⏱️ Fast Turnaround
   We respect your time. Most standard services are completed same-day without compromise.
```

**Right — Image:**
- `<Image src="/images/about/workshop.jpg" />` with `rounded-xl`
- Left accent: `border-l-4 border-brand pl-0` applied to image wrapper (or a decorative amber vertical bar positioned absolutely)

---

### SECTION: Services — `src/components/sections/ServicesSection.tsx`

**Server Component**  
**Background:** `bg-surface` (dark)

**Header (centered):**
```
[Section Label] "OUR SERVICES"
[H2] "Everything Your Vehicle Needs, Under One Roof"
[Subheading — text-secondary] "From routine maintenance to complex repairs — we've got you covered."
```

**Services grid:** Import `SERVICES` from constants. Map over array and render `<ServiceCard />` for each.

**Grid classes:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`

**`src/components/ui/ServiceCard.tsx` (Server Component):**
```tsx
interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

// Card structure:
// - bg-elevated border border-border rounded-xl p-8
// - group class on card wrapper for hover coordination
// - Top amber line: absolute top border that scales on group-hover
// - Icon: text-4xl mb-4
// - Title: font-body font-bold text-xl text-primary mb-3
// - Description: text-base text-secondary leading-relaxed
// - On hover: -translate-y-1.5, border-brand, shadow-[var(--shadow-glow)]
// - CTA: "Learn More →" text-brand text-sm font-semibold mt-4 (scrolls to #contact)
```

CSS for the top sliding border effect:
```tsx
// Pseudo-element via a real div inside the card:
<div className="absolute top-0 left-0 right-0 h-[3px] gradient-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-xl" />
```

---

### SECTION: Why Choose Us — `src/components/sections/WhyUsSection.tsx`

**Server Component**  
**Background:** `bg-base` with subtle CSS grid pattern overlay

```tsx
// Diagonal dot pattern overlay (CSS):
<div className="absolute inset-0 opacity-[0.03]"
  style={{
    backgroundImage: "radial-gradient(circle, #E8A000 1px, transparent 1px)",
    backgroundSize: "32px 32px"
  }}
/>
```

**Header:**
```
[Section Label] "WHY CHOOSE US"
[H2] "The Speed Edge Difference"
[Subheading] "We don't just fix cars. We build trust, one service at a time."
```

**Two-column layout (desktop): feature list (55%) | image with stat badge (45%)**

**Left — 6 feature points:**
```tsx
// Each item: flex items-start gap-4
// Icon: amber checkmark circle (CheckCircle2 from lucide-react, text-brand w-6 h-6 mt-0.5 shrink-0)
// Text: bold title + description paragraph
```

```
✅ Certified & Experienced Team
   Industry-trained professionals with years of real-world experience across all vehicle brands.

✅ Transparent Pricing
   No hidden costs, no surprise bills. We provide clear estimates upfront and keep you informed.

✅ Genuine Parts Guarantee
   Authentic OEM-compatible parts to ensure your repairs last and maintain your vehicle's warranty.

✅ State-of-the-Art Equipment
   Latest diagnostic and service equipment for the most accurate, efficient care available.

✅ Fast & Reliable Turnaround
   Most services are completed same-day. We always give you an honest timeline, upfront.

✅ All Makes & Models Welcome
   Japanese, European, Korean, or local — our team handles the full spectrum of vehicles equally.
```

**Right — image with overlapping stat badge:**
```tsx
<div className="relative">
  <Image src="/images/about/team.jpg" alt="Speed Edge Auto Care team" className="rounded-xl" />
  
  {/* Overlapping amber badge — absolute positioned bottom-left */}
  <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-brand to-brand-light
                  text-black rounded-2xl p-6 shadow-xl min-w-[140px] text-center">
    <div className="font-display text-5xl leading-none">10+</div>
    <div className="font-condensed text-xs font-bold uppercase tracking-widest mt-1">
      Years of<br/>Experience
    </div>
  </div>
</div>
```

---

### SECTION: Stats — `src/components/sections/StatsSection.tsx`

**`"use client"` — required for AnimatedCounter**  
**Background:** `bg-brand` (solid amber full-width strip)

**Layout:** `grid grid-cols-2 lg:grid-cols-4 gap-8 py-16`  
**Text color:** `text-black`

Import `STATS` from constants. For each stat render:
```tsx
<div className="text-center">
  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
  <div className="font-condensed text-xs font-bold uppercase tracking-[0.2em] mt-2 opacity-75">
    {stat.label}
  </div>
</div>
```

**`src/components/ui/AnimatedCounter.tsx`:**
```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { current = value; clearInterval(timer); }
      setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="font-display text-6xl lg:text-7xl leading-none tracking-tight">
      {count}{suffix}
    </div>
  );
}
```

---

### SECTION: Gallery — `src/components/sections/GallerySection.tsx`

**Server Component**  
**Background:** `bg-surface`

**Header:**
```
[Section Label] "OUR WORK"
[H2] "See the Speed Edge Standard in Action"
[Subheading] "Every vehicle that leaves our workshop meets our highest standard of care."
```

**Gallery grid:** CSS columns masonry layout
```tsx
<div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
  {galleryImages.map((img) => (
    <div key={img.id} className="group relative overflow-hidden rounded-xl break-inside-avoid cursor-pointer">
      <Image
        src={img.src}
        alt={img.alt}
        width={600}
        height={img.height}
        loading="lazy"
        className="w-full transition-transform duration-500 group-hover:scale-105"
      />
      {/* Amber hover overlay */}
      <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <ZoomIn className="w-8 h-8 text-white drop-shadow-lg" />
      </div>
    </div>
  ))}
</div>
```

**Gallery images array (placeholder — replace with actual photos):**
```ts
const galleryImages = [
  { id: "g1", src: "/images/gallery/gallery-1.jpg", alt: "Engine oil service at Speed Edge Auto Care", height: 350 },
  { id: "g2", src: "/images/gallery/gallery-2.jpg", alt: "Car AC system repair and recharge", height: 280 },
  { id: "g3", src: "/images/gallery/gallery-3.jpg", alt: "Professional body paint work in progress", height: 420 },
  { id: "g4", src: "/images/gallery/gallery-4.jpg", alt: "Wheel alignment precision service", height: 300 },
  { id: "g5", src: "/images/gallery/gallery-5.jpg", alt: "Full vehicle detailing and wash", height: 380 },
  { id: "g6", src: "/images/gallery/gallery-6.jpg", alt: "Diagnostic scan of vehicle systems", height: 320 },
  { id: "g7", src: "/images/gallery/gallery-7.jpg", alt: "Suspension and brake repair work", height: 360 },
  { id: "g8", src: "/images/gallery/gallery-8.jpg", alt: "Workshop team at Speed Edge Auto Care", height: 300 },
];
```

---

### SECTION: Testimonials — `src/components/sections/TestimonialsSection.tsx`

**Server Component**  
**Background:** `bg-light` (off-white)

**Header:**
```
[Section Label — amber on light bg] "TESTIMONIALS"
[H2 — dark] "What Our Customers Say"
[Subheading — muted] "Don't just take our word for it — hear from the drivers who trust us."
```

**Testimonial grid:** `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`

Import `TESTIMONIALS` from constants. Map over and render `<TestimonialCard />` for each.

**`src/components/ui/TestimonialCard.tsx` (Server Component):**
```tsx
// Card: bg-white rounded-xl p-6 shadow-md border border-border-light
// Stars: flex row of ★ in text-brand
// Quote: italic text-text-dark leading-relaxed mb-4
// Name: font-bold text-text-dark
// Vehicle: text-sm text-text-muted
// Small "Verified Review" badge: text-xs text-accent-green font-medium flex items-center gap-1
```

---

### SECTION: Contact — `src/components/sections/ContactSection.tsx`

**Server Component** (form component inside is `"use client"`)  
**Background:** `bg-base`

**Header:**
```
[Section Label] "GET IN TOUCH"
[H2] "Ready to Book Your Next Service?"
[Subheading] "Reach out via phone, WhatsApp, or fill in the form below — we'll get back to you promptly."
```

**Two-column layout (desktop): contact info + map (left) | inquiry form (right)**

**Left — Contact Info Block:**
```tsx
// Each item: flex items-start gap-3, icon (lucide, text-brand), text block
```
```
📍 Address:     [Street Address], [City], Sri Lanka
📞 Phone:       +94 XX XXX XXXX  (href="tel:+94XXXXXXXXX")
💬 WhatsApp:    Chat with us  (href="https://wa.me/94XXXXXXXXX?text=...")
📧 Email:       info@speededgeautocare.lk  (href="mailto:...")
🕐 Hours:       Monday – Saturday: 8:00 AM – 6:00 PM | Sunday: Closed
```

**WhatsApp prominent button:**
```tsx
<a
  href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold px-6 py-3 rounded-full
             hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-150"
>
  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
</a>
```

**Google Maps iframe:**
```tsx
<iframe
  src={BUSINESS.mapEmbedUrl}
  width="100%"
  height="280"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="rounded-xl border-0 w-full"
  title="Speed Edge Auto Care location on Google Maps"
/>
```

**Right — Inquiry Form — `src/components/ui/ContactForm.tsx` (`"use client"`):**

```tsx
"use client";
import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    
    const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    setSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
      form.reset();
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-16 h-16 text-brand mx-auto mb-4" />
        <h3 className="font-display text-3xl text-primary mb-2">Message Sent!</h3>
        <p className="text-secondary">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      {/* Phone */}
      {/* Email */}
      {/* Vehicle */}
      {/* Service select (all 8 services as options + Other) */}
      {/* Message textarea */}
      {/* Submit button — full width, primary style */}
    </form>
  );
}
```

**Form fields:** name (required), phone (required, type="tel"), email (type="email"), vehicle, service (select), message (textarea rows=4). All inputs styled with `bg-elevated border border-border rounded-lg text-primary font-body text-base px-4 py-3 w-full focus:border-brand focus:ring-2 focus:ring-brand/15 outline-none transition-all`.

---

### SECTION: Footer — `src/components/layout/Footer.tsx`

**Server Component**  
**Background:** `#0A0A0A` with `border-t-2 border-brand` amber top accent line

**4-column grid desktop → 2-column tablet → stacked mobile:**

```
Column 1 — Brand:
  Logo (white version)
  Tagline: "Precision. Performance. Trust."
  Short description (2 sentences)
  Social icons: Facebook, Instagram (lucide or SVG)

Column 2 — Quick Links:
  Section title: "Quick Links"
  Links: Home, About Us, Services, Gallery, Contact
  (all are anchor links #hero, #about, etc.)

Column 3 — Our Services:
  Section title: "Services"
  List: all 8 service names as plain text (no links)

Column 4 — Contact:
  Section title: "Contact Us"
  Address, Phone (tel: link), Email (mailto: link), Hours
  Small WhatsApp button
```

**Bottom bar:**
```
© 2025 Speed Edge Auto Care. All Rights Reserved.  |  Developed by [Your Name]
```

---

## 7. Component Specifications

### `src/components/ui/ScrollReveal.tsx` — `"use client"`

Wrap sections/cards with this for fade-in-up entrance animations:

```tsx
"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### `src/components/ui/WhatsAppButton.tsx` — Floating Fixed Button

**`"use client"`** — needed for mounted state to avoid hydration mismatch

```tsx
"use client";
import { MessageCircle } from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGE } from "@/lib/constants";
import { useState, useEffect } from "react";

export default function WhatsAppButton() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-whatsapp rounded-full flex items-center justify-center
                 shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:scale-110
                 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
}
```

### `src/components/ui/SectionLabel.tsx` — Server Component

```tsx
export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-condensed text-sm font-bold uppercase tracking-[0.2em] text-brand block mb-3">
      {children}
    </span>
  );
}
```

---

## 8. Animations & Interactions

### Strategy
- Use `ScrollReveal` wrapper for all section content blocks and cards
- Stagger children in grids by passing `delay={index * 0.1}` to `<ScrollReveal>`
- Navbar entrance: `motion.header` with `initial={{ y: -100, opacity: 0 }}` → `animate={{ y: 0, opacity: 1 }}`
- Hero content: staggered `motion.div` elements with sequential delays (0, 0.1, 0.2, 0.3, 0.4)
- Stats counter: Framer Motion `useInView` hook in `AnimatedCounter`
- Card hover: Tailwind `hover:` classes + CSS transitions (no JS needed)

### Page Transition
Wrap `<main>` in `layout.tsx` with:
```tsx
<motion.main
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
```

### Framer Motion Usage Rule
Only import Framer Motion in `"use client"` components. Server Components cannot use motion. Use `ScrollReveal.tsx` as the client boundary.

---

## 9. Responsive Behavior

### Tailwind Breakpoints
| Prefix | Width |
|---|---|
| `sm:` | 640px+ |
| `md:` | 768px+ |
| `lg:` | 1024px+ |
| `xl:` | 1280px+ |

### Key Responsive Rules

| Section | Mobile | md | lg |
|---|---|---|---|
| Top Info Bar | `hidden` | `hidden` | `flex` |
| Nav | Hamburger | Hamburger | Full horizontal |
| Hero text | Centered | Left-aligned | Left-aligned |
| Services grid | 1 col | 2 col | 3 col → 4 col (xl) |
| About | Stacked | Stacked | 2 col (55/45) |
| Why Us | Stacked | Stacked | 2 col |
| Stats | 2×2 grid | 2×2 grid | 4 in a row |
| Gallery | 1 col | 2 col | 3 col masonry |
| Testimonials | 1 col | 2 col | 4 col |
| Contact | Stacked | Stacked | 2 col |
| Footer | 1 col | 2 col | 4 col |
| WhatsApp float | `bottom-6 right-6` | `bottom-8 right-8` | `bottom-8 right-8` |

---

## 10. Accessibility Requirements

- One `<h1>` per page only
- Section headings use `<h2>` (section titles) and `<h3>` (card titles) in correct hierarchy
- All `<Image />` components must have descriptive, keyword-rich `alt` text
- All interactive elements must show `:focus-visible` outline: `focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2`
- Hamburger button: `aria-label="Toggle navigation"` + `aria-expanded={isOpen}`
- Mobile nav overlay: `role="dialog"` + `aria-modal="true"`
- Form inputs: all have `<label htmlFor>` associations
- Map iframe: `title` attribute set
- WhatsApp float: `aria-label="Chat with us on WhatsApp"`
- `prefers-reduced-motion`: already handled in `globals.css`
- WCAG AA color contrast must pass for all text/background combinations

---

## 11. Performance Requirements

- **`next/image`** for all images — never use raw `<img>` tags
- **Hero image** gets `priority` prop (eager load, LCP element)
- **All other images** get `loading="lazy"` (default in next/image)
- **Fonts** via `next/font/google` with `display: "swap"` — zero layout shift
- **No third-party scripts** at initial load (no jQuery, no Bootstrap)
- **Framer Motion** is imported only in Client Components — Server Components have zero JS bundle impact
- **Image formats**: WebP/AVIF configured in `next.config.ts` (already set above)
- **Code splitting**: Next.js App Router handles this automatically per route segment
- **Core Web Vitals targets:**
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1
- Run `npx @next/bundle-analyzer` to verify bundle sizes before deploy

---

## 12. Deployment Notes

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```
Set environment variables in Vercel dashboard:
```
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_id
```

### Environment Variables — `.env.local`
```env
NEXT_PUBLIC_FORMSPREE_ID=xyzabcde
NEXT_PUBLIC_SITE_URL=https://www.speededgeautocare.lk
```

### Static Export Option (if no server needed)
```ts
// next.config.ts — add:
output: "export",
```
This generates a fully static `out/` folder deployable to any CDN or cPanel hosting. Note: `output: "export"` disables middleware and API routes.

---

## 13. Final Checklist

### Content
- [ ] All `[PLACEHOLDER]` values in `constants.ts` replaced with real business data
- [ ] Phone number tested — `tel:` link opens dialer on mobile
- [ ] WhatsApp link tested — opens WhatsApp with pre-filled message
- [ ] Google Maps embed shows correct business location
- [ ] All 8 service descriptions reviewed and finalized by client
- [ ] Real team/workshop photos uploaded to `/public/images/`
- [ ] Real customer testimonials replace sample text in `constants.ts`
- [ ] `og-image.jpg` created at exactly 1200×630px
- [ ] Logo files (PNG/SVG, both dark and light versions) placed in `/public/images/logo/`

### SEO
- [ ] Page `<title>` within 60 characters
- [ ] Meta description within 155 characters
- [ ] JSON-LD schema validated at https://validator.schema.org
- [ ] OG meta tags verified with https://opengraph.xyz
- [ ] Canonical URL matches live domain
- [ ] `sitemap.xml` accessible at `/sitemap.xml`
- [ ] `robots.txt` accessible at `/robots.txt`

### Technical
- [ ] `npm run build` completes without TypeScript errors
- [ ] No hydration mismatch warnings in browser console
- [ ] All anchor links (`#hero`, `#about`, etc.) navigate correctly
- [ ] Contact form submits and shows success state
- [ ] Mobile hamburger menu opens and closes correctly
- [ ] `prefers-reduced-motion` disables animations (test in browser settings)
- [ ] Lighthouse score: Performance > 90, Accessibility > 95, SEO > 95
- [ ] No horizontal scroll on any viewport width (test 320px to 2560px)

### Design
- [ ] All color values use Tailwind tokens or CSS variables (no hardcoded hex values in JSX)
- [ ] Consistent font rendering across Chrome, Safari, Firefox
- [ ] Hover states visible on all interactive elements
- [ ] Service cards animate correctly on hover
- [ ] Stats counter triggers on viewport entry
- [ ] Floating WhatsApp button visible and functional on mobile
- [ ] Footer copyright year current

---

*Speed Edge Auto Care — Website Design & Development Guide*  
*Stack: Next.js 15 | TypeScript | Tailwind CSS v4 | Framer Motion v11*  
*Version 1.0 — Prepared for GitHub Copilot*
