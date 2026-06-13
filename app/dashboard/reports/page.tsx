import { Download, FileText, Sparkles } from "lucide-react";

import { COLORS } from "@/constants/colors";
import { reportItems } from "@/data/mock";

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <section className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>Reports</p>
            <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>Ready-to-share reporting pack</h1>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: COLORS.textSecondary }}>Access weekly, monthly, and quarterly public reports without entering any data.</p>
          </div>
          <div className="rounded-2xl px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>3 reports available</div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {reportItems.map((item) => (
          <div key={item.title} className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
            <div className="flex items-center justify-between">
              <div className="rounded-2xl p-3" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}><FileText size={18} /></div>
              <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: `${COLORS.success}15`, color: COLORS.success }}>{item.status}</span>
            </div>
            <h3 className="mt-4 text-base font-semibold" style={{ color: COLORS.text }}>{item.title}</h3>
            <p className="mt-2 text-sm" style={{ color: COLORS.textSecondary }}>{item.summary}</p>
            <div className="mt-4 flex items-center justify-between text-sm" style={{ color: COLORS.textSecondary }}>
              <span className="flex items-center gap-2"><Sparkles size={15} /> Updated {item.updated}</span>
              <button className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>
                <Download size={15} /> PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Recent report log</h3>
          <span className="text-sm" style={{ color: COLORS.textSecondary }}>Generated this month</span>
        </div>
        <div className="overflow-hidden rounded-[16px] border" style={{ borderColor: COLORS.border }}>
          <table className="min-w-full text-left text-sm">
            <thead style={{ backgroundColor: `${COLORS.background}` }}>
              <tr>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Report name</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Generated</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Status</th>
                <th className="px-3 py-3 font-semibold" style={{ color: COLORS.text }}>Download</th>
              </tr>
            </thead>
            <tbody>
              {reportItems.map((item) => (
                <tr key={`${item.title}-row`} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                  <td className="px-3 py-3 font-medium" style={{ color: COLORS.text }}>{item.title}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{item.updated}</td>
                  <td className="px-3 py-3" style={{ color: COLORS.textSecondary }}>{item.status}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>PDF</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}