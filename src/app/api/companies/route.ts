import { NextResponse } from "next/server";
import companyReports from "@/data/company-reports.json";

export async function GET() {
  return NextResponse.json({
    companies: companyReports.companies,
    sources: companyReports.source_urls,
  });
}
