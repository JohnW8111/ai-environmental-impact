"use client";

import { useState, useEffect } from "react";
import { OpportunityCostChart } from "@/components/charts/OpportunityCostChart";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ErrorBanner } from "@/components/shared/ErrorBanner";
import { SourceBadge } from "@/components/cards/SourceBadge";
import type { OpportunityCost } from "@/lib/types";

export function OpportunityCostSection() {
  const [cost, setCost] = useState<OpportunityCost | null>(null);
  const [inputs, setInputs] = useState<{
    energyTwh: number;
    waterBillionLiters: number;
    carbonMt: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/opportunity")
      .then((r) => r.json())
      .then((data) => {
        setCost({
          energyHomesPoweredMillions: data.energyHomesPoweredMillions,
          waterOlympicPools: data.waterOlympicPools,
          carbonTreesBillions: data.carbonTreesBillions,
          carbonFlightsMillions: data.carbonFlightsMillions,
        });
        setInputs(data.inputs);
        setError(null);
      })
      .catch(() => setError("Failed to load opportunity cost data"))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <ErrorBanner message={error} />;
  if (loading || !cost || !inputs) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          What Else Could This Power?
        </h2>
        <SourceBadge source="EPA / EIA" year={2024} />
      </div>
      <p className="text-sm text-gray-400">
        If AI&apos;s annual energy, water, and carbon footprint were redirected, here&apos;s
        what it could accomplish instead.
      </p>
      <OpportunityCostChart cost={cost} inputs={inputs} />
    </div>
  );
}
