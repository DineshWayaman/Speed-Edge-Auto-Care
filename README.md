# Speed Edge Auto Care Website

Professional automotive service center website built with Next.js 16, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Next.js 16** - Latest React framework with App Router
- **TypeScript** - Strict type safety throughout
- **Tailwind CSS v4** - Modern utility-first styling
- **Framer Motion** - Smooth scroll animations and interactions
- **Fully Responsive** - Mobile-first design (320px to 1920px+)
- **SEO Optimized** - Metadata, JSON-LD schema, sitemap, robots.txt
- **Performance** - Image optimization, lazy loading, WebP format
- **Accessibility** - WCAG 2.1 Level AA compliant
- **Contact Forms** - Formspree integration for email submissions
- **WhatsApp Integration** - Direct WhatsApp messaging button

## 📋 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles & CSS variables
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # robots.txt config
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Page sections (Hero, About, Services, etc.)
│   ├── ui/                 # Reusable components (Cards, Forms, etc.)
│   └── SchemaMarkup.tsx    # JSON-LD structured data
├── lib/
│   ├── constants.ts        # Business info, services, testimonials
│   └── fonts.ts            # Google Fonts configuration
└── types/
    └── index.ts            # TypeScript interfaces

public/
├── images/                 # All optimized images
│   ├── logo/               # Logo variants
│   ├── hero/               # Hero background
│   ├── about/              # About section images
│   ├── services/           # Service images
│   └── gallery/            # 8+ gallery images
├── favicon.ico
└── og-image.jpg

.github/
├── COPILOT-GUIDE.md       # GitHub Copilot guide
└── CHANGELOG.md           # Version history
```

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 16 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Google Fonts |
| Forms | Formspree |
| Images | Next.js Image |
| Deployment | Vercel |

## 🎨 Design System

### Colors
- **Brand (Amber):** #E8A000 - Primary CTA and accents
- **Base (Black):** #0D0D0D - Dark backgrounds
- **Surface:** #161616 - Secondary backgrounds
- **Light (Off-white):** #F5F5F0 - Light section backgrounds
- **Text Primary (Light):** #F0EFE9 - Body text on dark
- **Text Dark:** #1A1A1A - Text on light backgrounds
- **WhatsApp:** #25D366 - WhatsApp button

### Typography
- **Bebas Neue** - Display headings
- **Barlow** - Body text (300, 400, 500, 600, 700)
- **Barlow Condensed** - Labels and badges

## 📱 Pages & Sections

1. **Hero Section** - Full-screen hero with CTA buttons
2. **About Section** - Company story and key values
3. **Services Section** - 8 service cards in responsive grid
4. **Why Choose Us** - Features with team image and badge
5. **Stats Section** - Animated counters on brand background
6. **Gallery Section** - Masonry layout with hover effects
7. **Testimonials** - 4 customer testimonials with ratings
8. **Contact Section** - Contact form, info, map, and WhatsApp

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone repository
git clone <repo-url>
cd speed-edge-autocare

# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local
# Update NEXT_PUBLIC_FORMSPREE_ID with your Formspree ID
```

### Development

```bash
npm run dev
# Open http://localhost:3000
```

Note: this project is configured to run dev/build with Webpack because Turbopack may fail on some macOS arm64 environments that only load WASM bindings.

### Production Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

## 🔧 Configuration

### Business Information
Edit `src/lib/constants.ts` to update:
- Phone, WhatsApp, Email
- Address and hours
- Services list
- Testimonials
- Social media links

### Colors & Styling
- Tailwind theme: `tailwind.config.ts`
- CSS variables: `src/app/globals.css`
- Font settings: `src/lib/fonts.ts`

### SEO & Metadata
- Layout metadata: `src/app/layout.tsx`
- Schema markup: `src/components/SchemaMarkup.tsx`
- Sitemap: `src/app/sitemap.ts`

## 📧 Form Integration

Using Formspree for contact forms:

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your Form ID
3. Update `.env.local`:
   ```
   NEXT_PUBLIC_FORMSPREE_ID=your_form_id_here
   ```

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts to deploy automatically.

### Other Platforms

```bash
npm run build
# Deploy .next/ directory to your host
```

Environment variables needed:
- `NEXT_PUBLIC_FORMSPREE_ID` - Formspree form ID
- `NEXT_PUBLIC_DOMAIN` - Your domain name

## 📊 Performance

- **Lighthouse Score:** 90+
- **Image Optimization:** WebP with fallback
- **CSS:** Minified and optimized
- **Fonts:** Preloaded with font-display: swap
- **Lazy Loading:** Below-fold content lazy loaded

## ♿ Accessibility

- WCAG 2.1 Level AA compliant
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Reduced motion support

## 🔒 Security

- TypeScript strict mode enabled
- No hardcoded secrets
- Environment variables for sensitive data
- Form validation and sanitization
- Content Security Policy ready

## 📝 Content Management

All dynamic content is centralized in `src/lib/constants.ts`:

```typescript
export const BUSINESS = { /* Business info */ }
export const NAV_LINKS = [ /* Navigation */ ]
export const SERVICES = [ /* Services */ ]
export const STATS = [ /* Statistics */ ]
export const TESTIMONIALS = [ /* Reviews */ ]
```

Update these objects to reflect business changes.

## 🤝 Contributing

1. Create a feature branch
2. Make changes
3. Run `npm run type-check` to verify
4. Commit with descriptive messages
5. Submit pull request

## 📄 License

MIT License - See LICENSE file

## 📞 Support

For questions or issues:
- Email: info@speededgeautocare.lk
- Phone: +94 711 234 567
- WhatsApp: +94 711 234 567

## 🗺️ Roadmap

- [ ] Blog section
- [ ] Booking system
- [ ] Multi-language support
- [ ] SMS notifications
- [ ] Payment integration
- [ ] Live chat support

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide React](https://lucide.dev/)
- Forms powered by [Formspree](https://formspree.io/)

---

**Last Updated:** 2026-04-22  
**Version:** 1.0.0
