"use client";

export function SourceBadge({ source, year }: { source: string; year?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] text-gray-400 bg-gray-800 border border-gray-700 px-2 py-0.5 rounded-full">
      {source}
      {year && <span className="text-gray-500">({year})</span>}
    </span>
  );
}
