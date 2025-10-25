import { BrightMlsClient } from "@/lib/api/brightmlsClient";
import { LlmClient } from "@/lib/services/llmClient";
import type { Lead } from "@/lib/types/lead";

export interface LeadProcessingResult {
  lead: Lead;
  changes: Array<{ field: string; description: string }>;
}

export class LeadProcessor {
  constructor(
    private readonly brightMlsClient = new BrightMlsClient(),
    private readonly llmClient = new LlmClient()
  ) {}

  async enrichLead(lead: Lead): Promise<LeadProcessingResult> {
    const changes: LeadProcessingResult["changes"] = [];

    if (lead.interest.mlsNumber || lead.interest.address) {
      const listing = await this.brightMlsClient.lookupListing({
        mlsNumber: lead.interest.mlsNumber,
        address: lead.interest.address,
        city: lead.interest.city,
        state: lead.interest.state,
        postalCode: lead.interest.postalCode
      });

      if (listing) {
        lead = {
          ...lead,
          brightMls: listing,
          status: lead.status === "new" ? "review" : lead.status
        };
        changes.push({ field: "brightMls", description: "Attached BrightMLS snapshot" });
      }
    }

    const summary = await this.llmClient.analyzeLead({
      leadId: lead.id,
      leadPayload: lead.rawPayload,
      brightMlsSnapshot: lead.brightMls,
      summaryTemplate: process.env.LLM_SUMMARY_TEMPLATE
    });

    lead = {
      ...lead,
      summary: {
        headline: summary.summary,
        confidence: 0.7,
        metrics: summary.metrics,
        nextSteps: summary.recommendedNextSteps
      },
      status: "awaiting_approval"
    };
    changes.push({ field: "summary", description: "Attached LLM summary" });

    const emailDraft = await this.llmClient.draftEmail({
      leadId: lead.id,
      leadPayload: lead.rawPayload,
      brightMlsSnapshot: lead.brightMls,
      summaryTemplate: process.env.LLM_SUMMARY_TEMPLATE
    });

    lead = {
      ...lead,
      emailDraft: emailDraft,
      status: "ready_to_send"
    };
    changes.push({ field: "emailDraft", description: "Generated email draft" });

    return { lead, changes };
  }
}
