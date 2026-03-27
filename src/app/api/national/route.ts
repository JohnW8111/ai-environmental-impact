import { NextResponse } from "next/server";
import countryElectricity from "@/data/country-electricity.json";
import industryEmissions from "@/data/industry-emissions.json";
import waterData from "@/data/water-data.json";
import aiEnergy from "@/data/ai-energy.json";

export async function GET() {
  const countriesSorted = [...countryElectricity.data].sort(
    (a, b) => b.electricity_twh - a.electricity_twh
  );

  const industriesSorted = [...industryEmissions.data].sort(
    (a, b) => b.carbon_mt - a.carbon_mt
  );

  return NextResponse.json({
    countries: countriesSorted,
    industries: industriesSorted,
    waterComparisons: waterData.city_daily_billion_liters,
    aiWater: waterData.ai_water,
    energyTrends: aiEnergy.data,
  });
}
