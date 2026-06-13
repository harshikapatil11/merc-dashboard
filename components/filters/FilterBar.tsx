"use client";

import { COLORS } from "@/constants/colors";

const filters = [
  { label: "Circle", value: "All Circles" },
  { label: "Division", value: "All Divisions" },
  { label: "Reporting Period", value: "Jun 2026" },
];

export default function FilterBar() {
  return (
    <div
      className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]"
      style={{
        backgroundColor: COLORS.white,
        borderColor: COLORS.border,
      }}
    >
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((item) => (
          <div
            key={item.label}
            className="rounded-full border px-3 py-2 text-sm"
            style={{
              borderColor: COLORS.border,
              color: COLORS.textSecondary,
            }}
          >
            <span className="mr-2 font-medium" style={{ color: COLORS.text }}>
              {item.label}:
            </span>
            {item.value}
          </div>
        ))}

        <div
          className="ml-auto rounded-full px-3 py-2 text-sm font-medium"
          style={{
            backgroundColor: `${COLORS.primary}12`,
            color: COLORS.primary,
          }}
        >
          Public view • Live snapshot
        </div>
      </div>
    </div>
  );
}