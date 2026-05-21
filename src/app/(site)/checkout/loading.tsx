export default function CheckoutLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="h-8 w-36 bg-[#1C1C21] rounded animate-pulse mb-8" />
      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-4">
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4">
            <div className="h-5 w-40 bg-[#1C1C21] rounded animate-pulse" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-10 bg-[#1C1C21] rounded-lg animate-pulse" />
            ))}
          </div>
          <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-3">
            <div className="h-5 w-32 bg-[#1C1C21] rounded animate-pulse" />
            <div className="h-12 bg-[#1C1C21] rounded-lg animate-pulse" />
            <div className="h-12 bg-[#1C1C21] rounded-lg animate-pulse" />
          </div>
        </div>
        <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-4 h-fit">
          <div className="h-5 w-28 bg-[#1C1C21] rounded animate-pulse" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-12 h-12 rounded bg-[#1C1C21] animate-pulse shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 bg-[#1C1C21] rounded animate-pulse" />
                <div className="h-3 w-16 bg-[#1C1C21] rounded animate-pulse" />
              </div>
            </div>
          ))}
          <div className="pt-3 border-t border-[#1C1C21] space-y-2">
            <div className="h-4 bg-[#1C1C21] rounded animate-pulse" />
            <div className="h-11 bg-[#1C1C21] rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
