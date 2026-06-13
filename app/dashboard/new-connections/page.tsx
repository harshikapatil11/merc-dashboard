import { BadgeCheck, Clock3, PlugZap, Users2 } from "lucide-react";

import BarChartCard from "@/components/charts/BarChartCard";
import LineChartCard from "@/components/charts/LineChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { COLORS } from "@/constants/colors";
import { chargesByDivision, divisionPerformance, newConnectionsTrend, processingTimeByDivision } from "@/data/mock";

const statCards = [
  { label: "Applications received", value: "49", icon: <Users2 size={18} /> },
  { label: "Connections released", value: "32", icon: <PlugZap size={18} /> },
  { label: "Average time", value: "4.8 days", icon: <Clock3 size={18} /> },
  { label: "Charges collected", value: "₹3.2 Cr", icon: <BadgeCheck size={18} /> },
  { label: "Pending applications", value: "1,240", icon: <Users2 size={18} /> },
];

export default function NewConnectionsPage() {
  return (
    <div className="space-y-4">
      <section
        className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]"
        style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>
              New connections
            </p>
            <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>
              Service request intake and release performance
            </h1>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: COLORS.textSecondary }}>
              Track application volume, release throughput, processing time, and charges levied across divisions.
            </p>
          </div>
          <div className="rounded-2xl px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>
            94.8% approval rate this month
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
            <div className="flex items-center gap-2 text-sm font-medium" style={{ color: COLORS.primary }}>
              {card.icon}
              <span>{card.label}</span>
            </div>
            <p className="mt-3 text-2xl font-semibold" style={{ color: COLORS.text }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <BarChartCard title="Applications vs connections released" subtitle="Volume trend across the reporting period" data={newConnectionsTrend} unit="Public" />
        <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Processing time by division</h3>
            <span className="text-sm" style={{ color: COLORS.textSecondary }}>Days</span>
          </div>
          <div className="mt-4 space-y-3">
            {processingTimeByDivision.map((item) => (
              <div key={item.division}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span style={{ color: COLORS.text }}>{item.division}</span>
                  <span style={{ color: COLORS.textSecondary }}>{item.time.toFixed(1)} days</span>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: `${COLORS.border}` }}>
                  <div className="h-2 rounded-full" style={{ width: `${(item.time / 6) * 100}%`, backgroundColor: COLORS.primary }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <PieChartCard title="Charges collected by division" subtitle="Share of levies reported by division" data={chargesByDivision} />
        <LineChartCard title="Monthly new connections trend" subtitle="Sequential improvement in service release throughput" data={newConnectionsTrend} />
      </div>

      <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Division performance table</h3>
          <span className="text-sm" style={{ color: COLORS.textSecondary }}>Current reporting cycle</span>
        </div>
        <div className="overflow-hidden rounded-[16px] border" style={{ borderColor: COLORS.border }}>
          <table className="min-w-full text-left text-sm">
            <thead style={{ backgroundColor: `${COLORS.background}` }}>
              <tr>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Division</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Applications</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Released</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Pending</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Avg time</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Charges</th>
              </tr>
            </thead>
            <tbody>
              {divisionPerformance.map((item) => (
                <tr key={item.name} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                  <td className="px-3 py-3 font-medium" style={{ color: COLORS.text }}>{item.name}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{item.applications}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{item.released}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{Math.max(item.applications - item.released, 0)}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{item.timeTaken.toFixed(1)}d</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>₹{item.charges.toFixed(1)}L</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}