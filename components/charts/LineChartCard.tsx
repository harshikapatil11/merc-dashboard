"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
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
}

interface LineChartCardProps {
  title: string;
  subtitle: string;
  data: ChartPoint[];
}

export default function LineChartCard({ title, subtitle, data }: LineChartCardProps) {
  return (
    <div
      className="rounded-[28px] border p-6 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.16)]"
      style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold" style={{ color: COLORS.text }}>
          {title}
        </h3>
        <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
          {subtitle}
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.border} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: COLORS.textSecondary, fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: COLORS.textSecondary, fontSize: 12 }} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="applications"
              stroke={CHART_COLORS.trendApplications}
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="released"
              stroke={CHART_COLORS.trendReleased}
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
