"use client";

import type { OpportunityCost } from "@/lib/types";
import { METRIC_COLORS } from "@/lib/constants";

interface OpportunityCostChartProps {
  cost: OpportunityCost;
  inputs: {
    energyTwh: number;
    waterBillionLiters: number;
    carbonMt: number;
  };
}

export function OpportunityCostChart({ cost, inputs }: OpportunityCostChartProps) {
  const items = [
    {
      icon: (
        <svg className="w-10 h-10" fill={METRIC_COLORS.energy} viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      value: cost.energyHomesPoweredMillions.toFixed(1),
      label: "million US homes",
      sublabel: `powered for a year (${inputs.energyTwh} TWh)`,
      color: METRIC_COLORS.energy,
    },
    {
      icon: (
        <svg className="w-10 h-10" fill={METRIC_COLORS.water} viewBox="0 0 24 24">
          <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z" />
        </svg>
      ),
      value: (cost.waterOlympicPools / 1000).toFixed(0) + "K",
      label: "Olympic swimming pools",
      sublabel: `filled (${inputs.waterBillionLiters} billion liters)`,
      color: METRIC_COLORS.water,
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="#4ade80" viewBox="0 0 24 24">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
        </svg>
      ),
      value: cost.carbonTreesBillions.toFixed(1),
      label: "billion trees",
      sublabel: `needed to offset annually (${inputs.carbonMt} Mt CO2)`,
      color: "#4ade80",
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="#c084fc" viewBox="0 0 24 24">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
      ),
      value: cost.carbonFlightsMillions.toFixed(1),
      label: "million round-trip flights",
      sublabel: "NY to LA equivalent",
      color: "#c084fc",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item, i) => (
        <div
          key={i}
          className="bg-gray-800 rounded-xl border border-gray-700 p-6 flex items-start gap-4"
        >
          <div className="shrink-0">{item.icon}</div>
          <div>
            <div className="text-3xl font-bold" style={{ color: item.color }}>
              {item.value}
            </div>
            <div className="text-sm font-medium text-gray-200 mt-1">
              {item.label}
            </div>
            <div className="text-xs text-gray-400 mt-1">{item.sublabel}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
