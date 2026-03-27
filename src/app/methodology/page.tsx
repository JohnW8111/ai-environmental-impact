export default function MethodologyPage() {
  const sources = [
    {
      category: "Energy Consumption",
      items: [
        {
          name: "International Energy Agency (IEA)",
          description:
            "Global data center electricity consumption figures and 2020-2030 projections. Base case and scenario analysis.",
          url: "https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai",
          dataUsed: "Total DC energy (TWh), AI share projections, growth rates",
          frequency: "Annual",
        },
        {
          name: "Google Cloud — Measuring Environmental Impact of AI Inference",
          description:
            "Per-query energy, carbon, and water measurements for Gemini Apps. Full-stack methodology including accelerators, host systems, and overhead.",
          url: "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference/",
          dataUsed:
            "0.24 Wh/query energy, 0.03g CO2e/query carbon, 0.26ml/query water",
          frequency: "Research paper (2025)",
        },
        {
          name: "Hugging Face AI Energy Score",
          description:
            "Standardized energy efficiency ratings for AI model inference. Benchmarked on NVIDIA H100 GPUs with standardized datasets.",
          url: "https://huggingface.github.io/AIEnergyScore/",
          dataUsed: "Wh per 1,000 queries by model, 1-5 star ratings",
          frequency: "Biannual updates",
        },
      ],
    },
    {
      category: "Carbon Emissions",
      items: [
        {
          name: "Nature Sustainability — Environmental Impact of AI Servers",
          description:
            "Peer-reviewed projections for AI server environmental impact in the USA (2024-2030). Covers carbon, water, and mitigation scenarios.",
          url: "https://www.nature.com/articles/s41893-025-01681-y",
          dataUsed: "AI carbon: 24-44 Mt CO2eq (US), water: 731-1,125M m3",
          frequency: "Research paper (2025)",
        },
        {
          name: "EPA Greenhouse Gas Reporting Program (GHGRP)",
          description:
            "Facility-level greenhouse gas emissions data for large emitting facilities including data centers.",
          url: "https://www.epa.gov/enviro/greenhouse-gas-restful-data-service",
          dataUsed: "Facility emissions by industry type",
          frequency: "Annual submissions",
        },
        {
          name: "IATA — Aviation Emissions",
          description:
            "Global aviation CO2 emissions for industry comparison context.",
          url: "https://www.iata.org/en/programs/environment/climate-change/",
          dataUsed: "~920 Mt CO2 annual aviation emissions",
          frequency: "Annual",
        },
      ],
    },
    {
      category: "Water Usage",
      items: [
        {
          name: "Digiconomist / Patterns Journal",
          description:
            "First research to isolate AI-specific water footprint from general data center operations. Peer-reviewed, open access.",
          url: "https://digiconomist.net/the-hidden-carbon-and-water-costs-of-ai/",
          dataUsed: "312.5-764.6 billion liters global AI water (2025)",
          frequency: "Research paper (2025)",
        },
        {
          name: "UN FAO AQUASTAT",
          description:
            "Country-level water withdrawal data for comparison context.",
          url: "https://www.fao.org/aquastat/en/",
          dataUsed: "National water withdrawal volumes",
          frequency: "Annual",
        },
        {
          name: "USGS — Water Use in the United States",
          description:
            "Municipal and per-capita water consumption data for US cities.",
          url: "https://www.usgs.gov/mission-areas/water-resources/science/water-use-united-states",
          dataUsed: "City daily water consumption",
          frequency: "Every 5 years",
        },
      ],
    },
    {
      category: "Comparison & Context",
      items: [
        {
          name: "World Bank — Electricity Consumption",
          description:
            "Country-level total electricity consumption for national scale comparisons.",
          url: "https://data.worldbank.org/indicator/EG.USE.ELEC.KH.PC",
          dataUsed: "Country electricity TWh",
          frequency: "Annual",
        },
        {
          name: "Cambridge Bitcoin Electricity Consumption Index",
          description:
            "Real-time Bitcoin mining energy consumption estimate.",
          url: "https://ccaf.io/cbnsi/cbeci",
          dataUsed: "~160 TWh annual Bitcoin energy",
          frequency: "Live",
        },
        {
          name: "EPA Greenhouse Gas Equivalencies Calculator",
          description:
            "Conversion factors for making emissions relatable (trees, miles driven, homes powered).",
          url: "https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator",
          dataUsed: "CO2 per mile, trees per ton CO2, kWh per home",
          frequency: "Static reference",
        },
        {
          name: "EIA — US Energy Information Administration",
          description:
            "Average US household electricity consumption for opportunity cost calculations.",
          url: "https://www.eia.gov/tools/faqs/faq.php?id=97&t=3",
          dataUsed: "10,500 kWh/year per US household",
          frequency: "Annual",
        },
      ],
    },
    {
      category: "Company Data",
      items: [
        {
          name: "Google Environmental Report 2025",
          description:
            "Energy, water, carbon, and renewable energy data for Google operations and data centers.",
          url: "https://sustainability.google/reports/google-2025-environmental-report/",
          dataUsed: "Company energy/water/carbon/PUE/renewable %",
          frequency: "Annual",
        },
        {
          name: "Microsoft Sustainability Report",
          description:
            "Scope 1, 2, and 3 emissions, water usage, and renewable energy commitments.",
          url: "https://www.microsoft.com/en-us/corporate-responsibility/sustainability/report",
          dataUsed: "Company energy/water/carbon/PUE/renewable %",
          frequency: "Annual",
        },
        {
          name: "Amazon Sustainability Report",
          description:
            "AWS and Amazon overall environmental footprint including data center operations.",
          url: "https://sustainability.aboutamazon.com/reporting",
          dataUsed: "Company energy/water/carbon/PUE/renewable %",
          frequency: "Annual",
        },
        {
          name: "Meta Sustainability Report",
          description:
            "Data center energy, water, and emissions data for Meta operations.",
          url: "https://sustainability.meta.com/",
          dataUsed: "Company energy/water/carbon/PUE/renewable %",
          frequency: "Annual",
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">
          Methodology & Data Sources
        </h1>
        <p className="text-sm text-gray-400 max-w-3xl">
          All data in this dashboard comes from publicly available sources. Below
          is a complete list of every data source used, what we extract from it,
          and how frequently it updates.
        </p>
      </div>

      {/* Important caveats */}
      <div className="bg-amber-900/20 border border-amber-800 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-amber-300 mb-2">
          Important Caveats
        </h2>
        <ul className="text-sm text-gray-300 space-y-2 list-disc list-inside">
          <li>
            <strong>AI-specific data is estimated.</strong> Data center operators
            do not publicly distinguish AI from non-AI workloads. The AI share
            figures are derived from IEA modeling and academic research, not
            direct measurement.
          </li>
          <li>
            <strong>Company reports use different methodologies.</strong> Scope
            boundaries, carbon accounting methods, and water measurement vary
            between providers. Direct comparisons should be interpreted
            cautiously.
          </li>
          <li>
            <strong>Per-query figures are from Google only.</strong> The 0.24
            Wh/query figure is specific to Google Gemini on Google
            infrastructure. Other providers and models will differ.
          </li>
          <li>
            <strong>Projections are scenarios, not predictions.</strong> IEA 2030
            projections represent modeled scenarios under stated policies, not
            forecasts.
          </li>
          <li>
            <strong>Model efficiency data is approximate.</strong> The Hugging
            Face AI Energy Score measures GPU energy only, not full-stack
            (networking, cooling, storage).
          </li>
        </ul>
      </div>

      {/* Sources by category */}
      {sources.map((category) => (
        <div key={category.category}>
          <h2 className="text-lg font-semibold text-gray-200 mb-3 border-b border-gray-800 pb-2">
            {category.category}
          </h2>
          <div className="space-y-3">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="bg-gray-800 rounded-lg border border-gray-700 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-200">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] text-gray-400 bg-gray-900 border border-gray-700 px-2 py-0.5 rounded-full">
                    {item.frequency}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-4 text-xs">
                  <span className="text-gray-400">
                    <strong className="text-gray-300">Data used:</strong>{" "}
                    {item.dataUsed}
                  </span>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs text-blue-400 hover:text-blue-300 transition"
                >
                  {item.url.replace(/^https?:\/\//, "").slice(0, 60)}
                  {item.url.length > 68 ? "..." : ""}
                  <span className="ml-1">↗</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Last updated */}
      <div className="text-xs text-gray-400 border-t border-gray-800 pt-4">
        Dashboard data last curated: June 2025. Static data files are in{" "}
        <code className="text-gray-300 bg-gray-800 px-1 rounded">
          src/data/
        </code>
        .
      </div>
    </div>
  );
}
