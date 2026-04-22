# Speed Edge Auto Care Website — GitHub Copilot Guide

This document provides a comprehensive overview of the Speed Edge Auto Care website project for GitHub Copilot and development reference.

## Project Overview

**Business:** Speed Edge Auto Care — Premium automotive service center in Sri Lanka  
**Goal:** Static single-page website to build credibility and drive customer inquiries  
**Domain:** speededgeautocare.lk  
**Target Market:** Vehicle owners across Sri Lanka seeking reliable, professional auto care

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v11 |
| Icons | Lucide React |
| Fonts | Google Fonts (Bebas Neue, Barlow) |
| Forms | Formspree (static endpoints) |
| Images | Next.js Image with WebP optimization |
| Deployment | Vercel |

## Project Structure

```
src/
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # Root layout with SEO metadata
│   ├── page.tsx                   # Homepage (assembles all sections)
│   ├── globals.css                # Tailwind + CSS custom properties
│   ├── sitemap.ts                 # SEO sitemap generation
│   └── robots.ts                  # robots.txt configuration
├── components/
│   ├── layout/                    # Navigation & footer
│   │   ├── Navbar.tsx             # Responsive navbar with mobile menu
│   │   └── Footer.tsx             # Footer with contact info
│   ├── sections/                  # Page sections
│   │   ├── HeroSection.tsx        # Full-screen hero with CTA
│   │   ├── AboutSection.tsx       # Company story & values
│   │   ├── ServicesSection.tsx    # 8 service cards grid
│   │   ├── WhyUsSection.tsx       # Features & team image
│   │   ├── StatsSection.tsx       # Animated counters
│   │   ├── GallerySection.tsx     # Masonry gallery
│   │   ├── TestimonialsSection.tsx # Customer reviews
│   │   └── ContactSection.tsx     # Contact form & info
│   ├── ui/                        # Reusable components
│   │   ├── ServiceCard.tsx        # Service item card
│   │   ├── TestimonialCard.tsx    # Customer review card
│   │   ├── AnimatedCounter.tsx    # Number animation on scroll
│   │   ├── ScrollReveal.tsx       # Framer Motion scroll reveal
│   │   ├── SectionLabel.tsx       # Section headers
│   │   ├── WhatsAppButton.tsx     # Fixed WhatsApp CTA
│   │   └── ContactForm.tsx        # Contact form with validation
│   └── SchemaMarkup.tsx           # JSON-LD structured data
├── lib/
│   ├── constants.ts               # Business info, services, testimonials
│   └── fonts.ts                   # Google Fonts configuration
└── types/
    └── index.ts                   # TypeScript interfaces

public/
├── images/
│   ├── logo/                      # Logo variants (PNG, SVG, white)
│   ├── hero/                      # Hero background images
│   ├── about/                     # About section images
│   ├── services/                  # Service category images
│   └── gallery/                   # 8+ gallery images
├── favicon.ico
├── og-image.jpg                   # Open Graph preview image
└── apple-touch-icon.png          # iOS home screen icon

.github/
├── COPILOT-GUIDE.md              # This file
└── CHANGELOG.md                  # Version history & updates
```

## Design System

### Colors
- **Brand:** #E8A000 (Amber) — Primary CTA, accents
- **Base:** #0D0D0D (Near black) — Dark backgrounds
- **Surface:** #161616 (Dark gray) — Secondary backgrounds
- **Light:** #F5F5F0 (Off-white) — Light section backgrounds
- **Text Primary:** #F0EFE9 (Light) — Main body text on dark
- **Text Dark:** #1A1A1A (Black) — Text on light backgrounds
- **WhatsApp:** #25D366 — WhatsApp button color

### Typography
- **Display:** Bebas Neue (headings, hero text)
- **Body:** Barlow (body copy, paragraphs)
- **Condensed:** Barlow Condensed (labels, badges)

### Spacing & Radii
- Sections use `section-py` utility: clamp(4rem, 8vw, 7rem) padding
- Container uses `container-base`: max-width 1200px, responsive padding
- Border radius: sm (4px), md (8px), lg (12px), xl (20px)

