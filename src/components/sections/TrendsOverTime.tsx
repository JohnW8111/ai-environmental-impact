"use client";

import { useState, useEffect } from "react";
import { EnergyTrendChart } from "@/components/charts/EnergyTrendChart";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ErrorBanner } from "@/components/shared/ErrorBanner";
import { SourceBadge } from "@/components/cards/SourceBadge";
import type { EnergyTrendPoint } from "@/lib/types";

export function TrendsOverTime() {
  const [data, setData] = useState<EnergyTrendPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/trends")
      .then((r) => r.json())
      .then((res) => {
        setData(res.data);
        setError(null);
      })
      .catch(() => setError("Failed to load trend data"))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <ErrorBanner message={error} />;
  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div id="trends" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          Energy Trends (2020-2030)
        </h2>
        <SourceBadge source="IEA" year={2025} />
      </div>
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        <div className="flex items-center gap-4 mb-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-500" />
            <span className="text-gray-300">Total Data Centers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="text-gray-300">AI Share</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            Dashed = projected
          </div>
        </div>
        <EnergyTrendChart data={data} />
      </div>
    </div>
  );
}
