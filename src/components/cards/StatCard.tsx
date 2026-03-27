"use client";

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  color: string;
  subtext?: string;
  icon?: React.ReactNode;
}

export function StatCard({ label, value, unit, color, subtext, icon }: StatCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
      <div className="flex items-center gap-2 mb-2">
        {icon && <span style={{ color }}>{icon}</span>}
        <span className="text-sm font-medium text-gray-300">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span
          className="text-3xl font-bold animate-count-up"
          style={{ color }}
        >
          {value}
        </span>
        <span className="text-sm text-gray-400">{unit}</span>
      </div>
      {subtext && (
        <p className="text-xs text-gray-400 mt-2">{subtext}</p>
      )}
    </div>
  );
}
