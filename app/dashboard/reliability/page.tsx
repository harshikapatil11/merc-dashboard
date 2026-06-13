import { ShieldCheck, Sparkles, Zap } from "lucide-react";

import LineChartCard from "@/components/charts/LineChartCard";
import { reliabilityTrend } from "@/data/mock";

export default function ReliabilityPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Reliability & Quality</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">High service quality is being sustained</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">Monitoring voltage stability, corrective action completion, and customer experience signals.</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">95.7% reliability index</div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><ShieldCheck size={20} /><span className="text-sm font-semibold">Service quality</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">95.7%</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><Zap size={20} /><span className="text-sm font-semibold">Voltage stability</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">98.2%</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><Sparkles size={20} /><span className="text-sm font-semibold">QA closure rate</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">88%</p>
        </div>
      </div>

      <LineChartCard title="Reliability trend" subtitle="Quality performance is improving month-on-month" data={reliabilityTrend} />
    </div>
  );
}