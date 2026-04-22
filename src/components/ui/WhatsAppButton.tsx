"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS, WHATSAPP_MESSAGE } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-sm shadow-card-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-gold-sm animate-pulse-gold"
      style={{
        background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
        boxShadow: "0 4px 20px rgba(37, 211, 102, 0.35)",
      }}
    >
      <MessageCircle className="w-4 h-4 flex-shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
