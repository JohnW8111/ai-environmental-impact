"use client";

import { useState, useEffect } from "react";
import { GridCarbonMap } from "@/components/charts/GridCarbonMap";
import { SourceBadge } from "@/components/cards/SourceBadge";
import dcLocations from "@/data/data-center-locations.json";

export function LiveGrid() {
  const [locations] = useState(dcLocations.locations);

  return (
    <div id="grid" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          Global Data Center Map
        </h2>
        <SourceBadge source="Company Reports" year={2025} />
      </div>
      <p className="text-sm text-gray-400">
        Major cloud data center locations where AI workloads run. Larger dots
        indicate higher capacity clusters.
      </p>
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        <GridCarbonMap locations={locations} />
      </div>

      {/* Region breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(
          locations.reduce<Record<string, number>>((acc, loc) => {
            acc[loc.region] = (acc[loc.region] || 0) + 1;
            return acc;
          }, {})
        )
          .sort((a, b) => b[1] - a[1])
          .map(([region, count]) => (
            <div
              key={region}
              className="bg-gray-800 rounded-lg border border-gray-700 p-3 text-center"
            >
              <div className="text-lg font-bold text-amber-400">{count}</div>
              <div className="text-xs text-gray-400">{region}</div>
            </div>
          ))}
      </div>
    </div>
  );
}
