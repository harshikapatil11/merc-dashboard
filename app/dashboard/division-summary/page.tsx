import DivisionMapCard from "@/components/map/DivisionMapCard";
import { COLORS } from "@/constants/colors";
import { divisionPerformance, divisionSummaryData } from "@/data/mock";

export default function DivisionSummaryPage() {
  const best = divisionSummaryData.reduce((prev, current) => (current.score > prev.score ? current : prev));
  const worst = divisionSummaryData.reduce((prev, current) => (current.score < prev.score ? current : prev));

  return (
    <div className="space-y-4">
      <section className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>Division summary</p>
            <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>A geographic view of comparative performance</h1>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: COLORS.textSecondary }}>Compare operating divisions on connections, reliability, and interruption burden.</p>
          </div>
          <div className="rounded-2xl px-3 py-2 text-sm font-medium" style={{ backgroundColor: `${COLORS.primary}12`, color: COLORS.primary }}>5 operating divisions</div>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-4">
        <div className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>Best performer</p>
          <p className="mt-2 text-xl font-semibold" style={{ color: COLORS.text }}>{best.division}</p>
          <p className="text-sm" style={{ color: COLORS.primary }}>{best.score}/100 score</p>
        </div>
        <div className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>Worst performer</p>
          <p className="mt-2 text-xl font-semibold" style={{ color: COLORS.text }}>{worst.division}</p>
          <p className="text-sm" style={{ color: COLORS.danger }}>{worst.score}/100 score</p>
        </div>
        <div className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>Connections released</p>
          <p className="mt-2 text-xl font-semibold" style={{ color: COLORS.text }}>3,180</p>
          <p className="text-sm" style={{ color: COLORS.primary }}>Highest in Central</p>
        </div>
        <div className="rounded-[20px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>Reliability</p>
          <p className="mt-2 text-xl font-semibold" style={{ color: COLORS.text }}>96.2%</p>
          <p className="text-sm" style={{ color: COLORS.primary }}>Central division</p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <DivisionMapCard />
        <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Division ranking</h3>
            <span className="text-sm" style={{ color: COLORS.textSecondary }}>Overall score</span>
          </div>
          <div className="space-y-3">
            {divisionSummaryData.map((item) => (
              <div key={item.division}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span style={{ color: COLORS.text }}>{item.division}</span>
                  <span style={{ color: COLORS.textSecondary }}>{item.score}/100</span>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: `${COLORS.border}` }}>
                  <div className="h-2 rounded-full" style={{ width: `${item.score}%`, backgroundColor: COLORS.primary }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[24px] border p-4" style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: COLORS.text }}>Performance score heatmap</h3>
          <span className="text-sm" style={{ color: COLORS.textSecondary }}>Connections / Reliability / Interruptions</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {divisionPerformance.map((item) => (
            <div key={item.name} className="rounded-[18px] border p-3" style={{ borderColor: COLORS.border }}>
              <p className="text-sm font-semibold" style={{ color: COLORS.text }}>{item.name}</p>
              <div className="mt-2 space-y-2 text-sm" style={{ color: COLORS.textSecondary }}>
                <div>Connections: {item.applications}</div>
                <div>Released: {item.released}</div>
                <div>Reliability: {item.timeTaken.toFixed(1)}d</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}