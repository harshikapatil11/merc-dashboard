import { BookOpen, Compass, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">About the dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">A clear public view of distribution performance</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-500">This interface brings together service request flow, reliability metrics, interruption analysis, and division-level reporting into one coherent, policy-friendly dashboard for public review.</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="rounded-2xl bg-teal-50 p-3 text-teal-700 w-fit"><BookOpen size={18} /></div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">Purpose</h3>
          <p className="mt-2 text-sm text-slate-500">Support open visibility into service delivery and public utility performance.</p>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="rounded-2xl bg-teal-50 p-3 text-teal-700 w-fit"><Compass size={18} /></div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">Coverage</h3>
          <p className="mt-2 text-sm text-slate-500">Covers operational performance from request intake to outage resolution.</p>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-20px_rgba(15,23,42,0.18)]">
          <div className="rounded-2xl bg-teal-50 p-3 text-teal-700 w-fit"><ShieldCheck size={18} /></div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">Governance</h3>
          <p className="mt-2 text-sm text-slate-500">Promotes transparency, accountability, and faster issue escalation.</p>
        </div>
      </div>
    </div>
  );
}