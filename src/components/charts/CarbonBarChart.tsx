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
import { CHART_THEME, METRIC_COLORS } from "@/lib/constants";

interface CarbonBarChartProps {
  data: Array<{
    name: string;
    carbon_mt: number;
    highlight?: boolean;
  }>;
  height?: number;
}

export function CarbonBarChart({ data, height = 400 }: CarbonBarChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center text-gray-400" style={{ height }}>
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 120, bottom: 5 }}>
        <XAxis
          type="number"
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          tickFormatter={(v) => `${v} Mt`}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
          tickLine={{ stroke: CHART_THEME.gridStroke }}
        />
        <YAxis
          dataKey="name"
          type="category"
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
          tickLine={false}
          width={115}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: CHART_THEME.tooltipBg,
            border: `1px solid ${CHART_THEME.tooltipBorder}`,
            borderRadius: 8,
            color: CHART_THEME.textPrimary,
          }}
          formatter={(value) => [`${value} Mt CO2eq`, "Emissions"]}
        />
        <Bar dataKey="carbon_mt" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={entry.highlight ? METRIC_COLORS.carbon : "#4b5563"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
