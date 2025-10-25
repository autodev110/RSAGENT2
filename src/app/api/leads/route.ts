import { NextResponse } from "next/server";
import { z } from "zod";
import { RealtorClient } from "@/lib/api/realtorClient";
import { LeadProcessor } from "@/lib/services/leadProcessor";
import type { Lead } from "@/lib/types/lead";

const InboundLeadSchema = z.object({
  source: z.literal("realtor"),
  payload: z.unknown()
});

const processor = new LeadProcessor();
const realtorClient = new RealtorClient();
const demoLead: Lead = {
  id: "demo-1",
  source: "realtor",
  receivedAt: new Date().toISOString(),
  status: "ready_to_send",
  contact: {
    firstName: "Jamie",
    lastName: "Rivera",
    email: "jamie.rivera@example.com",
    phone: "+1-555-0123"
  },
  interest: {
    address: "123 Market St",
    city: "Philadelphia",
    state: "PA",
    postalCode: "19106",
    propertyType: "Condo",
    priceRange: {
      min: 450000,
      max: 550000
    },
    mlsNumber: "PAPH123456"
  },
  rawPayload: {},
  summary: {
    headline: "Looking for a quick move-in condo near Center City with mid 500s budget.",
    confidence: 0.8,
    metrics: [
      { label: "Budget Fit", value: "High" },
      { label: "Timeline", value: "45 days" }
    ],
    nextSteps: ["Send comps for similar condos", "Offer virtual tour availability"]
  },
  brightMls: {
    mlsNumber: "PAPH123456",
    listPrice: 529000,
    address: "123 Market St, Philadelphia, PA 19106",
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1350,
    status: "Active",
    media: [],
    facts: {
      yearBuilt: 2016
    }
  },
  emailDraft: {
    subject: "Next steps for 123 Market St",
    bodyHtml: "<p>Hi Jamie,</p><p>Thanks for reaching out about 123 Market St. Here is a quick overview...</p>"
  }
};

export async function GET() {
  // TODO: replace with database fetch once persistence layer is added
  return NextResponse.json({ status: "ok", leads: [demoLead] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { payload } = InboundLeadSchema.parse(body);

    const lead = await realtorClient.transformWebhookPayload(payload);
    const result = await processor.enrichLead(lead);

    return NextResponse.json({ status: "ok", lead: result.lead, changes: result.changes });
  } catch (error) {
    console.error("Failed to process inbound lead", error);
    return NextResponse.json({ status: "error", error: (error as Error).message }, { status: 400 });
  }
}
