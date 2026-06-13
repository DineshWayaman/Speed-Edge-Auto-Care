import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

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

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#111827] text-white py-2 px-4 text-xs z-[70] relative">
      <div className="container-base flex items-center justify-between gap-4">
        <p className="font-medium tracking-wide text-center sm:text-left text-gray-200 text-[11px] uppercase">
          🔧 Free Vehicle Inspection With Every Service Booking — Book Today!
        </p>
        <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
          <Link
            href={BUSINESS.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FacebookIcon />
          </Link>
          <Link
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <InstagramIcon />
          </Link>
          <Link
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-gray-400 hover:text-[#25D366] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
