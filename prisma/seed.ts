import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// ─── Category tree ────────────────────────────────────────────────────────────

const ROOT_CATEGORIES = [
  { name: "Lubricants",   slug: "lubricants",   description: "Engine oils, gear oils, coolants and transmission fluids",            sortOrder: 1 },
  { name: "Filters",      slug: "filters",      description: "Oil filters, air filters, cabin filters and fuel filters",            sortOrder: 2 },
  { name: "Spare Parts",  slug: "spare-parts",  description: "Brake parts, spark plugs, shock absorbers and suspension components", sortOrder: 3 },
  { name: "Accessories",  slug: "accessories",  description: "Car care, wipers, seat covers and electrical accessories",            sortOrder: 4 },
];

// Children keyed by parent slug
const CHILD_CATEGORIES: Record<string, { name: string; slug: string; description: string; sortOrder: number }[]> = {
  lubricants: [
    { name: "Engine Oils",   slug: "engine-oils",   description: "Synthetic, semi-synthetic and mineral engine oils",      sortOrder: 1 },
    { name: "Gear Oils",     slug: "gear-oils",     description: "Manual and automatic transmission gear oils",             sortOrder: 2 },
    { name: "Brake Fluids",  slug: "brake-fluids",  description: "DOT 3, DOT 4 and DOT 5.1 brake fluids",                  sortOrder: 3 },
    { name: "Coolants",      slug: "coolants",      description: "Engine coolants and antifreeze solutions",                sortOrder: 4 },
  ],
  filters: [
    { name: "Oil Filters",   slug: "oil-filters",   description: "Engine oil filters for all makes and models",            sortOrder: 1 },
    { name: "Air Filters",   slug: "air-filters",   description: "Engine air filters — OEM and performance",               sortOrder: 2 },
    { name: "Cabin Filters", slug: "cabin-filters", description: "Cabin air and pollen filters",                           sortOrder: 3 },
    { name: "Fuel Filters",  slug: "fuel-filters",  description: "Inline and canister fuel filters",                       sortOrder: 4 },
  ],
  "spare-parts": [
    { name: "Brake Parts",       slug: "brake-parts",       description: "Brake pads, discs and calipers",                  sortOrder: 1 },
    { name: "Spark Plugs",       slug: "spark-plugs",       description: "Iridium, platinum and standard spark plugs",      sortOrder: 2 },
    { name: "Shock Absorbers",   slug: "shock-absorbers",   description: "Gas and hydraulic shock absorbers",               sortOrder: 3 },
  ],
  accessories: [
    { name: "Car Care & Detailing", slug: "car-care-detailing", description: "Wax, polish, shampoo and detailing products", sortOrder: 1 },
    { name: "Wipers",               slug: "wipers",              description: "Flat beam and conventional wiper blades",     sortOrder: 2 },
  ],
};

// Grandchildren keyed by parent slug
const GRANDCHILD_CATEGORIES: Record<string, { name: string; slug: string; description: string; sortOrder: number }[]> = {
  "engine-oils": [
    { name: "Toyota Engine Oil",     slug: "toyota-engine-oil",     description: "Toyota Genuine engine oils for Toyota vehicles",    sortOrder: 1 },
    { name: "Castrol Engine Oil",    slug: "castrol-engine-oil",    description: "Castrol EDGE, MAGNATEC and GTX engine oils",        sortOrder: 2 },
    { name: "Mobil Engine Oil",      slug: "mobil-engine-oil",      description: "Mobil 1 and Mobil Super engine oils",               sortOrder: 3 },
    { name: "Liqui Moly Engine Oil", slug: "liqui-moly-engine-oil", description: "Liqui Moly premium German engine oils and additives", sortOrder: 4 },
  ],
};

// ─── Products ─────────────────────────────────────────────────────────────────

// Format: [slug, sku, name, shortDesc, description, priceInCents, compareAtCents|null, stock, isFeatured, isNew]
type ProductRow = [string, string, string, string, string, number, number | null, number, boolean, boolean];

