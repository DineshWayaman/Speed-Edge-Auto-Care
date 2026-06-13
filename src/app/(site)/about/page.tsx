import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Clock, Users, Award, ChevronRight, Phone, MapPin, CheckCircle2 } from "lucide-react";
import StatsSection from "@/components/sections/StatsSection";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us — Speed Edge Auto Care",
  description:
    "Learn about Speed Edge Auto Care — Sri Lanka's trusted multi-brand automotive service centre. 10+ years of certified, premium auto care in Colombo.",
  alternates: { canonical: "/about" },
};

const highlights = [
  {
    icon: Shield,
    title: "Certified & Insured",
    desc: "All our technicians are manufacturer-certified and our work is fully insured for your peace of mind.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "Most services are completed same-day. We respect your time as much as your vehicle.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Over 10 years of combined expertise across all major vehicle makes and models.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    desc: "We use only genuine OEM and premium parts backed by a service warranty.",
  },
];

const values = [
  "Transparency in every diagnosis and quotation",
  "Genuine OEM and premium-grade parts only",
  "Manufacturer-certified technicians",
  "Clean, professional workshop environment",
  "On-time delivery — we keep our promises",
  "Post-service follow-up and support",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Page hero */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-[#DC2626] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium">About Us</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            About <span className="text-[#DC2626]">Speed Edge</span>
          </h1>
          <p className="text-gray-500 mt-2 text-base max-w-xl">
            {BUSINESS.tagline} — Sri Lanka&apos;s trusted multi-brand automotive service centre.
          </p>
        </div>
      </div>

      {/* Story section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100">
              <img
                src="/images/about/workshop.jpg"
                alt="Speed Edge Auto Care workshop"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#DC2626] text-white px-7 py-5 rounded-xl shadow-lg text-center">
              <div className="text-4xl font-extrabold leading-none">10+</div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-white/80 mt-1">
                Years of<br />Excellence
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 text-[#DC2626] text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5">
              Our Story
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-5">
              Sri Lanka&apos;s Trusted<br />
              <span className="text-[#DC2626]">Auto Care</span> Experts
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Speed Edge Auto Care is a premium multi-brand automotive service centre based in
              Colombo, Sri Lanka. We combine state-of-the-art diagnostic equipment with deep
              mechanical expertise to deliver results that last.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Whether it&apos;s a routine service or a complex repair, our team treats every vehicle
              with the same attention to detail — because your safety and satisfaction are our
              ultimate measures of success.
            </p>

            {/* Values list */}
            <ul className="space-y-2.5 mb-8">
              {values.map((v) => (
                <li key={v} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  {v}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Get in Touch
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#DC2626] text-gray-700 hover:text-[#DC2626] text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Browse Shop
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <StatsSection />

      {/* Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-50 text-[#DC2626] text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">What Sets Us Apart</h2>
          <p className="text-gray-500 text-sm mt-3 max-w-md mx-auto">
            We hold ourselves to a higher standard at every step — from diagnosis to delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:border-red-200 hover:shadow-md transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-[#DC2626]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA banner */}
      <div className="bg-[#DC2626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Ready to Book a Service?</h2>
            <p className="text-white/80 text-sm mt-1">
              Visit us at {BUSINESS.address} or reach out today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 bg-white text-[#DC2626] text-sm font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white text-sm font-bold px-6 py-3 rounded-lg transition-colors border border-white/20"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
