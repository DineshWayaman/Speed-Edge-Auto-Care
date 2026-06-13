import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { db } from "@/lib/server/db";

async function getFeaturedProducts() {
  try {
    return await db.product.findMany({
      where: { status: "ACTIVE" },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        images: { take: 1, select: { url: true, alt: true } },
        category: { select: { name: true, slug: true } },
      },
    });
  } catch {
    return [];
  }
}

export default async function FeaturedProductsSection() {
  const products = await getFeaturedProducts();

  if (products.length === 0) {
    return (
      <section className="bg-[#F5F5F5] section-py">
        <div className="container-base text-center">
          <span className="section-label">Online Shop</span>
          <h2 className="text-display font-bold text-gray-900 mb-3">
            Featured <span className="text-[#DC2626]">Products</span>
          </h2>
          <p className="text-gray-500 text-sm mb-6">Products coming soon. Visit our shop for more.</p>
          <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
            Visit Shop <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F5F5] section-py">
      <div className="container-base">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            <span className="section-label">Online Shop</span>
            <h2 className="text-display font-bold text-gray-900">
              Featured <span className="text-[#DC2626]">Products</span>
            </h2>
            <p className="text-gray-500 mt-2 text-sm">Genuine parts and accessories for your vehicle.</p>
          </div>
          <Link href="/shop" className="flex items-center gap-2 text-[#DC2626] hover:text-[#B91C1C] font-semibold text-sm transition-colors flex-shrink-0">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
          {products.map((product) => {
            const image = product.images[0];
            const outOfStock = product.trackInventory && product.stock === 0;
            const discount = product.compareAtCents && product.compareAtCents > product.priceInCents
              ? Math.round((1 - product.priceInCents / product.compareAtCents) * 100)
              : null;

            return (
              <Link
                key={product.id}
                href={`/shop/${product.category.slug}/${product.slug}`}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-card-md transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-square bg-gray-50 overflow-hidden">
                  {image ? (
                    <img
                      src={image.url}
                      alt={image.alt ?? product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-8 h-8 text-gray-300" />
                    </div>
                  )}
                  {discount && (
                    <span className="absolute top-2 left-2 bg-[#DC2626] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      -{discount}%
                    </span>
                  )}
                  {product.isNew && !discount && (
                    <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      NEW
                    </span>
                  )}
                  {outOfStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Out of Stock</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">{product.category.name}</p>
                  <h3 className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors line-clamp-2 leading-snug flex-1 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[#DC2626] font-bold text-sm">
                      LKR {(product.priceInCents / 100).toLocaleString()}
                    </span>
                    {product.compareAtCents && (
                      <span className="text-gray-400 text-xs line-through">
                        {(product.compareAtCents / 100).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
