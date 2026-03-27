"use client";

import { useState, useEffect } from "react";
import { EnergyBarChart } from "@/components/charts/EnergyBarChart";
import { CarbonBarChart } from "@/components/charts/CarbonBarChart";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ErrorBanner } from "@/components/shared/ErrorBanner";
import { SourceBadge } from "@/components/cards/SourceBadge";
import type { CountryElectricity, IndustryEmission } from "@/lib/types";

type MetricTab = "energy" | "carbon" | "water";

export function NationalScale() {
  const [tab, setTab] = useState<MetricTab>("energy");
  const [countries, setCountries] = useState<CountryElectricity[]>([]);
  const [industries, setIndustries] = useState<IndustryEmission[]>([]);
  const [aiWater, setAiWater] = useState<{ annual_billion_liters_mid: number } | null>(null);
  const [waterCities, setWaterCities] = useState<Array<{ name: string; annual_bl: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/national")
      .then((r) => r.json())
      .then((data) => {
        setCountries(data.countries);
        setIndustries(data.industries);
        setAiWater(data.aiWater);
        setWaterCities(data.waterComparisons);
        setError(null);
      })
      .catch(() => setError("Failed to load national comparison data"))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <ErrorBanner message={error} />;
  if (loading) return <LoadingSkeleton rows={6} />;

  const tabs: { key: MetricTab; label: string }[] = [
    { key: "energy", label: "Energy vs Countries" },
    { key: "carbon", label: "Carbon vs Industries" },
    { key: "water", label: "Water vs Cities" },
  ];

  const topCountries = countries.slice(0, 15);

  const waterChartData = aiWater
    ? [
        { name: "AI (2025 est.)", electricity_twh: aiWater.annual_billion_liters_mid, highlight: true },
        ...waterCities.map((c) => ({
          name: c.name,
          electricity_twh: c.annual_bl,
          highlight: false,
        })),
      ].sort((a, b) => b.electricity_twh - a.electricity_twh)
    : [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          AI Impact at National Scale
        </h2>
        <SourceBadge source="IEA / Nature Sustainability" year={2025} />
      </div>

      {/* Sub tabs */}
      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-3 py-1.5 text-sm rounded-lg transition ${
              tab === t.key
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        {tab === "energy" && (
          <div>
            <h3 className="text-sm text-gray-300 mb-3">
              Data center electricity consumption vs country totals (TWh)
            </h3>
            <EnergyBarChart data={topCountries} height={500} />
          </div>
        )}
        {tab === "carbon" && (
          <div>
            <h3 className="text-sm text-gray-300 mb-3">
              Annual CO2 emissions by sector (Mt CO2eq)
            </h3>
            <CarbonBarChart data={industries} height={350} />
          </div>
        )}
        {tab === "water" && (
          <div>
            <h3 className="text-sm text-gray-300 mb-3">
              AI water consumption vs major US cities (billion liters/year)
            </h3>
            <EnergyBarChart data={waterChartData} height={400} />
          </div>
        )}
      </div>
    </div>
  );
}
