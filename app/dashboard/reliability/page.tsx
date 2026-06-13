import { ShieldCheck, Sparkles, Zap } from "lucide-react";

import LineChartCard from "@/components/charts/LineChartCard";
import { COLORS } from "@/constants/colors";
import { divisionReliability, supplyHoursTrend } from "@/data/mock";

const statCards = [
  { label: "Average supply hours", value: "169 hrs", icon: <Zap size={18} /> },
  { label: "Reliability score", value: "96.8%", icon: <ShieldCheck size={18} /> },
  { label: "Interruptions", value: "4", icon: <Sparkles size={18} /> },
  { label: "Interruption hours", value: "10 hrs", icon: <ShieldCheck size={18} /> },
];

export default function ReliabilityPage() {
  const score = 96.8;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="space-y-4">
      <section className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>Reliability & quality</p>
            <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>Steady supply and improving service quality</h1>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: COLORS.textSecondary }}>Monitor supply hours, service continuity, and division reliability in one compact view.</p>
          </div>
          <div className="rounded-2xl px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>95.7% reliability index</div>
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

      <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
        <LineChartCard title="Supply hours trend" subtitle="Steady improvement in weekly service continuity" data={supplyHoursTrend} />
        <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Reliability score</h3>
            <span className="text-sm" style={{ color: COLORS.textSecondary }}>Current quarter</span>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <svg width="180" height="180" viewBox="0 0 120 120" className="-rotate-90">
              <circle cx="60" cy="60" r={radius} stroke={COLORS.border} strokeWidth="10" fill="none" />
              <circle cx="60" cy="60" r={radius} stroke={COLORS.primary} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-3xl font-semibold" style={{ color: COLORS.text }}>{score.toFixed(1)}%</p>
            <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>Above the 95% public service target</p>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Division reliability</h3>
          <span className="text-sm" style={{ color: COLORS.textSecondary }}>Performance by region</span>
        </div>
        <div className="space-y-3">
          {divisionReliability.map((item) => (
            <div key={item.division}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span style={{ color: COLORS.text }}>{item.division}</span>
                <span style={{ color: COLORS.textSecondary }}>{item.score.toFixed(1)}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ backgroundColor: `${COLORS.border}` }}>
                <div className="h-2 rounded-full" style={{ width: `${(item.score / 100) * 100}%`, backgroundColor: COLORS.primary }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}