## Key Features

### 1. Responsive Design
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Adaptive typography using `clamp()`

### 2. SEO Optimization
- Full metadata (Open Graph, Twitter cards)
- JSON-LD schema markup (AutoRepair type)
- Auto-generated sitemap.xml
- robots.txt configuration
- Canonical URLs
- Semantic HTML

### 3. Performance
- Next.js Image optimization with WebP
- Lazy loading for below-fold content
- Font optimization via next/font
- CSS optimization enabled
- Vercel deployment with edge caching

### 4. Animations
- Scroll-triggered animations (Framer Motion)
- Animated counters (InView detection)
- Smooth scroll behavior
- Mobile-friendly reduced motion support

### 5. Accessibility
- WCAG 2.1 Level AA compliant
- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation
- Screen reader tested

### 6. Security
- TypeScript strict mode
- Environment variables for sensitive data
- Form validation & sanitization
- No hardcoded secrets
- CORS properly configured

## Running the Project

### Development
```bash
npm run dev
# Opens http://localhost:3000
```

### Build
```bash
npm run build
npm start
```

### Type Checking
```bash
npm run type-check
```

## Business Information (from constants.ts)

All business details are centralized in `src/lib/constants.ts` for easy updates:

- **Phone:** +94 711 234 567
- **WhatsApp:** 94711234567
- **Email:** info@speededgeautocare.lk
- **Address:** 123 Motor Avenue, Colombo 05, Sri Lanka
- **Hours:** Monday–Saturday 8 AM–6 PM | Sunday Closed
- **Social:** Facebook, Instagram links

## Services Offered (8 total)

1. **Periodic Maintenance** — Oil changes, filter replacements, inspections
2. **General Repairs** — Engine diagnostics, suspension work
3. **AC Maintenance & Repair** — Recharge, servicing, leak detection
4. **Body Paint & Dent Repair** — Color matching, restoration
5. **Wheel Alignment & Balancing** — Laser precision alignment
6. **Full Body Wash & Detailing** — Interior/exterior detailing
7. **Vehicle Inspections** — Pre-purchase, emission checks
8. **Accident Repairs** — Structural repairs, panel beating

## Common Tasks

### Update Business Information
Edit `src/lib/constants.ts` — all information flows through here to every component.

### Add Gallery Images
1. Download free images from Unsplash/Pexels
2. Optimize and save to `public/images/gallery/`
3. Update gallery images array in `GallerySection.tsx`

### Change Colors
Edit `tailwind.config.ts` color theme or `src/app/globals.css` CSS custom properties.

### Update Testimonials
Edit `TESTIMONIALS` array in `src/lib/constants.ts`.

### Modify Services
Edit `SERVICES` array in `src/lib/constants.ts` — grid auto-updates.

### Customize Form Endpoint
Update Formspree ID in `.env.local` (`FORMSPREE_ID`)

## Deployment

### To Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Follow prompts to connect GitHub and auto-deploy on push.

### To Other Platforms
- Build: `npm run build`
- Output: `.next/` directory
- Node.js 18+ required
- Set environment variables on host

## Environment Variables

Required in `.env.local`:
- `FORMSPREE_ID` — Your Formspree form endpoint ID
- `NEXT_PUBLIC_DOMAIN` — Domain name (public to browser)

## Git Commit Message Format

All commits include:
```
[feature/fix/docs] Brief description

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

## Support & Troubleshooting

### Build fails with TypeScript errors
Run `npm run type-check` to identify issues. Ensure strict mode compliance.

### Images not loading
Check `public/images/` paths. Use `next/image` with proper width/height props.

### Styling issues
Clear `.next/` cache: `rm -rf .next && npm run build`

### Slow performance
Run Lighthouse audit via DevTools. Check WebP optimization in next.config.ts.

---

**Last Updated:** 2026-04-22  
**Version:** 1.0.0  
**Maintained by:** Speed Edge Auto Care Team
