export type LlmProvider = "openai" | "anthropic" | "azure-openai";

export interface LeadAnalysisInput {
  leadId: string;
  leadPayload: unknown;
  brightMlsSnapshot?: unknown;
  summaryTemplate?: string;
}

export interface LeadAnalysisResult {
  summary: string;
  metrics: Array<{ label: string; value: string }>;
  recommendedNextSteps: string[];
  tone: "formal" | "casual" | "friendly";
}

export class LlmClient {
  private readonly provider = (process.env.LLM_PROVIDER as LlmProvider | undefined) ?? "anthropic";
  private readonly apiKey = process.env.LLM_API_KEY;
  private readonly model = process.env.LLM_MODEL ?? "claude-3-5-sonnet";

  constructor() {
    if (!this.apiKey) {
      throw new Error("Missing LLM_API_KEY env var");
    }
  }

  async analyzeLead(input: LeadAnalysisInput): Promise<LeadAnalysisResult> {
    // TODO: swap with provider-specific SDK once selected
    console.log("LLM analysis placeholder", {
      provider: this.provider,
      model: this.model,
      leadId: input.leadId
    });

    return {
      summary: "LLM output placeholder.",
      metrics: [
        { label: "Budget Confidence", value: "Medium" },
        { label: "Timeline", value: "60-90 days" }
      ],
      recommendedNextSteps: ["Follow up with detailed property comps", "Schedule introductory call"],
      tone: "friendly"
    };
  }

  async draftEmail(input: LeadAnalysisInput): Promise<{ subject: string; bodyHtml: string }> {
    console.log("LLM email draft placeholder", {
      provider: this.provider,
      model: this.model,
      leadId: input.leadId
    });

    return {
      subject: "Welcome and next steps",
      bodyHtml: `<!DOCTYPE html><html><body><p>Hi there,</p><p>Thanks for your interest! (placeholder)</p></body></html>`
    };
  }
}
