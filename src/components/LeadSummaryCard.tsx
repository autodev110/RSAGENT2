import type { Lead } from "@/lib/types/lead";

interface LeadSummaryCardProps {
  lead: Lead;
  onSelect: (lead: Lead) => void;
  isActive: boolean;
}

export function LeadSummaryCard({ lead, onSelect, isActive }: LeadSummaryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(lead)}
      className={`w-full rounded-lg border p-4 text-left transition-shadow ${
        isActive ? "border-brand-500 shadow-lg" : "border-slate-200 hover:border-brand-300 hover:shadow"
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">{lead.contact.firstName} {lead.contact.lastName}</p>
          <p className="text-xs text-slate-500">{lead.contact.email}</p>
        </div>
        <span className="rounded-full bg-brand-100 px-2 py-1 text-xs font-semibold text-brand-700 capitalize">
          {lead.status.replace(/_/g, " ")}
        </span>
      </div>
      {lead.interest.address && (
        <p className="mt-2 text-sm text-slate-600">{lead.interest.address}</p>
      )}
      {lead.summary?.headline && (
        <p className="mt-3 text-xs text-slate-500">{lead.summary.headline}</p>
      )}
    </button>
  );
}
