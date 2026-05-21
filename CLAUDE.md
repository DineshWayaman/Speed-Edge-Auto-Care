# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build (uses --webpack flag, not Turbopack)
npm run type-check   # TypeScript strict-mode check (tsc --noEmit)
npm run lint         # Next.js ESLint
```

> `--webpack` is intentional — Turbopack has macOS arm64 WASM binding issues on this project.

## Architecture

Single-page Next.js 15 marketing website (App Router, TypeScript strict, Tailwind CSS v4, Framer Motion).

**Data flow:** All business content (services, testimonials, contact info, stats) lives in `src/lib/constants.ts`. Components read from there — editing constants propagates everywhere automatically.

**Page assembly:** `src/app/page.tsx` imports and sequences eight section components from `src/components/sections/`. Each section is self-contained; order changes require only editing `page.tsx`.

**Reusable primitives** (`src/components/ui/`):
- `ScrollReveal` — wraps Framer Motion scroll-triggered entrance animations
- `AnimatedCounter` — number animation tied to InView detection
- `ContactForm` — Formspree-backed form; endpoint ID from `NEXT_PUBLIC_FORMSPREE_ID`
- `WhatsAppButton` — fixed CTA, phone sourced from constants

**SEO layer:** `src/app/layout.tsx` sets all metadata; `SchemaMarkup.tsx` injects JSON-LD (AutoRepair schema); `sitemap.ts` and `robots.ts` are auto-generated at build time.

**PWA:** `PWARegister.tsx` handles service worker registration and `beforeinstallprompt` capture. The service worker and manifest live in `public/`.

## Design System

Brand tokens are defined in `tailwind.config.ts` — use these classes, not raw hex values:

| Purpose | Token |
|---|---|
| Primary gold accent | `gold` (#E8A000) |
| Dark page background | `base` (#060608) |
| Card/surface background | `surface` / `card` / `elevated` |
| Light section background | `light` (#F4F3EE) |
| Body text (on dark) | `primary` (#F2F2F2) |
| Muted text | `secondary` / `muted` |
| WhatsApp green | `whatsapp` (#25D366) |

Fonts are CSS variables: `font-display` (Bebas Neue), `font-body` (Barlow), `font-condensed` (Barlow Condensed). Reference via Tailwind: `font-display`, `font-body`, `font-condensed`.

Gold glow shadows: `shadow-gold-sm`, `shadow-gold-md`, `shadow-gold-lg`.

## Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_FORMSPREE_ID=   # Formspree form endpoint ID
NEXT_PUBLIC_DOMAIN=         # Domain (e.g. speededgeautocare.lk)
```
