import { AlertTriangle, Clock3, IndianRupee, PlugZap, Users } from "lucide-react";

import FilterBar from "@/components/filters/FilterBar";
import KPICard from "@/components/cards/KPICard";
import BarChartCard from "@/components/charts/BarChartCard";
import LineChartCard from "@/components/charts/LineChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import DivisionMapCard from "@/components/map/DivisionMapCard";

import { COLORS } from "@/constants/colors";
import {
  dashboardKPIs,
  divisionPerformance,
  interruptionBreakdown,
  lastUpdated,
  reliabilityTrend,
} from "@/data/mock";

const iconMap = {
  Users: <Users size={22} />,
  PlugZap: <PlugZap size={22} />,
  Clock3: <Clock3 size={22} />,
  IndianRupee: <IndianRupee size={22} />,
  AlertTriangle: <AlertTriangle size={22} />,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section
        className="rounded-[28px] border p-6 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]"
        style={{ backgroundColor: COLORS.white, borderColor: COLORS.border }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em]" style={{ color: COLORS.primary }}>
              MERC public information dashboard
            </p>
            <h1 className="mt-3 text-3xl font-semibold" style={{ color: COLORS.text }}>
              Distribution licensee performance overview
            </h1>
            <p className="mt-3 text-sm leading-7" style={{ color: COLORS.textSecondary }}>
              A public-facing view of applications, connections, reliability, and interruption patterns across Maharashtra divisions.
            </p>
          </div>

          <div className="rounded-[20px] border px-4 py-3" style={{ backgroundColor: `${COLORS.primary}12`, borderColor: `${COLORS.primary}20` }}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>
              Last updated
            </p>
            <p className="mt-1 text-lg font-semibold" style={{ color: COLORS.text }}>
              {lastUpdated.date}
            </p>
            <p className="text-sm" style={{ color: COLORS.textSecondary }}>
              {lastUpdated.time}
            </p>
          </div>
        </div>
      </section>

      {/* <FilterBar /> */}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardKPIs.map((item) => (
          <KPICard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={iconMap[item.iconName]}
            colorType={item.colorType}
          />
        ))}
      </div>

      {/* TOP GRID BLOCK: BarChart paired with the newly slotted DivisionMapCard */}
      <div className="grid gap-6 2xl:grid-cols-[1.25fr_0.75fr]">
        <BarChartCard
          title="Division-wise New Connections"
          subtitle="Applications received and connections released by division"
          data={divisionPerformance}
          unit="Publicly reported"
        />
        <DivisionMapCard />
      </div>

      {/* BOTTOM GRID BLOCK: LineChart paired with the newly slotted PieChartCard */}
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <LineChartCard
          title="Weekly Performance Trend"
          subtitle="Applications and released connections over the recent reporting period"
          data={reliabilityTrend}
        />
        <PieChartCard
          title="Power Interruptions Analysis"
          subtitle="Share of interruptions by primary cause"
          data={interruptionBreakdown}
        />
      </div>
    </div>
  );
}