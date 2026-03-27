import { NextResponse } from "next/server";
import aiEnergy from "@/data/ai-energy.json";
import industryEmissions from "@/data/industry-emissions.json";
import waterData from "@/data/water-data.json";
import type { OverviewStats } from "@/lib/types";

export async function GET() {
  const latest = aiEnergy.data[aiEnergy.data.length - 1];
  const latestActual = aiEnergy.data.filter((d) => !d.projected).pop()!;
  const aiEmission = industryEmissions.data.find((d) => d.highlight);

  const stats: OverviewStats = {
    totalDcEnergyTwh: latestActual.total_dc_twh,
    aiEnergyTwh: latestActual.ai_share_twh,
    aiCarbonMt: aiEmission?.carbon_mt ?? 56,
    aiCarbonLow: aiEmission?.range_low ?? 33,
    aiCarbonHigh: aiEmission?.range_high ?? 80,
    aiWaterBillionLiters: waterData.ai_water.annual_billion_liters_mid,
    aiWaterLow: waterData.ai_water.annual_billion_liters_low,
    aiWaterHigh: waterData.ai_water.annual_billion_liters_high,
    dataYear: latestActual.year,
  };

  return NextResponse.json(stats);
}
