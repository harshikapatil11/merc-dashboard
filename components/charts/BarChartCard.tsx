"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CHART_COLORS, COLORS } from "@/constants/colors";

interface ChartPoint {
  name: string;
  applications: number;
  released: number;
  timeTaken?: number;
  charges?: number;
}

interface BarChartCardProps {
  title: string;
  subtitle: string;
  data: ChartPoint[];
  unit?: string;
}

export default function BarChartCard({ title, subtitle, data, unit = "Public" }: BarChartCardProps) {
  return (
    <div
      className="rounded-[28px] border p-6 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.16)]"
      style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
    >
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold" style={{ color: COLORS.text }}>
            {title}
          </h3>
          <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
            {subtitle}
          </p>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}
        >
          {unit}
        </span>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.border} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: COLORS.textSecondary, fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: COLORS.textSecondary, fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="applications" fill={CHART_COLORS.barApplications} radius={[8, 8, 0, 0]} />
            <Bar dataKey="released" fill={CHART_COLORS.barReleased} radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
