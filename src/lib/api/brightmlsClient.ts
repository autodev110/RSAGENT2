import type { BrightMlsListingSnapshot } from "@/lib/types/lead";

export interface BrightMlsLookupOptions {
  mlsNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}

export class BrightMlsClient {
  private readonly apiKey = process.env.BRIGHTMLS_API_KEY;
  private readonly username = process.env.BRIGHTMLS_USERNAME;
  private readonly password = process.env.BRIGHTMLS_PASSWORD;
  private readonly baseUrl = process.env.BRIGHTMLS_API_BASE_URL ?? "https://api.brightmls.com";

  constructor() {
    if (!this.apiKey || !this.username || !this.password) {
      throw new Error("Missing BrightMLS credentials");
    }
  }

  async lookupListing(options: BrightMlsLookupOptions): Promise<BrightMlsListingSnapshot | null> {
    // TODO: Replace with real BrightMLS API call once available
    console.log("BrightMLS lookup placeholder", options);

    if (!options.mlsNumber && !options.address) {
      return null;
    }

    return {
      mlsNumber: options.mlsNumber ?? "TBD",
      listPrice: 0,
      address: options.address ?? "",
      status: "pending",
      facts: {},
      media: []
    };
  }
}
