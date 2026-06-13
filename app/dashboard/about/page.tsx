import { BookOpen, Compass, ShieldCheck } from "lucide-react";

import { COLORS } from "@/constants/colors";

const cards = [
  {
    title: "Purpose",
    description: "Support open visibility into service delivery and public utility performance.",
    icon: BookOpen,
    accent: COLORS.primary,
    accentBg: `${COLORS.primary}12`,
  },
  {
    title: "Coverage",
    description: "Covers operational performance from request intake to outage resolution.",
    icon: Compass,
    accent: COLORS.secondary,
    accentBg: `${COLORS.secondary}12`,
  },
  {
    title: "Governance",
    description: "Promotes transparency, accountability, and faster issue escalation.",
    icon: ShieldCheck,
    accent: COLORS.warning,
    accentBg: `${COLORS.warning}12`,
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-4">
      <section
        className="rounded-[24px] border p-5 shadow-[0_10px_35px_-20px_rgba(15,23,42,0.18)]"
        style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: COLORS.primary }}>
          About the dashboard
        </p>
        <h1 className="mt-2 text-2xl font-semibold" style={{ color: COLORS.text }}>
          A clear public view of distribution performance
        </h1>
        <p className="mt-3 max-w-3xl text-sm" style={{ color: COLORS.textSecondary }}>
          This interface brings together service request flow, reliability metrics, interruption analysis, and division-level reporting into one coherent, policy-friendly dashboard for public review.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-[20px] border p-4"
              style={{ backgroundColor: COLORS.cardBackground, borderColor: COLORS.border }}
            >
              <div className="w-fit rounded-2xl p-3" style={{ backgroundColor: card.accentBg, color: card.accent }}>
                <Icon size={18} />
              </div>
              <h3 className="mt-4 text-lg font-semibold" style={{ color: COLORS.text }}>
                {card.title}
              </h3>
              <p className="mt-2 text-sm" style={{ color: COLORS.textSecondary }}>
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}