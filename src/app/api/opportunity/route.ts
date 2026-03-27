import { NextResponse } from "next/server";
import waterData from "@/data/water-data.json";
import industryEmissions from "@/data/industry-emissions.json";
import aiEnergy from "@/data/ai-energy.json";
import { calculateOpportunityCost } from "@/lib/calculations";

export async function GET() {
  const latestActual = aiEnergy.data.filter((d) => !d.projected).pop()!;
  const aiEmission = industryEmissions.data.find((d) => d.highlight);

  const cost = calculateOpportunityCost(
    latestActual.ai_share_twh,
    waterData.ai_water.annual_billion_liters_mid,
    aiEmission?.carbon_mt ?? 56
  );

  return NextResponse.json({
    ...cost,
    inputs: {
      energyTwh: latestActual.ai_share_twh,
      waterBillionLiters: waterData.ai_water.annual_billion_liters_mid,
      carbonMt: aiEmission?.carbon_mt ?? 56,
    },
  });
}
