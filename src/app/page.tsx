"use client";

import { useState, useEffect } from "react";
import { ViewToggle } from "@/components/layout/ViewToggle";
import { StatCard } from "@/components/cards/StatCard";
import { PersonalScale } from "@/components/sections/PersonalScale";
import { NationalScale } from "@/components/sections/NationalScale";
import { OpportunityCostSection } from "@/components/sections/OpportunityCostSection";
import { TrendsOverTime } from "@/components/sections/TrendsOverTime";
import { CompanyComparison } from "@/components/sections/CompanyComparison";
import { LiveGrid } from "@/components/sections/LiveGrid";
import { ModelEfficiency } from "@/components/sections/ModelEfficiency";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { METRIC_COLORS } from "@/lib/constants";
import type { ViewScale, OverviewStats } from "@/lib/types";
import { formatWithCommas } from "@/lib/format";

export default function Home() {
  const [view, setView] = useState<ViewScale>("personal");
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/overview")
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-10">
      {/* Hero overview stats */}
      <section id="overview">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-100 mb-2">
            The Environmental Cost of AI
          </h2>
          <p className="text-sm text-gray-400 max-w-2xl">
            AI is transforming every industry — but its environmental footprint
            is growing fast. Here are the numbers, in context.
          </p>
        </div>

        {loading || !stats ? (
          <LoadingSkeleton rows={3} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label="AI Energy Consumption"
              value={formatWithCommas(stats.aiEnergyTwh)}
              unit="TWh/year"
              color={METRIC_COLORS.energy}
              subtext={`${formatWithCommas(stats.totalDcEnergyTwh)} TWh total data centers (${stats.dataYear})`}
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
            <StatCard
              label="AI Carbon Emissions"
              value={stats.aiCarbonMt.toString()}
              unit="Mt CO2eq/year"
              color={METRIC_COLORS.carbon}
              subtext={`Range: ${stats.aiCarbonLow}–${stats.aiCarbonHigh} Mt (est. 2025)`}
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              }
            />
            <StatCard
              label="AI Water Consumption"
              value={formatWithCommas(stats.aiWaterBillionLiters)}
              unit="billion liters/year"
              color={METRIC_COLORS.water}
              subtext={`Range: ${stats.aiWaterLow}–${stats.aiWaterHigh} B liters (est. 2025)`}
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z" />
                </svg>
              }
            />
          </div>
        )}
      </section>

      {/* View toggle + active view */}
      <section id="compare">
        <ViewToggle active={view} onChange={setView} />
        <div className="mt-6">
          {view === "personal" && <PersonalScale />}
          {view === "national" && <NationalScale />}
          {view === "opportunity" && <OpportunityCostSection />}
        </div>
      </section>

      {/* Always visible sections */}
      <TrendsOverTime />
      <LiveGrid />
      <ModelEfficiency />
      <CompanyComparison />
    </div>
  );
}
