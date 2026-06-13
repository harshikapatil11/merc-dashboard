import { AlertTriangle, BatteryCharging, RadioTower } from "lucide-react";

import PieChartCard from "@/components/charts/PieChartCard";
import { interruptionBreakdown } from "@/data/mock";

export default function PowerInterruptionsPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Power Interruptions</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Interruption response is being tracked closely</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">Review the main drivers of outages and focus mitigation on the highest-impact areas.</p>
          </div>
          <div className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">22 incidents this week</div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><AlertTriangle size={20} /><span className="text-sm font-semibold">Critical outages</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">7</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><BatteryCharging size={20} /><span className="text-sm font-semibold">Restored within hour</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">81%</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><RadioTower size={20} /><span className="text-sm font-semibold">Remote diagnostics</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">68%</p>
        </div>
      </div>

      <PieChartCard title="Outage drivers" subtitle="Most common causes of interruption" data={interruptionBreakdown} />
    </div>
  );
}