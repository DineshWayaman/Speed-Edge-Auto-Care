import { ArrowRight, Phone } from "lucide-react";
import { SERVICES } from "@/lib/constants";

const ICONS: Record<string, string> = {
  maintenance: "🔧", repairs: "🛠️", ac: "❄️", paint: "🎨",
  alignment: "⭕", detailing: "✨", inspection: "🔍", accident: "🛡️",
};

const ICON_BG: Record<string, string> = {
  maintenance: "#FFF7ED", repairs: "#F0FDF4", ac: "#EFF6FF", paint: "#FDF4FF",
  alignment: "#FFFBEB", detailing: "#F5F3FF", inspection: "#ECFDF5", accident: "#FFF1F2",
};

export default function FeaturedServicesSection() {
  return (
    <section id="services" className="bg-white py-10 md:py-14">
      <div className="container-base">
        {/* Header */}
        <div className="flex items-center justify-between mb-7 gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1 h-8 bg-[#DC2626] rounded-full block" />
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 leading-none">Our Services</h2>
              <p className="text-xs text-gray-400 mt-0.5">Professional care for all vehicle makes & models</p>
            </div>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-1.5 text-sm text-[#DC2626] hover:text-[#B91C1C] font-bold transition-colors flex-shrink-0 group"
          >
            Book Service
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href="#contact"
              className="group flex flex-col items-center text-center p-4 rounded-xl border border-gray-100 hover:border-red-200 hover:shadow-md bg-white transition-all duration-200"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-3 text-3xl group-hover:scale-110 transition-transform duration-200"
                style={{ background: ICON_BG[service.id] ?? "#F5F5F5" }}
              >
                {ICONS[service.id] ?? service.icon}
              </div>
              <p className="text-xs font-bold text-gray-700 group-hover:text-[#DC2626] transition-colors leading-tight">
                {service.title}
              </p>
            </a>
          ))}
        </div>

        {/* Book appointment banner */}
        <div className="mt-7 rounded-2xl bg-gradient-to-r from-[#DC2626] to-[#B91C1C] overflow-hidden shadow-lg shadow-red-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5">
            <div className="text-center sm:text-left">
              <p className="text-white font-bold text-base">Ready to Book a Service?</p>
              <p className="text-red-100 text-sm mt-0.5">Call us or fill the form — we respond within 30 minutes.</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <a
                href={`tel:+94711234567`}
                className="flex items-center gap-2 bg-white text-[#DC2626] text-xs font-bold uppercase tracking-wide px-5 py-2.5 rounded-lg hover:bg-red-50 transition-colors shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold uppercase tracking-wide px-5 py-2.5 rounded-lg transition-colors"
              >
                Book Online
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
