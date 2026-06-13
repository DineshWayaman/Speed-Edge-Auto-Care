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

export default function Home() {
  return (
    <>
      <SchemaMarkup />
      <AnnouncementBar />
      <Navbar />
      <main>
        {/* Hero + category quick links */}
        <HeroCarousel />

        {/* PRODUCTS FIRST — New Arrivals grid (12 sample products, 6-col desktop) */}
        <NewArrivalsSection />

        {/* Popular in Category — tabbed product grid */}
        <PopularInCategorySection />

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
