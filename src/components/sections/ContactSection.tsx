import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import { BUSINESS, WHATSAPP_MESSAGE } from "@/lib/constants";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: BUSINESS.phone,
    href: `tel:${BUSINESS.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: BUSINESS.address,
    href: "#",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat: 8:00 AM – 6:00 PM",
    href: "#",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-py bg-base relative overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern" />

      {/* Gold glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 100% 100%, rgba(232,160,0,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container-base relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="section-label justify-center">Get In Touch</div>
            <h2 className="text-display font-display text-white mb-4">
              BOOK A <span className="text-gold-gradient">SERVICE</span>
            </h2>
            <p className="text-secondary max-w-lg mx-auto">
              Ready to bring your vehicle in? Contact us to schedule an appointment
              or ask us anything — we&apos;re here to help.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">

          {/* ── Contact Info ── */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="space-y-3 mb-8">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className={`flex gap-4 p-4 rounded-sm bg-surface border border-white/[0.06] group transition-all duration-300 hover:border-[var(--border-gold)] ${
                      href === "#" ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-sm flex items-center justify-center"
                      style={{ background: "rgba(232,160,0,0.1)", border: "1px solid rgba(232,160,0,0.2)" }}
                    >
                      <Icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <div className="text-[10px] font-condensed uppercase tracking-widest text-muted mb-0.5">
                        {label}
                      </div>
                      <div className="text-sm text-secondary group-hover:text-white transition-colors duration-200">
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
                className="flex items-center gap-3 w-full p-4 rounded-sm border border-[#25D366]/30 bg-[#25D366]/[0.07] hover:bg-[#25D366]/[0.13] transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-sm bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-[10px] font-condensed uppercase tracking-widest text-[#25D366]/70 mb-0.5">
                    WhatsApp
                  </div>
                  <div className="text-sm text-secondary group-hover:text-white transition-colors duration-200">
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
                className="bg-surface border border-white/[0.07] rounded-sm p-8"
                style={{ borderTop: "2px solid var(--gold)" }}
              >
                <h3 className="font-display text-xl text-white mb-6 tracking-tight">
                  SEND US A MESSAGE
                </h3>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ── Map ── */}
        <ScrollReveal delay={0.3}>
          <div className="rounded-sm overflow-hidden border border-white/[0.07]" style={{ height: 300 }}>
            <iframe
              src={BUSINESS.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.85)" }}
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
