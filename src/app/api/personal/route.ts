import { NextResponse } from "next/server";
import perQuery from "@/data/per-query.json";
import { calculatePersonalImpact } from "@/lib/calculations";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const queries = parseInt(searchParams.get("queries") || "30", 10);

  const impact = calculatePersonalImpact(
    queries,
    perQuery.ai_query.energy_wh,
    perQuery.ai_query.carbon_gco2e,
    perQuery.ai_query.water_ml,
    perQuery.comparisons.ai_vs_search_energy_ratio
  );

  return NextResponse.json({
    perQuery: perQuery.ai_query,
    googleSearch: perQuery.google_search,
    impact,
    source: perQuery.source_url,
  });
}
