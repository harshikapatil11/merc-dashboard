"use client";

import { ReactNode } from "react";

import { COLORS, KPI_COLORS } from "@/constants/colors";

type Props = {
  title: string;
  value: string | number;
  icon: ReactNode;
  colorType: "applications" | "connections" | "charges" | "updated";
};

export default function KPICard({ title, value, icon, colorType }: Props) {
  const accentColor = KPI_COLORS[colorType];

  return (
    <div
      className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.24)]"
      style={{
        backgroundColor: COLORS.cardBackground,
        borderColor: COLORS.border,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>
            {title}
          </p>
          <h3 className="mt-2 text-3xl font-semibold" style={{ color: COLORS.text }}>
            {value}
          </h3>
        </div>

        <div
          className="rounded-2xl p-3"
          style={{
            backgroundColor: `${accentColor}20`,
            color: accentColor,
          }}
        >
          {icon}
        </div>
      </div>

      <div className="mt-4 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
    </div>
  );
}