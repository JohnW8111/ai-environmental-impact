"use client";

interface DataCenterLocation {
  name: string;
  provider: string;
  lat: number;
  lng: number;
  capacity: string;
  region: string;
  carbonIntensity?: number;
}

interface GridCarbonMapProps {
  locations: DataCenterLocation[];
}

// Simple Mercator projection for SVG
function project(lat: number, lng: number, width: number, height: number) {
  const x = ((lng + 180) / 360) * width;
  const latRad = (lat * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const y = height / 2 - (mercN / Math.PI) * (height / 2);
  return { x, y };
}

function getCapacityRadius(capacity: string) {
  switch (capacity) {
    case "largest": return 8;
    case "large": return 6;
    case "medium": return 4;
    default: return 3;
  }
}

// Simplified world map outline (just continents as rough paths)
const CONTINENT_PATHS = [
  // North America (simplified)
  "M 50,80 L 80,60 L 140,55 L 155,70 L 155,95 L 140,115 L 120,125 L 100,130 L 80,120 L 60,110 L 50,95 Z",
  // South America (simplified)
  "M 115,135 L 130,130 L 145,145 L 148,170 L 140,200 L 125,215 L 115,200 L 110,175 L 108,155 Z",
  // Europe (simplified)
  "M 235,55 L 265,48 L 280,52 L 285,65 L 275,75 L 260,80 L 245,78 L 235,70 Z",
  // Africa (simplified)
  "M 240,85 L 260,82 L 280,90 L 285,110 L 280,140 L 270,160 L 255,165 L 240,155 L 235,130 L 232,110 L 235,95 Z",
  // Asia (simplified)
  "M 280,40 L 340,30 L 380,40 L 390,60 L 385,80 L 370,90 L 350,85 L 330,75 L 310,80 L 295,75 L 285,60 Z",
  // Australia (simplified)
  "M 360,155 L 385,150 L 400,160 L 395,175 L 380,180 L 365,175 L 358,165 Z",
];

export function GridCarbonMap({ locations }: GridCarbonMapProps) {
  const width = 420;
  const height = 240;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        style={{ maxHeight: 400 }}
      >
        {/* Background */}
        <rect width={width} height={height} fill="#0f172a" rx={8} />

        {/* Grid lines */}
        {[0, 60, 120, 180, 240, 300, 360, 420].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={height}
            stroke="#1e293b"
            strokeWidth={0.5}
          />
        ))}
        {[0, 48, 96, 144, 192, 240].map((y) => (
          <line
            key={`h-${y}`}
            x1={0}
            y1={y}
            x2={width}
            y2={y}
            stroke="#1e293b"
            strokeWidth={0.5}
          />
        ))}

        {/* Continent shapes */}
        {CONTINENT_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="#1e293b"
            stroke="#334155"
            strokeWidth={0.5}
          />
        ))}

        {/* Data center dots */}
        {locations.map((loc, i) => {
          const { x, y } = project(loc.lat, loc.lng, width, height);
          const r = getCapacityRadius(loc.capacity);
          return (
            <g key={i}>
              {/* Glow effect */}
              <circle
                cx={x}
                cy={y}
                r={r + 3}
                fill="#facc15"
                opacity={0.15}
              />
              <circle
                cx={x}
                cy={y}
                r={r}
                fill="#facc15"
                opacity={0.8}
                stroke="#fbbf24"
                strokeWidth={0.5}
              >
                <title>{`${loc.name} (${loc.provider})`}</title>
              </circle>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 justify-center text-xs text-gray-300">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-amber-400 opacity-80" />
          <span>Largest hub</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-400 opacity-80" />
          <span>Large</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400 opacity-80" />
          <span>Medium</span>
        </div>
      </div>

      {/* Callout */}
      <div className="mt-3 text-center text-xs text-gray-400">
        Northern Virginia (Ashburn) is the world&apos;s largest data center cluster —
        over 300 data centers within a 30-mile radius
      </div>
    </div>
  );
}
