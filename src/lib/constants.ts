import type { ImpactMetric, CompanyId } from "./types";

export const METRIC_COLORS: Record<ImpactMetric, string> = {
  energy: "#facc15",
  carbon: "#f87171",
  water: "#38bdf8",
};

export const COMPANY_COLORS: Record<CompanyId, string> = {
  google: "#4285F4",
  microsoft: "#00A4EF",
  amazon: "#FF9900",
  meta: "#1877F2",
};

export const EQUIVALENCES = {
  kwh_per_us_home_per_year: 10500,
  liters_per_us_person_per_day: 300,
  liters_per_olympic_pool: 2500000,
  trees_absorb_kg_co2_per_year: 21,
  kg_co2_per_mile_driven: 0.4,
  kg_co2_per_us_flight_roundtrip_ny_la: 900,
  kwh_per_ev_charge: 60,
  liters_per_shower_8min: 242,
} as const;

export const CHART_THEME = {
  background: "#030712",       // gray-950
  cardBg: "#1f2937",           // gray-800
  gridStroke: "#374151",       // gray-700
  axisColor: "#d1d5db",        // gray-300
  tooltipBg: "#111827",        // gray-900
  tooltipBorder: "#374151",    // gray-700
  textPrimary: "#f3f4f6",      // gray-100
  textSecondary: "#d1d5db",    // gray-300
  textTertiary: "#9ca3af",     // gray-400 (minimum for dark bg)
} as const;

export const VIEW_LABELS: Record<string, string> = {
  personal: "Personal Scale",
  national: "National Scale",
  opportunity: "Opportunity Cost",
};
