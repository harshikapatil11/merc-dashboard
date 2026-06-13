import { COLORS, MAP_COLORS } from "@/constants/colors";

const regions = [
  { name: "Central", x: 32, y: 30, width: 70, height: 62, color: MAP_COLORS.excellent },
  { name: "North", x: 117, y: 26, width: 70, height: 54, color: MAP_COLORS.good },
  { name: "South", x: 30, y: 105, width: 72, height: 56, color: MAP_COLORS.average },
  { name: "West", x: 118, y: 95, width: 70, height: 58, color: MAP_COLORS.good },
  { name: "East", x: 206, y: 72, width: 70, height: 58, color: MAP_COLORS.poor },
];

export default function DivisionMapCard() {
  return (
    <div
      className="rounded-[28px] border p-6 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.16)]"
      style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold" style={{ color: COLORS.text }}>
            Division Summary Map
          </h3>
          <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
            Regional distribution performance snapshot
          </p>
        </div>
        <div
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}
        >
          Public view
        </div>
      </div>

      <div className="mt-5 rounded-[24px] border p-4" style={{ borderColor: COLORS.border, backgroundColor: COLORS.background }}>
        <svg viewBox="0 0 320 220" className="h-64 w-full">
          <rect x="8" y="8" width="304" height="204" rx="20" fill={COLORS.white} />
          <path d="M80 40 C140 20 180 20 240 42" stroke={COLORS.border} strokeWidth="2" fill="none" />
          <path d="M70 100 C134 98 170 120 238 128" stroke={COLORS.border} strokeWidth="2" fill="none" />
          {regions.map((region) => (
            <rect
              key={region.name}
              x={region.x}
              y={region.y}
              width={region.width}
              height={region.height}
              rx="12"
              fill={region.color}
              opacity="0.86"
            />
          ))}
          {regions.map((region) => (
            <text key={`${region.name}-label`} x={region.x + 10} y={region.y + 28} fill={COLORS.white} fontSize="11" fontWeight="600">
              {region.name}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        {[
          { label: "Excellent", color: MAP_COLORS.excellent },
          { label: "Good", color: MAP_COLORS.good },
          { label: "Average", color: MAP_COLORS.average },
          { label: "Poor", color: MAP_COLORS.poor },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span style={{ color: COLORS.textSecondary }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}