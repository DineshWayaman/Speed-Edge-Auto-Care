"use client";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border border-[#1C1C21] bg-[#111114] p-10 text-center space-y-3">
      <p className="text-[#F2F2F2] font-medium">Something went wrong</p>
      <p className="text-sm text-[#888899]">{error.message || "An unexpected error occurred."}</p>
      <button
        onClick={reset}
        className="text-sm bg-[#E8A000] hover:bg-[#C07800] text-black font-semibold px-5 py-2.5 rounded-lg transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
