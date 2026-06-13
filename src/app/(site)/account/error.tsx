"use client";

export default function AccountError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex-1 rounded-xl border border-gray-100 bg-white p-10 text-center">
      <p className="text-gray-500 mb-4">Failed to load this page.</p>
      <button
        onClick={reset}
        className="text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