const PRODUCTS_BY_CATEGORY: Record<string, ProductRow[]> = {
  "toyota-engine-oil": [
    [
      "toyota-genuine-motor-oil-5w30-1l",
      "TOY-OIL-5W30-1L",
      "Toyota Genuine Motor Oil 5W-30 (1 Litre)",
      "Toyota factory-fill engine oil 5W-30 for petrol engines — 1 litre",
      "<p>Toyota Genuine Motor Oil 5W-30 is the factory-recommended engine oil for modern Toyota petrol engines. Formulated to Toyota's exacting specifications, it provides excellent low-temperature starting performance, superior engine protection, and helps maintain fuel economy.</p><p><strong>Compatible with:</strong> Toyota Aqua, Vitz, Corolla, Axio, Fielder, Premio, Allion, CHR, RAV4, Prius and most Toyota petrol engines recommending 5W-30.</p>",
      85000, 95000, 48, false, false,
    ],
    [
      "toyota-genuine-motor-oil-5w30-4l",
      "TOY-OIL-5W30-4L",
      "Toyota Genuine Motor Oil 5W-30 (4 Litres)",
      "Toyota factory-fill engine oil 5W-30 for petrol engines — 4 litre value pack",
      "<p>Toyota Genuine Motor Oil 5W-30 (4L) — the factory-recommended oil for most Toyota petrol engines. Ideal for full oil changes. Provides superior wear protection, cleaner pistons and consistent viscosity across a wide temperature range.</p><p><strong>Compatible with:</strong> Toyota Aqua, Vitz, Corolla, Axio, Fielder, Premio, Allion, CHR, RAV4, Prius and most Toyota petrol engines recommending 5W-30.</p>",
      295000, 345000, 84, true, false,
    ],
    [
      "toyota-genuine-motor-oil-10w30-4l",
      "TOY-OIL-10W30-4L",
      "Toyota Genuine Motor Oil 10W-30 (4 Litres)",
      "Toyota Genuine 10W-30 engine oil for older Toyota petrol engines — 4 litres",
      "<p>Toyota Genuine Motor Oil 10W-30 is suited for older Toyota petrol engines or those operating in warmer climates where a slightly higher viscosity base is preferred. Provides reliable engine protection and maintains cleanliness throughout the oil change interval.</p>",
      275000, 320000, 36, false, false,
    ],
  ],

  "castrol-engine-oil": [
    [
      "castrol-edge-5w40-1l",
      "CAS-EDGE-5W40-1L",
      "Castrol EDGE 5W-40 Full Synthetic (1 Litre)",
      "Castrol EDGE titanium full synthetic 5W-40 — maximum performance engine oil 1L",
      "<p>Castrol EDGE 5W-40 with Fluid Titanium Technology is designed for drivers who demand maximum engine performance. It transforms under pressure to reduce metal-to-metal contact, providing superior protection even during the most demanding driving conditions.</p><p><strong>Meets:</strong> ACEA A3/B4, API SN/CF. Compatible with European and Japanese performance vehicles.</p>",
      110000, 125000, 60, false, true,
    ],
    [
      "castrol-edge-5w40-4l",
      "CAS-EDGE-5W40-4L",
      "Castrol EDGE 5W-40 Full Synthetic (4 Litres)",
      "Castrol EDGE titanium full synthetic 5W-40 — 4 litre pack for full oil change",
      "<p>Castrol EDGE 5W-40 (4L) with Fluid Titanium Technology provides maximum engine performance and protection. The advanced formula maintains film strength under high pressure and temperatures, making it ideal for high-performance petrol and diesel engines.</p><p><strong>Meets:</strong> ACEA A3/B4, API SN/CF, BMW LL-01, Mercedes-Benz 229.3/229.5, VW 502.00/505.00.</p>",
      420000, 490000, 52, true, false,
    ],
    [
      "castrol-magnatec-5w30-4l",
      "CAS-MAG-5W30-4L",
      "Castrol MAGNATEC 5W-30 C3 (4 Litres)",
      "Castrol MAGNATEC intelligent molecules full synthetic 5W-30 — 4 litres",
      "<p>Castrol MAGNATEC 5W-30 C3 with intelligent molecules that cling to critical engine parts, providing an extra layer of protection from the moment you start your engine. Up to 75% of engine wear occurs at start-up — Castrol MAGNATEC reduces start-up wear for full oil change protection.</p>",
      310000, 360000, 44, false, false,
    ],
    [
      "castrol-gtx-10w40-4l",
      "CAS-GTX-10W40-4L",
      "Castrol GTX 10W-40 Semi-Synthetic (4 Litres)",
      "Castrol GTX 10W-40 semi-synthetic engine oil — 4 litres for petrol & diesel",
      "<p>Castrol GTX 10W-40 semi-synthetic is a trusted engine oil that provides proven protection for petrol and diesel engines. Its advanced formula helps prevent sludge build-up and protects against engine wear, keeping your engine running smoothly.</p>",
      280000, 320000, 38, false, false,
    ],
  ],

  "mobil-engine-oil": [
    [
      "mobil-super-3000-10w40-4l",
      "MOB-S3K-10W40-4L",
      "Mobil Super 3000 10W-40 (4 Litres)",
      "Mobil Super 3000 semi-synthetic 10W-40 for petrol and diesel engines — 4 litres",
      "<p>Mobil Super 3000 10W-40 is a semi-synthetic engine oil designed to provide good overall performance protection for modern petrol and diesel engines under a wide range of driving conditions in Sri Lanka's climate. Helps protect against deposit build-up and engine wear.</p>",
      290000, 340000, 55, false, false,
    ],
    [
      "mobil-1-5w30-full-synthetic-4l",
      "MOB-M1-5W30-4L",
      "Mobil 1 5W-30 Full Synthetic (4 Litres)",
      "Mobil 1 advanced full synthetic 5W-30 — superior performance and protection 4L",
      "<p>Mobil 1 5W-30 is an advanced full synthetic motor oil that helps extend engine life while providing outstanding engine performance. The formula provides exceptional cleaning power, wear protection and overall performance and goes beyond the toughest industry standards.</p><p><strong>Meets or exceeds:</strong> ACEA A1/B1, A5/B5, API SN Plus, GM dexos1 Gen 2.</p>",
      450000, 520000, 30, true, false,
    ],
  ],

  "liqui-moly-engine-oil": [
    [
      "liqui-moly-leichtlauf-10w40-4l",
      "LM-LAUF-10W40-4L",
      "Liqui Moly Leichtlauf 10W-40 (4 Litres)",
      "Liqui Moly high-tech semi-synthetic 10W-40 — made in Germany, 4 litres",
      "<p>Liqui Moly Leichtlauf 10W-40 is a high-tech semi-synthetic engine oil from Germany. It provides reliable protection for modern petrol and diesel engines under all operating conditions. The low-friction formula helps reduce fuel consumption and ensures quick cold starts.</p><p><strong>Meets:</strong> ACEA A3/B4, API SN/CF, BMW Longlife-98, MB 229.1, VW 501.01/505.00.</p>",
      320000, 375000, 28, false, true,
    ],
    [
      "liqui-moly-engine-flush-300ml",
      "LM-FLUSH-300ML",
      "Liqui Moly Engine Flush (300ml)",
      "Liqui Moly engine cleaning flush — removes deposits before oil change, 300ml",
      "<p>Liqui Moly Engine Flush effectively cleans the engine interior before an oil change. Removes oil sludge, varnish and other engine deposits. Simply add to the old oil 10 minutes before the oil change, run the engine at idle, then drain with the old oil.</p>",
      180000, null, 40, false, true,
    ],
  ],

  "oil-filters": [
    [
      "toyota-genuine-oil-filter-aqua-vitz",
      "TOY-OFLTR-AQV",
      "Toyota Genuine Oil Filter (Aqua / Vitz / Prius)",
      "Toyota OEM oil filter for Aqua, Vitz, Prius — genuine part",
      "<p>Toyota Genuine Oil Filter designed specifically for the Toyota Aqua, Vitz, Prius and other 1NZ/1KR/2NZ engine models. Ensures optimal oil filtration performance and maintains engine cleanliness. Use with every oil change for best results.</p>",
      65000, 75000, 120, false, false,
    ],
    [
      "bosch-oil-filter-toyota-honda",
      "BSH-OFLTR-THC",
      "Bosch Oil Filter — Toyota / Honda Universal Fit",
      "Bosch premium oil filter — fits most Toyota and Honda petrol engines",
      "<p>Bosch premium quality oil filter for Toyota and Honda vehicles. Manufactured to OEM specifications, it provides superior filtration efficiency and holds up under extreme operating conditions. The anti-drain back valve prevents dry starts.</p>",
      85000, 110000, 95, false, false,
    ],
  ],

  "air-filters": [
    [
      "toyota-genuine-air-filter-aqua-vitz",
      "TOY-AFLTR-AQV",
      "Toyota Genuine Air Filter (Aqua / Vitz)",
      "Toyota OEM engine air filter for Aqua and Vitz — genuine part",
      "<p>Toyota Genuine Air Filter for the Aqua and Vitz. Ensures optimal air flow to the engine while filtering out dust, pollen and particles. A clogged air filter reduces fuel economy and engine performance — replace every 30,000 km or as recommended.</p>",
      95000, 120000, 80, false, false,
    ],
    [
      "bosch-air-filter-universal",
      "BSH-AFLTR-UNI",
      "Bosch Air Filter — Universal Petrol Engines",
      "Bosch high-performance air filter for Toyota, Honda, Suzuki and Nissan engines",
      "<p>Bosch high-performance air filter provides excellent filtration efficiency for a wide range of Japanese petrol engines. Manufactured to OEM quality standards. Helps maintain engine performance and fuel economy by ensuring clean, unrestricted airflow.</p>",
      120000, null, 65, false, false,
    ],
  ],

  "cabin-filters": [
    [
      "bosch-cabin-filter-hepa-suzuki-nissan",
      "BSH-CAFLTR-SZN",
      "Bosch Cabin Air Filter HEPA — Suzuki / Nissan",
      "Bosch HEPA cabin pollen filter for Suzuki Swift, Baleno and Nissan March, Note",
      "<p>Bosch HEPA-grade cabin air filter for Suzuki and Nissan vehicles. Filters out dust, pollen, fine particles and allergens from the cabin air. The HEPA-grade media traps particles down to 0.3 microns, ideal for Sri Lanka's urban air quality. Replace every 15,000 km or annually.</p>",
      120000, 150000, 55, false, false,
    ],
  ],

  "spark-plugs": [
    [
      "ngk-iridium-spark-plugs-set-4",
      "NGK-IRID-SET4",
      "NGK Iridium Spark Plugs (Set of 4)",
      "NGK iridium tip spark plugs for petrol engines — set of 4, superior performance",
      "<p>NGK Iridium spark plugs feature a ultra-fine 0.6mm iridium tip that delivers consistent spark, improved ignition efficiency and longer service life (up to 100,000 km). Ideal for Toyota, Honda, Suzuki and Nissan petrol engines. Improves fuel economy and reduces emissions.</p>",
      350000, 420000, 42, true, false,
    ],
    [
      "ngk-standard-spark-plugs-set-4",
      "NGK-STD-SET4",
      "NGK Standard Spark Plugs (Set of 4)",
      "NGK standard copper core spark plugs — set of 4, OEM quality",
      "<p>NGK Standard copper core spark plugs are the world's leading OEM spark plug brand. Designed to provide reliable ignition performance for most Japanese petrol engines at an affordable price. Replace every 20,000–30,000 km for optimal engine performance.</p>",
      120000, 145000, 88, false, false,
    ],
    [
      "denso-iridium-spark-plugs-set-4",
      "DEN-IRID-SET4",
      "Denso Iridium Power Spark Plugs (Set of 4)",
      "Denso iridium power spark plugs — set of 4, OEM fitment for Toyota engines",
      "<p>Denso Iridium Power spark plugs use a 1.1mm iridium alloy centre electrode to deliver stable sparking performance and longer life. As the OEM supplier for Toyota, Denso plugs are a trusted choice for Toyota Aqua, Vitz, Corolla, Premio and more.</p>",
      320000, 380000, 35, false, true,
    ],
  ],

  "brake-parts": [
    [
      "honda-genuine-brake-pads-front",
      "HON-BPADS-FRNT",
      "Honda Genuine Brake Pads — Front Set",
      "Honda OEM front brake pads for Honda Fit, Grace, Freed and Vezel",
      "<p>Honda Genuine front brake pads manufactured to Honda's exact specifications. Provides consistent braking performance, minimal dust and low noise. Compatible with Honda Fit GE/GK, Grace, Freed and Vezel. Essential safety component — replace every 40,000 km or when worn.</p>",
      450000, 520000, 28, false, false,
    ],
    [
      "brembo-brake-pads-universal",
      "BRE-BPADS-UNI",
      "Brembo Premium Brake Pads — Universal Fit",
      "Brembo high-performance brake pads for Japanese compact cars — universal fit",
      "<p>Brembo Premium brake pads provide superior stopping power, heat resistance and consistent pedal feel. The advanced friction material reduces brake fade under repeated heavy braking. Compatible with most Toyota, Honda, Suzuki and Nissan compact vehicles.</p>",
      320000, null, 20, false, false,
    ],
    [
      "toyota-genuine-brake-pads-front",
      "TOY-BPADS-FRNT",
      "Toyota Genuine Brake Pads — Front Set",
      "Toyota OEM front brake pads for Aqua, Vitz, Corolla and Premio",
      "<p>Toyota Genuine front brake pads ensure precise braking performance for your Toyota. Manufactured to OEM tolerances for perfect fitment and consistent pedal feel. Compatible with Toyota Aqua, Vitz, Corolla, Axio and Premio. Replace when brake indicator activates or wear is visible.</p>",
      380000, 420000, 32, false, false,
    ],
  ],

  "shock-absorbers": [
    [
      "kyb-excel-g-shock-absorber-front-pair",
      "KYB-EXG-FRNT-PR",
      "KYB Excel-G Shock Absorbers — Front Pair",
      "KYB Excel-G gas-charged shock absorbers — front pair for compact Japanese vehicles",
      "<p>KYB Excel-G shock absorbers are gas-charged for superior handling, steering precision and ride comfort. As the world's #1 OEM shock absorber manufacturer, KYB provides factory-quality replacements for most Japanese compact vehicles. The twin-tube design delivers a comfortable, controlled ride while reducing body roll and improving braking distance.</p><p><strong>Fits:</strong> Toyota Vitz, Fit, Corolla, Axio and similar platforms. Sold as a front pair.</p>",
      1200000, 1450000, 12, true, false,
    ],
  ],

  "car-care-detailing": [
    [
      "3m-pro-series-wax-polish-kit",
      "3M-WAX-PROKIT",
      "3M Pro Series Car Wax & Polish Kit",
      "3M professional wax and polish kit — deep shine and paint protection",
      "<p>The 3M Pro Series Car Wax & Polish Kit includes a premium carnauba wax and a fine cut polish to restore and protect your vehicle's paintwork. Easy to apply by hand or machine. Provides a deep, mirror-like shine and a durable protective coating against UV, rain and minor scratches.</p>",
      180000, 220000, 25, false, true,
    ],
    [
      "turtle-wax-car-shampoo-500ml",
      "TWX-SHMP-500ML",
      "Turtle Wax Car Shampoo (500ml)",
      "Turtle Wax foaming car wash shampoo — streak-free clean, 500ml",
      "<p>Turtle Wax Car Shampoo's advanced foaming formula gently lifts and removes dirt, grime and road film without stripping wax protection. pH-balanced for all paint types and clear coat finishes. Produces rich, luxurious suds for a safe, scratch-free wash.</p>",
      75000, 95000, 60, false, false,
    ],
  ],

  "wipers": [
    [
      "bosch-aerotwin-wiper-blades-pair",
      "BSH-AERTWN-PR",
      "Bosch AEROTWIN Flat Beam Wiper Blades (Pair)",
      "Bosch AEROTWIN frameless flat beam wipers — universal fit pair",
      "<p>Bosch AEROTWIN flat beam wiper blades deliver superior wiping performance with no streaks or smearing in all weather conditions. The frameless design prevents snow and ice build-up. Universal mounting adapter kit included — fits most Toyota, Honda, Suzuki and Nissan models. Replace annually or when wiping quality deteriorates.</p>",
      145000, 175000, 50, false, false,
    ],
  ],
};

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user
  const passwordHash = await bcrypt.hash("Admin@123456", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@speededgeautocare.lk" },
    update: {},
    create: {
      email: "admin@speededgeautocare.lk",
      name: "Speed Edge Admin",
      whatsapp: "+94711234567",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`✅ Admin: ${admin.email}`);

  // Deactivate any root categories not in our canonical list (e.g., from old seeds)
  const canonicalRootSlugs = ROOT_CATEGORIES.map((c) => c.slug);
  await prisma.category.updateMany({
    where: { parentId: null, slug: { notIn: canonicalRootSlugs } },
    data: { isActive: false },
  });

  // Root categories
  const rootMap: Record<string, string> = {}; // slug → id
  for (const cat of ROOT_CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, sortOrder: cat.sortOrder },
      create: cat,
    });
    rootMap[cat.slug] = record.id;
  }
  console.log(`✅ ${ROOT_CATEGORIES.length} root categories`);

  // Child categories
  const childMap: Record<string, string> = {}; // slug → id
  for (const [parentSlug, children] of Object.entries(CHILD_CATEGORIES)) {
    const parentId = rootMap[parentSlug];
    for (const child of children) {
      const record = await prisma.category.upsert({
        where: { slug: child.slug },
        update: { name: child.name, description: child.description, sortOrder: child.sortOrder, parentId },
        create: { ...child, parentId },
      });
      childMap[child.slug] = record.id;
    }
  }
  const childCount = Object.values(CHILD_CATEGORIES).reduce((s, a) => s + a.length, 0);
  console.log(`✅ ${childCount} child categories`);

  // Grandchild categories
  const grandchildMap: Record<string, string> = {}; // slug → id
  for (const [parentSlug, grandchildren] of Object.entries(GRANDCHILD_CATEGORIES)) {
    const parentId = childMap[parentSlug];
    for (const gc of grandchildren) {
      const record = await prisma.category.upsert({
        where: { slug: gc.slug },
        update: { name: gc.name, description: gc.description, sortOrder: gc.sortOrder, parentId },
        create: { ...gc, parentId },
      });
      grandchildMap[gc.slug] = record.id;
    }
  }
  const gcCount = Object.values(GRANDCHILD_CATEGORIES).reduce((s, a) => s + a.length, 0);
  console.log(`✅ ${gcCount} grandchild categories`);

  // All category id lookups (grandchild + child + root for leaf products)
  const allCatMap: Record<string, string> = { ...rootMap, ...childMap, ...grandchildMap };

  // Products
  let productCount = 0;
  for (const [categorySlug, rows] of Object.entries(PRODUCTS_BY_CATEGORY)) {
    const categoryId = allCatMap[categorySlug];
    if (!categoryId) {
      console.warn(`⚠️  Category not found for slug: ${categorySlug}`);
      continue;
    }
    for (const [slug, sku, name, shortDesc, description, priceInCents, compareAtCents, stock, isFeatured, isNew] of rows) {
      await prisma.product.upsert({
        where: { slug },
        update: { name, shortDesc, description, priceInCents, compareAtCents, stock, isFeatured, isNew, categoryId },
        create: {
          slug,
          sku,
          name,
          shortDesc,
          description,
          priceInCents,
          compareAtCents,
          stock,
          isFeatured,
          isNew,
          status: "ACTIVE",
          trackInventory: true,
          categoryId,
        },
      });
      productCount++;
    }
  }
  console.log(`✅ ${productCount} products`);

  // Hero slides
  const heroSlideData = [
    {
      eyebrow: "Summer Sale — Up to 30% Off",
      headlineLine1: "Sri Lanka's #1",
      headlineLine2: "Auto Care",
      headlineLine3: "Platform",
      highlightLine: 2,
      subtitle: "Shop genuine parts, book expert services, and keep your vehicle in peak condition — all in one place.",
      primaryBtnText: "Shop Now",
      primaryBtnHref: "/shop",
      secondaryBtnText: "Book a Service",
      secondaryBtnHref: "#contact",
      trust: "500+ Happy Customers",
      stat: "10+ Years Experience",
      sortOrder: 0,
      isActive: true,
    },
    {
      eyebrow: "OEM Genuine Parts — Nationwide Delivery",
      headlineLine1: "Quality Parts",
      headlineLine2: "Delivered to",
      headlineLine3: "Your Door",
      highlightLine: 2,
      subtitle: "From filters and spark plugs to shock absorbers — genuine parts for Toyota, Honda, Suzuki and more.",
      primaryBtnText: "Browse Parts",
      primaryBtnHref: "/shop",
      secondaryBtnText: "View Services",
      secondaryBtnHref: "#services",
      trust: "Genuine OEM Parts",
      stat: "98% Satisfaction Rate",
      sortOrder: 1,
      isActive: true,
    },
    {
      eyebrow: "Professional Workshop — Colombo 05",
      headlineLine1: "Expert Auto",
      headlineLine2: "Service You",
      headlineLine3: "Can Trust",
      highlightLine: 2,
      subtitle: "Certified technicians, transparent pricing, and on-time delivery for all makes and models.",
      primaryBtnText: "Book Appointment",
      primaryBtnHref: "#contact",
      secondaryBtnText: "Our Services",
      secondaryBtnHref: "#services",
      trust: "Certified Technicians",
      stat: "8 Service Types",
      sortOrder: 2,
      isActive: true,
    },
  ];

  for (const slide of heroSlideData) {
    await prisma.heroSlide.upsert({
      where: { id: `seed-hero-${slide.sortOrder}` },
      update: { ...slide },
      create: { id: `seed-hero-${slide.sortOrder}`, ...slide },
    });
  }
  console.log(`✅ ${heroSlideData.length} hero slides`);

  console.log("🎉 Seed complete!");
  console.log("   Admin: admin@speededgeautocare.lk / Admin@123456");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
