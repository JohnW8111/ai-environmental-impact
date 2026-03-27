"use client";

import type { PersonalImpact } from "@/lib/types";
import { METRIC_COLORS } from "@/lib/constants";

interface PersonalAnalogyProps {
  impact: PersonalImpact;
  queriesPerDay: number;
  onQueriesChange: (n: number) => void;
}

export function PersonalAnalogy({
  impact,
  queriesPerDay,
  onQueriesChange,
}: PersonalAnalogyProps) {
  return (
    <div className="space-y-6">
      {/* Query slider */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <label className="text-sm font-medium text-gray-300 block mb-3">
          How many AI queries do you make per day?
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={1}
            max={200}
            value={queriesPerDay}
            onChange={(e) => onQueriesChange(parseInt(e.target.value))}
            className="flex-1 accent-amber-400"
          />
          <span className="text-2xl font-bold text-amber-400 w-16 text-right">
            {queriesPerDay}
          </span>
        </div>
      </div>

      {/* Per query comparison */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h3 className="text-sm font-medium text-gray-300 mb-4">
          Each AI query uses {impact.vsSearchMultiplier}x more energy than a
          Google Search
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl mb-1">
              <svg className="w-8 h-8 mx-auto" fill={METRIC_COLORS.energy} viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-lg font-bold" style={{ color: METRIC_COLORS.energy }}>
              0.24 Wh
            </div>
            <div className="text-xs text-gray-400">Energy per query</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">
              <svg className="w-8 h-8 mx-auto" fill={METRIC_COLORS.carbon} viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div className="text-lg font-bold" style={{ color: METRIC_COLORS.carbon }}>
              0.03g
            </div>
            <div className="text-xs text-gray-400">CO2 per query</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">
              <svg className="w-8 h-8 mx-auto" fill={METRIC_COLORS.water} viewBox="0 0 24 24">
                <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z" />
              </svg>
            </div>
            <div className="text-lg font-bold" style={{ color: METRIC_COLORS.water }}>
              0.26 ml
            </div>
            <div className="text-xs text-gray-400">Water per query (5 drops)</div>
          </div>
        </div>
      </div>

      {/* Annual impact */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h3 className="text-sm font-medium text-gray-300 mb-4">
          Your annual AI footprint ({queriesPerDay} queries/day)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AnalogyItem
            value={impact.annualEnergyKwh.toFixed(1)}
            unit="kWh/year"
            analogy={`${impact.annualEvCharges.toFixed(1)} EV charges`}
            color={METRIC_COLORS.energy}
          />
          <AnalogyItem
            value={impact.annualCarbonKg.toFixed(2)}
            unit="kg CO2/year"
            analogy={`${impact.annualMilesDriven.toFixed(1)} miles driven`}
            color={METRIC_COLORS.carbon}
          />
          <AnalogyItem
            value={impact.annualWaterLiters.toFixed(1)}
            unit="liters/year"
            analogy={`${impact.annualShowers.toFixed(1)} showers`}
            color={METRIC_COLORS.water}
          />
        </div>
      </div>

      {/* Global scale */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h3 className="text-sm font-medium text-gray-300 mb-2">
          But at global scale...
        </h3>
        <p className="text-gray-400 text-sm">
          With an estimated <span className="text-white font-medium">1 billion+</span> AI
          queries per day worldwide, these tiny per-query costs add up to
          massive environmental impact. Scroll down to see the national-scale
          comparisons.
        </p>
      </div>
    </div>
  );
}

function AnalogyItem({
  value,
  unit,
  analogy,
  color,
}: {
  value: string;
  unit: string;
  analogy: string;
  color: string;
}) {
  return (
    <div className="text-center p-3 bg-gray-900 rounded-lg">
      <div className="text-2xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="text-xs text-gray-400 mt-1">{unit}</div>
      <div className="text-xs text-gray-300 mt-2 font-medium">
        = {analogy}
      </div>
    </div>
  );
}
