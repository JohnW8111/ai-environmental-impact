"use client";

import type { ViewScale } from "@/lib/types";
import { VIEW_LABELS } from "@/lib/constants";

interface ViewToggleProps {
  active: ViewScale;
  onChange: (view: ViewScale) => void;
}

const views: ViewScale[] = ["personal", "national", "opportunity"];

export function ViewToggle({ active, onChange }: ViewToggleProps) {
  return (
    <div className="flex bg-gray-800 rounded-lg p-1 border border-gray-700">
      {views.map((view) => (
        <button
          key={view}
          onClick={() => onChange(view)}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${
            active === view
              ? "bg-gray-700 text-white shadow-sm"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          {VIEW_LABELS[view]}
        </button>
      ))}
    </div>
  );
}
