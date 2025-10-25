"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lead } from "@/lib/types/lead";
import { LeadSummaryCard } from "@/components/LeadSummaryCard";
import { LeadDetailPanel } from "@/components/LeadDetailPanel";

interface ApiResponse {
  status: string;
  leads: Lead[];
}

export function LeadDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activeLeadId, setActiveLeadId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refreshInterval = Number(process.env.NEXT_PUBLIC_DASHBOARD_REFRESH_INTERVAL ?? 30000);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/leads", { cache: "no-store" });
      const data = (await response.json()) as ApiResponse;
      if (data.status !== "ok") {
        throw new Error("Unexpected API response");
      }
      setLeads(data.leads);
      if (!activeLeadId && data.leads.length > 0) {
        setActiveLeadId(data.leads[0].id);
      }
    } catch (err) {
      setError((err as Error).message ?? "Failed to fetch leads");
    } finally {
      setIsLoading(false);
    }
  }, [activeLeadId]);

  useEffect(() => {
    void fetchLeads();
    if (refreshInterval <= 0) {
      return;
    }

    const timer = setInterval(() => {
      void fetchLeads();
    }, refreshInterval);

    return () => clearInterval(timer);
  }, [fetchLeads, refreshInterval]);

  const activeLead = useMemo(
    () => leads.find(lead => lead.id === activeLeadId) ?? null,
    [leads, activeLeadId]
  );

  const handleSelectLead = useCallback((lead: Lead) => {
    setActiveLeadId(lead.id);
  }, []);

  const handleSendEmail = useCallback(async (lead: Lead) => {
    console.log("Send email placeholder", lead);
    alert(`Email would be sent to ${lead.contact.email}`);
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-1">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">Active Leads</h1>
          <button
            type="button"
            onClick={() => fetchLeads()}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:border-brand-400 hover:text-brand-600"
          >
            Refresh
          </button>
        </div>
        {isLoading && <p className="text-xs text-slate-500">Refreshing leads…</p>}
        {error && <p className="text-xs text-red-600">{error}</p>}
        <div className="space-y-3">
          {leads.map(lead => (
            <LeadSummaryCard
              key={lead.id}
              lead={lead}
              onSelect={handleSelectLead}
              isActive={lead.id === activeLeadId}
            />
          ))}
          {leads.length === 0 && !isLoading && (
            <div className="rounded-lg border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Waiting for leads…
            </div>
          )}
        </div>
      </div>
      <div className="lg:col-span-2">
        <LeadDetailPanel lead={activeLead} onSendEmail={handleSendEmail} />
      </div>
    </div>
  );
}
