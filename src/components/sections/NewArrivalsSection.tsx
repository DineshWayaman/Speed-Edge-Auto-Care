import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ShopProductCard from "@/components/ui/ShopProductCard";
import { SAMPLE_PRODUCTS } from "@/lib/constants";

export default function NewArrivalsSection() {
  const featured = SAMPLE_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const rest = SAMPLE_PRODUCTS.filter((p) => !p.isFeatured).slice(0, 8);
  const all = [...featured, ...rest].slice(0, 12);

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

        {/* Product grid — 6 col desktop like autospot.lk */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {all.map((product) => (
            <ShopProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#DC2626] text-gray-600 hover:text-[#DC2626] text-sm font-semibold px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-sm"
          >
            Load More Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
