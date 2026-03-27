import { NextResponse } from "next/server";
import aiEnergy from "@/data/ai-energy.json";

export async function GET() {
  return NextResponse.json({
    data: aiEnergy.data,
    projections: aiEnergy.projections,
    source: aiEnergy.source_url,
  });
}
