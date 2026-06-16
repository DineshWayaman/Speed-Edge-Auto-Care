import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroCarousel from "@/components/sections/HeroCarousel";
import NewArrivalsSection from "@/components/sections/NewArrivalsSection";
import PopularInCategorySection from "@/components/sections/PopularInCategorySection";
import FeaturedServicesSection from "@/components/sections/FeaturedServicesSection";
import StatsSection from "@/components/sections/StatsSection";
import BrandPartnersSection from "@/components/sections/BrandPartnersSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SchemaMarkup from "@/components/SchemaMarkup";
import { listProducts } from "@/lib/server/services/product.service";
import { db } from "@/lib/server/db";

// Category tabs shown on homepage — slug must match the seeded categories
const POPULAR_TABS = [
  { label: "Lubricants",    slug: "lubricants" },
  { label: "Oil Filters",   slug: "oil-filters" },
  { label: "Spare Parts",   slug: "spare-parts" },
  { label: "Accessories",   slug: "accessories" },
  { label: "Cabin Filters", slug: "cabin-filters" },
];

export default async function Home() {
  // Fetch hero slides and product data concurrently
  const [heroSlides, [newArrivalsData, ...popularData]] = await Promise.all([
    db.heroSlide.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    Promise.all([
      listProducts({ page: 1, limit: 12 }),
      ...POPULAR_TABS.map((tab) => listProducts({ categorySlug: tab.slug, limit: 6 })),
    ]),
  ]);

  const popularCategories = POPULAR_TABS.map((tab, i) => ({
    label: tab.label,
    slug: tab.slug,
    products: popularData[i].products,
  }));

  return (
    <>
      <SchemaMarkup />
      <AnnouncementBar />
      <Navbar />
      <main>
        {/* Hero + category quick links */}
        <HeroCarousel slides={heroSlides} />

        {/* New Arrivals — 12 products, 6-col desktop */}
        <NewArrivalsSection products={newArrivalsData.products} />

        {/* Popular in Category — tabbed product grid */}
        <PopularInCategorySection initialData={popularCategories} />

        {/* Services — compact icon grid + booking banner */}
        <FeaturedServicesSection />

        {/* Stats banner */}
        <StatsSection />

        {/* Brand partners */}
        <BrandPartnersSection />

        {/* Testimonials carousel */}
        <TestimonialsSection />

        {/* Contact + map */}
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
