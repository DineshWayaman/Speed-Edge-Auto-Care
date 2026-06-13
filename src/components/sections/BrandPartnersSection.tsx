const BRANDS = [
  { name: "Toyota",     bg: "#EB0A1E", text: "#FFFFFF", abbr: "TOYOTA" },
  { name: "Honda",      bg: "#CC0000", text: "#FFFFFF", abbr: "HONDA" },
  { name: "Suzuki",     bg: "#003087", text: "#FFFFFF", abbr: "SUZUKI" },
  { name: "Nissan",     bg: "#C3002F", text: "#FFFFFF", abbr: "NISSAN" },
  { name: "Mitsubishi", bg: "#E60012", text: "#FFFFFF", abbr: "MITSUBISHI" },
  { name: "Bosch",      bg: "#E20025", text: "#FFFFFF", abbr: "BOSCH" },
  { name: "KYB",        bg: "#003087", text: "#FFFFFF", abbr: "KYB" },
  { name: "NGK",        bg: "#1A1A1A", text: "#FFFFFF", abbr: "NGK" },
  { name: "Castrol",    bg: "#004B1C", text: "#FFFFFF", abbr: "CASTROL" },
  { name: "3M",         bg: "#FF0000", text: "#FFFFFF", abbr: "3M" },
];

export default function BrandPartnersSection() {
  return (
    <section className="bg-white border-y border-gray-100 py-10">
      <div className="container-base">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-7">
          Brands We Carry &amp; Work With
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center w-24 h-12 rounded-lg border border-gray-100 hover:shadow-md transition-all cursor-default select-none grayscale hover:grayscale-0"
              style={{ background: brand.bg }}
              title={brand.name}
            >
              <span className="text-xs font-black tracking-wider" style={{ color: brand.text }}>
                {brand.abbr}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
