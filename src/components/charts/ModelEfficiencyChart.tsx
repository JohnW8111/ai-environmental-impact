"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CHART_THEME } from "@/lib/constants";

interface ModelData {
  name: string;
  provider: string;
  task: string;
  wh_per_1k: number;
  rating: number;
}

interface ModelEfficiencyChartProps {
  models: ModelData[];
  height?: number;
}

const RATING_COLORS: Record<number, string> = {
  5: "#4ade80",
  4: "#a3e635",
  3: "#facc15",
  2: "#fb923c",
  1: "#f87171",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-xs">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{ color: i < rating ? RATING_COLORS[rating] : "#374151" }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export function ModelEfficiencyChart({ models, height = 450 }: ModelEfficiencyChartProps) {
  const sorted = [...models].sort((a, b) => a.wh_per_1k - b.wh_per_1k);

  return (
    <div>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={sorted}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 140, bottom: 5 }}
        >
          <XAxis
            type="number"
            tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
            tickFormatter={(v) => `${v} Wh`}
            axisLine={{ stroke: CHART_THEME.gridStroke }}
            tickLine={{ stroke: CHART_THEME.gridStroke }}
          />
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 11, fill: CHART_THEME.axisColor }}
            axisLine={{ stroke: CHART_THEME.gridStroke }}
            tickLine={false}
            width={135}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: CHART_THEME.tooltipBg,
              border: `1px solid ${CHART_THEME.tooltipBorder}`,
              borderRadius: 8,
              color: CHART_THEME.textPrimary,
            }}
            formatter={(value) => [`${value} Wh per 1,000 queries`, "Energy"]}
            labelFormatter={(label) => {
              const model = sorted.find((m) => m.name === label);
              return model ? `${label} (${model.provider})` : label;
            }}
          />
          <Bar dataKey="wh_per_1k" radius={[0, 4, 4, 0]}>
            {sorted.map((entry, index) => (
              <Cell key={index} fill={RATING_COLORS[entry.rating] || "#6b7280"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap gap-3 justify-center">
        {[5, 4, 3, 2, 1].map((r) => (
          <div key={r} className="flex items-center gap-1.5 text-xs text-gray-300">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: RATING_COLORS[r] }}
            />
            <StarRating rating={r} />
          </div>
        ))}
      </div>
    </div>
  );
}
