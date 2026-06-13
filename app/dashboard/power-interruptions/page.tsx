import { AlertTriangle, BatteryCharging, RadioTower } from "lucide-react";

import BarChartCard from "@/components/charts/BarChartCard";
import LineChartCard from "@/components/charts/LineChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { COLORS } from "@/constants/colors";
import { causeComparison, interruptionBreakdown, interruptionHoursByDivision, weeklyInterruptionTrend } from "@/data/mock";

const statCards = [
  { label: "Total interruptions", value: "22", icon: <AlertTriangle size={18} /> },
  { label: "Interruption hours", value: "84 hrs", icon: <BatteryCharging size={18} /> },
  { label: "Average duration", value: "3.8 hrs", icon: <RadioTower size={18} /> },
  { label: "Most common cause", value: "Transformer", icon: <AlertTriangle size={18} /> },
];

export default function PowerInterruptionsPage() {
  return (
    <div className="space-y-4">
      <section className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>Power interruptions</p>
            <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>Outage causes and response burden</h1>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: COLORS.textSecondary }}>Review the main drivers of outages, outage hours, and weekly interruption patterns by division.</p>
          </div>
          <div className="rounded-2xl px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.warning}12`, color: COLORS.warning }}>22 incidents this week</div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
            <div className="flex items-center gap-2 text-sm font-medium" style={{ color: COLORS.primary }}>
              {card.icon}
              <span>{card.label}</span>
            </div>
            <p className="mt-3 text-2xl font-semibold" style={{ color: COLORS.text }}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <PieChartCard title="Interruption reasons" subtitle="Primary drivers of service loss" data={interruptionBreakdown} />
        <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Interruption hours by division</h3>
            <span className="text-sm" style={{ color: COLORS.textSecondary }}>Hours</span>
          </div>
          <div className="space-y-3">
            {interruptionHoursByDivision.map((item) => (
              <div key={item.division}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span style={{ color: COLORS.text }}>{item.division}</span>
                  <span style={{ color: COLORS.textSecondary }}>{item.hours} hrs</span>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: `${COLORS.border}` }}>
                  <div className="h-2 rounded-full" style={{ width: `${(item.hours / 28) * 100}%`, backgroundColor: COLORS.danger }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
       
        <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Cause comparison</h3>
            <span className="text-sm" style={{ color: COLORS.textSecondary }}>By division</span>
          </div>
          <div className="space-y-3">
            {causeComparison.map((item) => (
              <div key={item.division}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span style={{ color: COLORS.text }}>{item.division}</span>
                  <span style={{ color: COLORS.textSecondary }}>Maintenance / Weather / Equipment</span>
                </div>
                <div className="flex h-3 overflow-hidden rounded-full" style={{ backgroundColor: `${COLORS.border}` }}>
                  <div className="h-3" style={{ width: `${(item.maintenance / 10) * 100}%`, backgroundColor: COLORS.primary }} />
                  <div className="h-3" style={{ width: `${(item.weather / 10) * 100}%`, backgroundColor: COLORS.warning }} />
                  <div className="h-3" style={{ width: `${(item.equipment / 10) * 100}%`, backgroundColor: COLORS.danger }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}