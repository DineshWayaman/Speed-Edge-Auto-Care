export default function AccountLoading() {
  return (
    <div className="flex-1 space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-gray-100 bg-white p-4 space-y-2">
            <div className="h-3 w-16 bg-gray-100 rounded animate-pulse" />
            <div className="h-6 w-24 bg-gray-100 rounded animate-pulse" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-gray-100 bg-white overflow-hidden">
        <div className="px-4 py-3.5 border-b border-gray-100">
          <div className="h-5 w-32 bg-gray-100 rounded animate-pulse" />
        </div>
        <div className="divide-y divide-gray-100">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="px-4 py-3 flex justify-between">
              <div className="space-y-1.5">
                <div className="h-4 w-28 bg-gray-100 rounded animate-pulse" />
                <div className="h-3 w-20 bg-gray-100 rounded animate-pulse" />
              </div>
              <div className="h-4 w-20 bg-gray-100 rounded animate-pulse self-center" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
