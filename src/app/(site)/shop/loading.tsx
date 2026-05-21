export default function ShopLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex gap-8">
        {/* Filter sidebar skeleton */}
        <aside className="hidden lg:block w-56 shrink-0 space-y-6">
          <div className="h-5 w-24 bg-[#1C1C21] rounded animate-pulse" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-8 bg-[#1C1C21] rounded-lg animate-pulse" />
            ))}
          </div>
        </aside>
        {/* Product grid skeleton */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-[#111114] border border-[#1C1C21] overflow-hidden">
              <div className="aspect-square bg-[#1C1C21] animate-pulse" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-[#1C1C21] rounded animate-pulse w-3/4" />
                <div className="h-4 bg-[#1C1C21] rounded animate-pulse w-1/2" />
                <div className="h-8 bg-[#1C1C21] rounded-lg animate-pulse mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
