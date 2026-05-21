export default function ProductLoading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Image gallery skeleton */}
        <div className="w-full md:w-1/2 space-y-3">
          <div className="aspect-square rounded-xl bg-[#1C1C21] animate-pulse" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-16 h-16 rounded-lg bg-[#1C1C21] animate-pulse" />
            ))}
          </div>
        </div>
        {/* Product info skeleton */}
        <div className="flex-1 space-y-4">
          <div className="h-3 w-24 bg-[#1C1C21] rounded animate-pulse" />
          <div className="h-8 bg-[#1C1C21] rounded animate-pulse w-4/5" />
          <div className="h-6 bg-[#1C1C21] rounded animate-pulse w-1/3" />
          <div className="space-y-2 pt-2">
            <div className="h-3 bg-[#1C1C21] rounded animate-pulse" />
            <div className="h-3 bg-[#1C1C21] rounded animate-pulse" />
            <div className="h-3 bg-[#1C1C21] rounded animate-pulse w-2/3" />
          </div>
          <div className="h-12 bg-[#1C1C21] rounded-xl animate-pulse mt-4" />
        </div>
      </div>
    </div>
  );
}
