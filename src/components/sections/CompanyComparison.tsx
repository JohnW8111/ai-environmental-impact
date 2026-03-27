"use client";

import { useState, useEffect } from "react";
import { CompanyBarGroup } from "@/components/charts/CompanyBarGroup";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ErrorBanner } from "@/components/shared/ErrorBanner";
import { SourceBadge } from "@/components/cards/SourceBadge";
import { COMPANY_COLORS } from "@/lib/constants";
import type { CompanyData } from "@/lib/types";

type CompanyMetric = "energy" | "carbon" | "water";

export function CompanyComparison() {
  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [metric, setMetric] = useState<CompanyMetric>("energy");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/companies")
      .then((r) => r.json())
      .then((data) => {
        setCompanies(data.companies);
        setError(null);
      })
      .catch(() => setError("Failed to load company data"))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <ErrorBanner message={error} />;
  if (loading) return <LoadingSkeleton rows={4} />;

  const metrics: { key: CompanyMetric; label: string }[] = [
    { key: "energy", label: "Energy" },
    { key: "carbon", label: "Carbon" },
    { key: "water", label: "Water" },
  ];

  return (
    <div id="companies" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-100">
          Big Tech Comparison
        </h2>
        <SourceBadge source="Sustainability Reports" year={2024} />
      </div>

      <div className="flex gap-2">
        {metrics.map((m) => (
          <button
            key={m.key}
            onClick={() => setMetric(m.key)}
            className={`px-3 py-1.5 text-sm rounded-lg transition ${
              metric === m.key
                ? "bg-gray-700 text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        <CompanyBarGroup companies={companies} metric={metric} />
      </div>

      {/* Company details */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {companies.map((c) => (
          <div
            key={c.id}
            className="bg-gray-800 rounded-lg border border-gray-700 p-3"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: COMPANY_COLORS[c.id as keyof typeof COMPANY_COLORS] }}
              />
              <span className="text-sm font-medium text-gray-200">{c.name}</span>
            </div>
            <div className="text-xs text-gray-400 space-y-1">
              <div>PUE: {c.pue}</div>
              <div>Renewable: {c.renewable_pct}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
