import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

const storeLinks = [
  { label: "Home",             href: "/" },
  { label: "Shop",             href: "/shop" },
  { label: "About Us",         href: "/about" },
  { label: "Contact Us",       href: "/contact" },
  { label: "Privacy Policy",   href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const serviceLinks = [
  "Periodic Maintenance",
  "General Repairs",
  "AC Maintenance & Repair",
  "Body Paint & Dent Repair",
  "Wheel Alignment & Balancing",
  "Full Body Wash & Detailing",
  "Vehicle Inspections",
  "Accident Repairs",
];

const helpLinks = [
  { label: "Book Appointment", href: "/contact" },
  { label: "FAQs",             href: "/faqs" },
  { label: "Shipping & Delivery", href: "/shipping" },
  { label: "Track Order",      href: "/account/orders" },
  { label: "My Account",       href: "/account" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#111827] text-white">
      {/* Top CTA bar */}
      <div className="border-b border-white/10" style={{ background: "rgba(220,38,38,0.08)" }}>
        <div className="container-base py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-bold text-white leading-tight">READY TO BOOK A SERVICE?</div>
            <div className="text-gray-400 text-sm mt-1">Our team is ready. Call or book online today.</div>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded transition-colors"
          >
            Book a Service
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-base py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="font-display text-xl font-bold text-white mb-0.5">SPEED EDGE</div>
            <div className="text-[10px] font-condensed tracking-widest text-[#DC2626] uppercase mb-4">Auto Care</div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Professional multi-brand automotive services in Colombo, Sri Lanka. Precision, performance, and trust — every time.
            </p>
            <div className="flex gap-2.5">
              <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all">
                <FacebookIcon />
              </a>
              <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all">
                <InstagramIcon />
              </a>
              <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-8 h-8 rounded-md border border-white/15 flex items-center justify-center text-gray-400 hover:text-[#25D366] hover:border-[#25D366]/40 transition-all">
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Our Store */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Our Store</h4>
            <ul className="space-y-2">
              {storeLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-3 h-px bg-white/20 group-hover:bg-[#DC2626] group-hover:w-5 transition-all duration-200" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="/#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-3 h-px bg-white/20 group-hover:bg-[#DC2626] group-hover:w-5 transition-all duration-200" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Help</h4>
            <ul className="space-y-2">
              {helpLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-3 h-px bg-white/20 group-hover:bg-[#DC2626] group-hover:w-5 transition-all duration-200" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <a href={`tel:${BUSINESS.phone}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <a href={`mailto:${BUSINESS.email}`} className="text-gray-400 hover:text-white transition-colors text-sm break-all">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">{BUSINESS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="text-gray-400">Mon – Sat: 8:00 AM – 6:00 PM</div>
                  <div className="text-gray-500">Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-gray-500">&copy; {year} Speed Edge Auto Care. All rights reserved.</p>
          <p className="text-gray-600 text-xs">
            Designed & Developed by{" "}
            <a href="https://www.globevik.com/" target="_blank" rel="noopener noreferrer"
              className="text-[#DC2626] hover:text-red-400 transition-colors font-semibold">
              Globevik
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
