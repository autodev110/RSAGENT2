import type { Lead } from "@/lib/types/lead";

interface LeadDetailPanelProps {
  lead: Lead | null;
  onSendEmail?: (lead: Lead) => void;
}

export function LeadDetailPanel({ lead, onSendEmail }: LeadDetailPanelProps) {
  if (!lead) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white">
        <p className="text-sm text-slate-500">Select a lead to view details</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">{lead.contact.firstName} {lead.contact.lastName}</h2>
        <p className="text-sm text-slate-500">{lead.contact.email}</p>
      </header>

      <section>
        <h3 className="text-sm font-semibold text-slate-700">Lead Summary</h3>
        {lead.summary ? (
          <div className="mt-2 space-y-3 text-sm">
            <p className="text-slate-600">{lead.summary.headline}</p>
            <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {lead.summary.metrics.map(metric => (
                <div key={metric.label} className="rounded border border-slate-100 bg-slate-50/80 p-2">
                  <dt className="text-xs uppercase tracking-wide text-slate-500">{metric.label}</dt>
                  <dd className="text-sm font-medium text-slate-800">{metric.value}</dd>
                </div>
              ))}
            </dl>
            {lead.summary.nextSteps.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Next Steps</p>
                <ul className="mt-1 list-disc pl-4 text-sm text-slate-600">
                  {lead.summary.nextSteps.map(step => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Awaiting LLM analysis…</p>
        )}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-700">Property Interest</h3>
        <div className="mt-2 space-y-2 text-sm text-slate-600">
          {lead.interest.address && <p>{lead.interest.address}</p>}
          {lead.interest.city && lead.interest.state && (
            <p>{lead.interest.city}, {lead.interest.state} {lead.interest.postalCode}</p>
          )}
          {lead.brightMls && (
            <div className="rounded border border-slate-200 bg-slate-50 p-3">
              <p className="font-medium text-slate-800">MLS #{lead.brightMls.mlsNumber}</p>
              <p className="text-sm text-slate-600">List price: ${lead.brightMls.listPrice.toLocaleString()}</p>
              {lead.brightMls.status && (
                <p className="text-xs uppercase tracking-wide text-slate-500">Status: {lead.brightMls.status}</p>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="flex-1">
        <h3 className="text-sm font-semibold text-slate-700">Email Draft</h3>
        {lead.emailDraft ? (
          <div className="mt-2 rounded border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold uppercase text-slate-500">Subject</p>
            <p className="text-sm text-slate-700">{lead.emailDraft.subject}</p>
            <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Preview</p>
            <div
              className="mt-2 rounded bg-white p-3 text-sm text-slate-600 shadow-inner"
              dangerouslySetInnerHTML={{ __html: lead.emailDraft.bodyHtml }}
            />
          </div>
        ) : (
          <p className="text-sm text-slate-500">Email draft not ready yet.</p>
        )}
      </section>

      {onSendEmail && (
        <footer className="flex justify-end">
          <button
            type="button"
            onClick={() => onSendEmail(lead)}
            className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-brand-700"
          >
            Send Email
          </button>
        </footer>
      )}
    </div>
  );
}
