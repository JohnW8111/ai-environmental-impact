"use client";

import {
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
} from "recharts";
import { CHART_THEME, METRIC_COLORS } from "@/lib/constants";
import type { EnergyTrendPoint } from "@/lib/types";

interface EnergyTrendChartProps {
  data: EnergyTrendPoint[];
  height?: number;
}

export function EnergyTrendChart({ data, height = 350 }: EnergyTrendChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center text-gray-400" style={{ height }}>
        No trend data available
      </div>
    );
  }

  const chartData = data.map((d) => ({
    year: d.year,
    total: d.total_dc_twh,
    ai: d.ai_share_twh,
    nonAi: d.total_dc_twh - d.ai_share_twh,
    projected: d.projected,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          tickFormatter={(v) => String(v)}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          tickFormatter={(v) => `${v}`}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
          label={{
            value: "TWh",
            angle: -90,
            position: "insideLeft",
            style: { fontSize: 11, fill: CHART_THEME.axisColor },
          }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: CHART_THEME.tooltipBg,
            border: `1px solid ${CHART_THEME.tooltipBorder}`,
            borderRadius: 8,
            color: CHART_THEME.textPrimary,
          }}
          formatter={(value, name) => {
            const labels: Record<string, string> = {
              total: "Total Data Centers",
              ai: "AI Share",
            };
            return [`${value} TWh`, labels[String(name)] || String(name)];
          }}
          labelFormatter={(label) => `${label}${chartData.find(d => d.year === label)?.projected ? ' (projected)' : ''}`}
        />
        <Area
          type="monotone"
          dataKey="total"
          stroke="#6b7280"
          fill="#374151"
          fillOpacity={0.3}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="ai"
          stroke={METRIC_COLORS.energy}
          fill={METRIC_COLORS.energy}
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
