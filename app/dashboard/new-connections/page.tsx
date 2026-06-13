import { BadgeCheck, PlugZap, Users2 } from "lucide-react";

import BarChartCard from "@/components/charts/BarChartCard";
import { monthlyConnections } from "@/data/mock";

export default function NewConnectionsPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">New Connections</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Fast-tracking new service requests</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">The network is releasing new connections at an improving pace with strong demand visibility.</p>
          </div>
          <div className="rounded-2xl bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700">
            94.8% approval rate this month
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><Users2 size={20} /><span className="text-sm font-semibold">Pending applications</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">1,240</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><PlugZap size={20} /><span className="text-sm font-semibold">Released today</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">186</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="flex items-center gap-3 text-teal-700"><BadgeCheck size={20} /><span className="text-sm font-semibold">Compliance score</span></div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">97.3%</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <BarChartCard title="Monthly connection approvals" subtitle="Sequential improvement in service release throughput" data={monthlyConnections} unit="Requests" />

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <h3 className="text-lg font-semibold text-slate-900">Priority actions</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Close the backlog in the metro belt by the end of the week.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Escalate permits for industrial cluster sites with high demand.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Pre-approve documentation for repeat applicants.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}