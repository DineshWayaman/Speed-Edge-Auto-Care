import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us — Speed Edge Auto Care",
  description:
    "Get in touch with Speed Edge Auto Care. Book a service appointment, ask a question, or find us on the map. Located in Colombo, Sri Lanka.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Page hero */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-[#DC2626] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">Contact Us</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Contact <span className="text-[#DC2626]">Us</span>
          </h1>
          <p className="text-gray-500 mt-2 text-base max-w-xl">
            Book an appointment, ask a question, or just say hello — we&apos;re here to help.
          </p>
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
