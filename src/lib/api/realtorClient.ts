import { z } from "zod";
import type { Lead } from "@/lib/types/lead";

const RealtorLeadSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional()
  }),
  inquiry: z.object({
    propertyId: z.string().optional(),
    priceMin: z.number().optional(),
    priceMax: z.number().optional()
  })
});

export type RealtorLeadPayload = z.infer<typeof RealtorLeadSchema>;

export class RealtorClient {
  constructor(private readonly apiKey = process.env.REALTOR_API_KEY) {
    if (!this.apiKey) {
      throw new Error("Missing REALTOR_API_KEY env var");
    }
  }

  async transformWebhookPayload(payload: unknown): Promise<Lead> {
    const parsed = RealtorLeadSchema.parse(payload);

    return {
      id: parsed.id,
      source: "realtor",
      receivedAt: new Date().toISOString(),
      status: "new",
      contact: {
        firstName: parsed.firstName,
        lastName: parsed.lastName,
        email: parsed.email,
        phone: parsed.phone
      },
      interest: {
        propertyId: parsed.inquiry.propertyId,
        priceRange: {
          min: parsed.inquiry.priceMin,
          max: parsed.inquiry.priceMax
        },
        address: parsed.address.street,
        city: parsed.address.city,
        state: parsed.address.state,
        postalCode: parsed.address.postalCode
      },
      rawPayload: payload
    };
  }
}
