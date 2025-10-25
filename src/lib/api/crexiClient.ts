export class CrexiClient {
  private readonly clientId = process.env.CREXI_CLIENT_ID;
  private readonly clientSecret = process.env.CREXI_CLIENT_SECRET;
  private readonly baseUrl = process.env.CREXI_API_BASE_URL ?? "https://api.crexi.com";

  constructor() {
    if (!this.clientId || !this.clientSecret) {
      throw new Error("Missing CREXI credentials");
    }
  }

  async getPropertyIdentifier(address: string): Promise<string | null> {
    // TODO: Replace with real CREXI lookup implementation
    console.log("CREXI lookup placeholder", { address, baseUrl: this.baseUrl });
    return null;
  }
}
