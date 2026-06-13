import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";
import { Star } from "lucide-react";

interface Product {
  id: string;
  name: string;
  slug: string;
  shortDesc?: string | null;
  priceInCents: number;
  compareAtCents?: number | null;
  stock: number;
  trackInventory: boolean;
  isNew: boolean;
  images: { url: string; alt?: string | null }[];
  category: { name: string; slug: string };
}

function fmt(cents: number) {
  return `LKR ${(cents / 100).toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;
}

export default function NewArrivalsSection({ products }: { products: Product[] }) {
  return (
    <section id="products" className="bg-white py-10 md:py-14">
      <div className="container-base">
        {/* Header */}
        <div className="flex items-center justify-between mb-7 gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1 h-8 bg-[#DC2626] rounded-full block" />
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 leading-none">New Arrivals</h2>
              <p className="text-xs text-gray-400 mt-0.5">Fresh stock — genuine parts & accessories</p>
            </div>
          </div>
          <Link href="/shop" className="flex items-center gap-1.5 text-sm text-[#DC2626] hover:text-[#B91C1C] font-bold transition-colors flex-shrink-0 group">
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Product grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
            {products.map((product) => {
              const discount = product.compareAtCents
                ? Math.round((1 - product.priceInCents / product.compareAtCents) * 100)
                : null;
              const image = product.images[0];

              return (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-red-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: "1/1" }}>
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image.url}
                        alt={image.alt || product.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ImageOff className="w-8 h-8 text-gray-200" />
                      </div>
                    )}
                    {discount && (
                      <span className="absolute top-2 left-2 bg-[#DC2626] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        -{discount}%
                      </span>
                    )}
                    {product.isNew && !discount && (
                      <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        NEW
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3.5 flex flex-col flex-1">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-1">
                      {product.category.name}
                    </p>
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-[#DC2626] transition-colors line-clamp-2 leading-snug flex-1 mb-2">
                      {product.name}
                    </span>

                    {/* Stars placeholder */}
                    <div className="flex items-center gap-0.5 mb-2.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-[#DC2626] font-bold text-sm">{fmt(product.priceInCents)}</span>
                      {product.compareAtCents && (
                        <span className="text-gray-400 text-[10px] line-through">{fmt(product.compareAtCents)}</span>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1.5 w-full py-2 bg-gray-900 group-hover:bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wide rounded-lg transition-colors">
                      Add to Cart
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">No products yet. Check back soon!</p>
          </div>
        )}

        {/* Load more */}
        {products.length >= 12 && (
          <div className="text-center mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#DC2626] text-gray-600 hover:text-[#DC2626] text-sm font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-sm"
            >
              Load More Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
