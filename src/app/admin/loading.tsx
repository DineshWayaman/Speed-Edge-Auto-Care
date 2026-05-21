export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-48 bg-[#1C1C21] rounded animate-pulse" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-[#1C1C21] bg-[#111114] p-5 space-y-3">
            <div className="h-3 w-20 bg-[#1C1C21] rounded animate-pulse" />
            <div className="h-7 w-28 bg-[#1C1C21] rounded animate-pulse" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-[#1C1C21] bg-[#111114] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#1C1C21]">
          <div className="h-5 w-32 bg-[#1C1C21] rounded animate-pulse" />
        </div>
        <div className="divide-y divide-[#1C1C21]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="px-4 py-3.5 flex gap-4">
              <div className="h-4 w-32 bg-[#1C1C21] rounded animate-pulse" />
              <div className="h-4 w-24 bg-[#1C1C21] rounded animate-pulse" />
              <div className="h-4 w-16 bg-[#1C1C21] rounded animate-pulse ml-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
