"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { COLORS } from "@/constants/colors";

interface SegmentPoint {
  name: string;
  value: number;
  color: string;
}

interface PieChartCardProps {
  title: string;
  subtitle: string;
  data: SegmentPoint[];
}

export default function PieChartCard({ title, subtitle, data }: PieChartCardProps) {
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

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="h-64 w-full lg:w-2/3">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={72} outerRadius={100} paddingAngle={2}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full space-y-3 lg:w-1/3">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-2xl px-3 py-2"
              style={{ backgroundColor: `${COLORS.background}` }}
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm" style={{ color: COLORS.textSecondary }}>
                  {item.name}
                </span>
              </div>
              <span className="text-sm font-semibold" style={{ color: COLORS.text }}>
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
