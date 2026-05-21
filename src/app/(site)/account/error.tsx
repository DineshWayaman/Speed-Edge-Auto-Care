"use client";

export default function AccountError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex-1 rounded-xl border border-[#1C1C21] bg-[#111114] p-10 text-center">
      <p className="text-[#888899] mb-4">Failed to load this page.</p>
      <button
        onClick={reset}
        className="text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
