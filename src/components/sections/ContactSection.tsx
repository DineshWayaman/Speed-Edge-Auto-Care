import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import { BUSINESS, WHATSAPP_MESSAGE } from "@/lib/constants";

const contactDetails = [
  { icon: Phone,      label: "Phone",   value: BUSINESS.phone,   href: `tel:${BUSINESS.phone}` },
  { icon: Mail,       label: "Email",   value: BUSINESS.email,   href: `mailto:${BUSINESS.email}` },
  { icon: MapPin,     label: "Address", value: BUSINESS.address, href: "#" },
  { icon: Clock,      label: "Hours",   value: "Mon – Sat: 8:00 AM – 6:00 PM", href: "#" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-py bg-white relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

      {/* Red glow accent */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none opacity-40"
        style={{ background: "radial-gradient(ellipse at 100% 100%, rgba(220,38,38,0.06) 0%, transparent 70%)" }}
      />

      <div className="container-base relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="section-label justify-center">Get In Touch</div>
            <h2 className="text-display font-bold text-gray-900 mb-4">
              Book a <span className="text-[#DC2626]">Service</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
              Ready to bring your vehicle in? Contact us to schedule an appointment
              or ask us anything — we&apos;re here to help.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 mb-10">

          {/* ── Contact Info ── */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="space-y-3 mb-6">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className={`flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 group transition-all duration-300 hover:border-red-200 hover:shadow-sm ${
                      href === "#" ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.15)" }}
                    >
                      <Icon className="w-4 h-4 text-[#DC2626]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-condensed uppercase tracking-widest text-gray-400 mb-0.5">
                        {label}
                      </div>
                      <div className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors duration-200">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full p-4 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.06] hover:bg-[#25D366]/[0.10] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#25D366]/15 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-[10px] font-condensed uppercase tracking-widest text-[#25D366]/80 mb-0.5">
                    WhatsApp
                  </div>
                  <div className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors duration-200">
                    Chat with us instantly
                  </div>
                </div>
              </a>
            </ScrollReveal>
          </div>

          {/* ── Contact Form ── */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={0.2}>
              <div
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm"
                style={{ borderTop: "3px solid #DC2626" }}
              >
                <h3 className="font-display text-xl font-bold text-gray-900 mb-6">
                  Send Us a Message
                </h3>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ── Map ── */}
        <ScrollReveal delay={0.3}>
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ height: 300 }}>
            <iframe
              src={BUSINESS.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0, filter: "grayscale(1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Speed Edge Auto Care location"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
