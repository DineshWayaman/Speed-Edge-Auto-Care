import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create SUPER_ADMIN user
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
  console.log(`✅ Admin user created: ${admin.email}`);

  // Create root categories (client defines these via admin panel — these are just samples)
  const categories = [
    {
      name: "Car Care & Detailing",
      slug: "car-care-detailing",
      description: "Shampoos, waxes, polishes, and detailing accessories",
    },
    {
      name: "Spare Parts & Filters",
      slug: "spare-parts-filters",
      description: "Oil filters, air filters, brake pads, and more",
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Seat covers, floor mats, dash cams, and add-ons",
    },
    {
      name: "Tools & Equipment",
      slug: "tools-equipment",
      description: "Jacks, jump starters, tyre inflators, and diagnostic tools",
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log(`✅ ${categories.length} categories created`);

  console.log("🎉 Seed complete!");
  console.log("   Admin login: admin@speededgeautocare.lk / Admin@123456");
  console.log("   ⚠️  Change the admin password immediately after first login.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
