import { Suspense } from "react";
import { LeadDashboard } from "@/components/LeadDashboard";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Lead Intelligence Hub</p>
          <h1 className="text-3xl font-bold text-slate-900">Pipeline Overview</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            New Realtor.com leads automatically enrich with BrightMLS data, LLM summaries, and ready-to-send outreach drafts.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:border-brand-400 hover:text-brand-600">
            Configure Integrations
          </button>
          <button className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700">
            Manual Lead Intake
          </button>
        </div>
      </header>
      <Suspense fallback={<p className="text-sm text-slate-500">Loading dashboard…</p>}>
        <LeadDashboard />
      </Suspense>
    </main>
  );
}
