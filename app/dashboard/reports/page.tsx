import { FileText, Sparkles } from "lucide-react";

import { reportItems } from "@/data/mock";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Reports</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">A ready-to-share reporting hub</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">Keep stakeholders aligned with updated insights, compliance snapshots, and operational summaries.</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700">3 reports available</div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {reportItems.map((item) => (
          <div key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-teal-50 p-3 text-teal-700"><FileText size={18} /></div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{item.status}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{item.summary}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500"><Sparkles size={16} /> Updated {item.updated}</div>
          </div>
        ))}
      </div>
    </div>
  );
}