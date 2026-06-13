import { divisionMetrics } from "@/data/mock";

export default function DivisionSummaryPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">Division Summary</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">A wholesome view of each operating division</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">Compare targeted performance metrics across the state’s major operating divisions.</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700">5 operating divisions</div>
        </div>
      </section>

      <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <table className="min-w-full divide-y divide-slate-200 text-left">
          <thead className="bg-slate-50 text-sm font-semibold text-slate-700">
            <tr>
              <th className="px-5 py-4">Division</th>
              <th className="px-5 py-4">Connections</th>
              <th className="px-5 py-4">Released</th>
              <th className="px-5 py-4">Reliability</th>
              <th className="px-5 py-4">Complaints</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {divisionMetrics.map((item) => (
              <tr key={item.division} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-900">{item.division}</td>
                <td className="px-5 py-4">{item.connections.toLocaleString()}</td>
                <td className="px-5 py-4">{item.released.toLocaleString()}</td>
                <td className="px-5 py-4">{item.reliability}%</td>
                <td className="px-5 py-4">{item.complaints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}