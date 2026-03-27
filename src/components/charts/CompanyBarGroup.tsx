"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CHART_THEME, METRIC_COLORS } from "@/lib/constants";
import type { CompanyData } from "@/lib/types";

interface CompanyBarGroupProps {
  companies: CompanyData[];
  metric: "energy" | "carbon" | "water";
  height?: number;
}

const metricConfig = {
  energy: {
    key: "data_center_energy_twh" as const,
    label: "Data Center Energy (TWh)",
    color: METRIC_COLORS.energy,
  },
  carbon: {
    key: "carbon_mt_co2e" as const,
    label: "Carbon Emissions (Mt CO2e)",
    color: METRIC_COLORS.carbon,
  },
  water: {
    key: "water_billion_liters" as const,
    label: "Water Usage (Billion Liters)",
    color: METRIC_COLORS.water,
  },
};

export function CompanyBarGroup({ companies, metric, height = 300 }: CompanyBarGroupProps) {
  const config = metricConfig[metric];
  const data = companies.map((c) => ({
    name: c.name,
    value: c[config.key],
    renewable: c.renewable_pct,
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: CHART_THEME.axisColor }}
          axisLine={{ stroke: CHART_THEME.gridStroke }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: CHART_THEME.tooltipBg,
            border: `1px solid ${CHART_THEME.tooltipBorder}`,
            borderRadius: 8,
            color: CHART_THEME.textPrimary,
          }}
          formatter={(value) => [Number(value).toFixed(1), config.label]}
        />
        <Bar dataKey="value" fill={config.color} radius={[4, 4, 0, 0]} name={config.label} />
      </BarChart>
    </ResponsiveContainer>
  );
}
