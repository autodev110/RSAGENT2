export type LeadSource = "realtor" | "crexi" | "manual";

export type LeadStatus =
  | "new"
  | "review"
  | "waiting_on_data"
  | "awaiting_approval"
  | "ready_to_send"
  | "sent";

export interface LeadContact {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface LeadInterest {
  propertyId?: string;
  mlsNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  propertyType?: string;
  priceRange?: {
    min?: number;
    max?: number;
  };
}

export interface LeadSummaryMetric {
  label: string;
  value: string;
}

export interface LeadSummary {
  headline: string;
  confidence: number;
  metrics: LeadSummaryMetric[];
  nextSteps: string[];
  notes?: string;
}

export interface BrightMlsListingSnapshot {
  mlsNumber: string;
  listPrice: number;
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  lotSize?: number;
  status?: string;
  media?: string[];
  facts?: Record<string, string | number | boolean>;
}

export interface Lead {
  id: string;
  source: LeadSource;
  receivedAt: string;
  status: LeadStatus;
  contact: LeadContact;
  interest: LeadInterest;
  rawPayload: unknown;
  summary?: LeadSummary;
  emailDraft?: {
    subject: string;
    bodyHtml: string;
  };
  brightMls?: BrightMlsListingSnapshot;
}
