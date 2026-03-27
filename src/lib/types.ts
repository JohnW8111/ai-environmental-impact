export type ViewScale = "personal" | "national" | "opportunity";
export type ImpactMetric = "energy" | "carbon" | "water";
export type CompanyId = "google" | "microsoft" | "amazon" | "meta";

export interface PerQueryImpact {
  energy_wh: number;
  carbon_gco2e: number;
  water_ml: number;
  label: string;
}

export interface CompanyData {
  id: CompanyId;
  name: string;
  year: number;
  total_energy_twh: number;
  data_center_energy_twh: number;
  carbon_mt_co2e: number;
  water_billion_liters: number;
  renewable_pct: number;
  pue: number;
  notes: string;
}

export interface CountryElectricity {
  name: string;
  iso: string;
  electricity_twh: number;
  highlight?: boolean;
}

export interface IndustryEmission {
  name: string;
  carbon_mt: number;
  range_low?: number;
  range_high?: number;
  source: string;
  highlight?: boolean;
}

export interface CityWater {
  name: string;
  daily_bl: number;
  annual_bl: number;
}

export interface EnergyTrendPoint {
  year: number;
  total_dc_twh: number;
  ai_share_twh: number;
  projected: boolean;
}

export interface OverviewStats {
  totalDcEnergyTwh: number;
  aiEnergyTwh: number;
  aiCarbonMt: number;
  aiCarbonLow: number;
  aiCarbonHigh: number;
  aiWaterBillionLiters: number;
  aiWaterLow: number;
  aiWaterHigh: number;
  dataYear: number;
}

export interface PersonalImpact {
  queriesPerDay: number;
  dailyEnergyWh: number;
  dailyCarbonG: number;
  dailyWaterMl: number;
  annualEnergyKwh: number;
  annualCarbonKg: number;
  annualWaterLiters: number;
  annualMilesDriven: number;
  annualShowers: number;
  annualEvCharges: number;
  vsSearchMultiplier: number;
}

export interface OpportunityCost {
  energyHomesPoweredMillions: number;
  waterOlympicPools: number;
  carbonTreesBillions: number;
  carbonFlightsMillions: number;
}
