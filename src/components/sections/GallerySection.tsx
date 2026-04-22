import { ZoomIn } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const galleryImages = [
  { id: 1,  src: "/images/gallery/gallery-1.jpg", alt: "Vehicle service bay", height: 320 },
  { id: 2,  src: "/images/gallery/gallery-2.jpg", alt: "Engine diagnostics",  height: 240 },
  { id: 3,  src: "/images/gallery/gallery-3.jpg", alt: "Wheel alignment work", height: 360 },
  { id: 4,  src: "/images/gallery/gallery-4.jpg", alt: "Body paint prep",     height: 280 },
  { id: 5,  src: "/images/gallery/gallery-5.jpg", alt: "Workshop team",       height: 300 },
  { id: 6,  src: "/images/gallery/gallery-6.jpg", alt: "AC maintenance",      height: 260 },
  { id: 7,  src: "/images/gallery/gallery-7.jpg", alt: "Detail cleaning",     height: 340 },
  { id: 8,  src: "/images/gallery/gallery-8.jpg", alt: "Finished vehicle",    height: 220 },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section-py bg-surface relative overflow-hidden">
      {/* Dot pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-60" />

      <div className="container-base relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="section-label">Our Work</div>
              <h2 className="text-display font-display text-white">
                WORK <span className="text-gold-gradient">GALLERY</span>
              </h2>
            </div>
            <p className="text-secondary text-sm max-w-xs text-right hidden sm:block">
              A glimpse of the precision and quality we deliver every day.
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Grid - Consistent 4:3 aspect ratio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {galleryImages.map((img, i) => (
            <ScrollReveal key={img.id} delay={(i % 4) * 0.08}>
              <div
                className="group cursor-pointer rounded-sm overflow-hidden"
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="gallery-img"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-base/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-xs text-secondary font-condensed uppercase tracking-widest">
                    {img.alt}
                  </span>
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: "rgba(232,160,0,0.9)" }}>
                    <ZoomIn className="w-4 h-4 text-black" />
                  </div>
                </div>
                {/* Gold border on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-gold/30 transition-all duration-300 rounded-sm pointer-events-none" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
