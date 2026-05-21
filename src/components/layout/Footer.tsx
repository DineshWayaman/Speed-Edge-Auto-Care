import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

const quickLinks = [
  { label: "Home",         href: "#hero", external: false },
  { label: "About Us",     href: "#about", external: false },
  { label: "Our Services", href: "#services", external: false },
  { label: "Gallery",      href: "#gallery", external: false },
  { label: "Contact",      href: "#contact", external: false },
];

const shopLinks = [
  { label: "Shop",       href: "/shop" },
  { label: "My Account", href: "/account" },
  { label: "My Orders",  href: "/account/orders" },
  { label: "Cart",       href: "/cart" },
];

const services = [
  "Periodic Maintenance",
  "General Repairs",
  "AC Maintenance",
  "Body Paint & Dent Repair",
  "Wheel Alignment",
  "Full Body Detailing",
  "Vehicle Inspections",
  "Accident Repairs",
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface border-t border-white/[0.06]">
      {/* Top CTA bar */}
      <div
        className="border-b border-white/[0.06]"
        style={{ background: "linear-gradient(135deg, rgba(232,160,0,0.09) 0%, rgba(232,160,0,0.03) 100%)" }}
      >
        <div className="container-base py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl text-white leading-tight">READY TO BOOK A SERVICE?</div>
            <div className="text-secondary text-sm mt-1">Our team is ready. Call or book online today.</div>
          </div>
          <a href="#contact" className="btn-primary flex-shrink-0">Book a Service</a>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container-base py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand column */}
          <div>
            <div className="font-display text-2xl text-white mb-1 tracking-tight">SPEED EDGE</div>
            <div className="text-[10px] font-condensed tracking-widest text-gold uppercase mb-4">Auto Care</div>
            <p className="text-secondary text-sm leading-relaxed mb-5">
              Professional multi-brand automotive services in Colombo, Sri Lanka.
              Precision, performance, and trust — every time.
            </p>
            <div className="flex gap-2">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-sm border border-white/10 flex items-center justify-center text-xs text-secondary hover:border-gold/50 hover:text-gold transition-all duration-200 font-bold"
              >f</a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-sm border border-white/10 flex items-center justify-center text-xs text-secondary hover:border-gold/50 hover:text-gold transition-all duration-200 font-bold"
              >ig</a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-condensed text-[11px] uppercase tracking-widest text-white mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-secondary hover:text-gold transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-white/20 group-hover:bg-gold group-hover:w-6 transition-all duration-300" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-condensed text-[11px] uppercase tracking-widest text-white mb-5">Shop</h4>
            <ul className="space-y-2.5">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-secondary hover:text-gold transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-white/20 group-hover:bg-gold group-hover:w-6 transition-all duration-300" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-condensed text-[11px] uppercase tracking-widest text-white mb-5">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-secondary hover:text-gold transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-white/20 group-hover:bg-gold group-hover:w-6 transition-all duration-300" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-condensed text-[11px] uppercase tracking-widest text-white mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a href={`tel:${BUSINESS.phone}`} className="text-secondary hover:text-gold transition-colors duration-200 text-sm">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <a href={`mailto:${BUSINESS.email}`} className="text-secondary hover:text-gold transition-colors duration-200 text-sm break-all">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-secondary text-sm">{BUSINESS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div className="text-secondary text-sm">
                  <div>Mon – Sat: 8:00 AM – 6:00 PM</div>
                  <div className="text-muted">Sunday: Closed</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.06] mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
          <p>&copy; {year} Speed Edge Auto Care. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-gold transition-colors duration-200">Privacy Policy</a>
            <span className="text-white/10">|</span>
            <a href="#" className="hover:text-gold transition-colors duration-200">Terms of Service</a>
          </div>
        </div>

        {/* Designer credit */}
        <div className="mt-6 pt-6 border-t border-white/[0.06] text-center">
          <p className="text-muted text-xs">
            Designed & Developed by{" "}
            <a
              href="https://www.globevik.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors duration-200 font-semibold"
            >
              Globevik
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
