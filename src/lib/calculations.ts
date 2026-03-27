import type { PersonalImpact, OpportunityCost } from "./types";
import { EQUIVALENCES } from "./constants";

export function calculatePersonalImpact(
  queriesPerDay: number,
  energyPerQueryWh: number,
  carbonPerQueryG: number,
  waterPerQueryMl: number,
  searchMultiplier: number
): PersonalImpact {
  const dailyEnergyWh = queriesPerDay * energyPerQueryWh;
  const dailyCarbonG = queriesPerDay * carbonPerQueryG;
  const dailyWaterMl = queriesPerDay * waterPerQueryMl;

  const annualEnergyKwh = (dailyEnergyWh * 365) / 1000;
  const annualCarbonKg = (dailyCarbonG * 365) / 1000;
  const annualWaterLiters = (dailyWaterMl * 365) / 1000;

  const annualMilesDriven = annualCarbonKg / EQUIVALENCES.kg_co2_per_mile_driven;
  const annualShowers = (annualWaterLiters * 1000) / EQUIVALENCES.liters_per_shower_8min;
  const annualEvCharges = annualEnergyKwh / EQUIVALENCES.kwh_per_ev_charge;

  return {
    queriesPerDay,
    dailyEnergyWh,
    dailyCarbonG,
    dailyWaterMl,
    annualEnergyKwh,
    annualCarbonKg,
    annualWaterLiters,
    annualMilesDriven,
    annualShowers,
    annualEvCharges,
    vsSearchMultiplier: searchMultiplier,
  };
}

export function calculateOpportunityCost(
  aiEnergyTwh: number,
  aiWaterBillionLiters: number,
  aiCarbonMt: number
): OpportunityCost {
  const energyKwh = aiEnergyTwh * 1e9;
  const waterLiters = aiWaterBillionLiters * 1e9;
  const carbonKg = aiCarbonMt * 1e9;

  return {
    energyHomesPoweredMillions:
      energyKwh / EQUIVALENCES.kwh_per_us_home_per_year / 1e6,
    waterOlympicPools:
      waterLiters / EQUIVALENCES.liters_per_olympic_pool,
    carbonTreesBillions:
      carbonKg / EQUIVALENCES.trees_absorb_kg_co2_per_year / 1e9,
    carbonFlightsMillions:
      carbonKg / EQUIVALENCES.kg_co2_per_us_flight_roundtrip_ny_la / 1e6,
  };
}
