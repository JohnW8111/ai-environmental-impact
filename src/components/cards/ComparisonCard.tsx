"use client";

interface ComparisonCardProps {
  icon: React.ReactNode;
  metric: string;
  aiValue: string;
  comparisonValue: string;
  comparisonLabel: string;
  ratio: string;
  color: string;
}

export function ComparisonCard({
  icon,
  metric,
  aiValue,
  comparisonValue,
  comparisonLabel,
  ratio,
  color,
}: ComparisonCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
      <div className="flex items-center gap-2 mb-3">
        <span style={{ color }}>{icon}</span>
        <span className="text-sm font-medium text-gray-300">{metric}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">AI Query</div>
          <div className="text-lg font-bold" style={{ color }}>
            {aiValue}
          </div>
        </div>
        <div className="text-gray-600 text-xl">vs</div>
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">{comparisonLabel}</div>
          <div className="text-lg font-bold text-gray-300">
            {comparisonValue}
          </div>
        </div>
      </div>
      <div
        className="mt-3 text-sm font-medium px-3 py-1.5 rounded-full text-center"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {ratio}
      </div>
    </div>
  );
}
