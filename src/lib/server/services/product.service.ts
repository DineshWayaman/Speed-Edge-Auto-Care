import "server-only";
import { db } from "@/lib/server/db";
import { createSlug } from "@/lib/utils/slug";
import type { ProductInput, UpdateProductInput } from "@/lib/validations/product";
import type { ProductStatus } from "@prisma/client";

const PUBLIC_PRODUCT_SELECT = {
  id: true,
  name: true,
  slug: true,
  shortDesc: true,
  priceInCents: true,
  compareAtCents: true,
  stock: true,
  trackInventory: true,
  isFeatured: true,
  isNew: true,
  status: true,
  images: { select: { url: true, alt: true, sortOrder: true }, orderBy: { sortOrder: "asc" as const } },
  category: { select: { name: true, slug: true } },
};

async function getCategoryAndDescendantSlugs(slug: string): Promise<string[]> {
  const cat = await db.category.findUnique({
    where: { slug },
    select: {
      slug: true,
      children: {
        select: {
          slug: true,
          children: { select: { slug: true } },
        },
      },
    },
  });
  if (!cat) return [slug];
  return [
    cat.slug,
    ...cat.children.flatMap((c) => [c.slug, ...c.children.map((g) => g.slug)]),
  ];
}

export async function listProducts(opts: {
  categorySlug?: string;
  status?: ProductStatus;
  search?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
}) {
  const { categorySlug, status = "ACTIVE", search, page = 1, limit = 24, featured } = opts;
  const skip = (page - 1) * limit;

  const categorySlugs = categorySlug
    ? await getCategoryAndDescendantSlugs(categorySlug)
    : null;

  const where = {
    status,
    ...(categorySlugs && { category: { slug: { in: categorySlugs } } }),
    ...(featured !== undefined && { isFeatured: featured }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" as const } },
        { shortDesc: { contains: search, mode: "insensitive" as const } },
        { sku: { contains: search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [products, total] = await Promise.all([
    db.product.findMany({ where, select: PUBLIC_PRODUCT_SELECT, skip, take: limit, orderBy: { createdAt: "desc" } }),
    db.product.count({ where }),
  ]);

  return { products, total, pages: Math.ceil(total / limit) };
}

export async function getProductBySlug(slug: string) {
  return db.product.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      category: { select: { name: true, slug: true } },
      tags: { include: { tag: { select: { name: true, slug: true } } } },
      reviews: {
        where: { isApproved: true },
        include: { user: { select: { name: true, avatarUrl: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  });
}

export async function createProduct(data: ProductInput) {
  const slug = data.slug || createSlug(data.name);
  const { tags, images, ...rest } = data;

  return db.product.create({
    data: {
      ...rest,
      slug,
      tags: {
        create: (tags ?? []).map((tagId) => ({ tag: { connect: { id: tagId } } })),
      },
      images: {
        create: (images ?? []).map((img, i) => ({
          url: img.url,
          publicId: img.publicId,
          alt: img.alt ?? null,
          sortOrder: i,
        })),
      },
    },
  });
}

export async function updateProduct(data: UpdateProductInput) {
  const { id, tags, images, ...rest } = data;
  return db.product.update({
    where: { id },
    data: {
      ...rest,
      ...(tags && {
        tags: {
          deleteMany: {},
          create: tags.map((tagId) => ({ tag: { connect: { id: tagId } } })),
        },
      }),
      ...(images !== undefined && {
        images: {
          deleteMany: {},
          create: images.map((img, i) => ({
            url: img.url,
            publicId: img.publicId,
            alt: img.alt ?? null,
            sortOrder: i,
          })),
        },
      }),
    },
  });
}

export async function deleteProduct(id: string) {
  return db.product.update({ where: { id }, data: { status: "ARCHIVED" } });
}

export async function getLowStockProducts() {
  // Prisma doesn't support column-to-column comparison in where — use raw SQL
  return db.$queryRaw<
    { id: string; name: string; sku: string; stock: number; lowStockAlert: number }[]
  >`
    SELECT id, name, sku, stock, "lowStockAlert"
    FROM "Product"
    WHERE status = 'ACTIVE'
      AND "trackInventory" = true
      AND stock <= "lowStockAlert"
    ORDER BY stock ASC
  `;
}
