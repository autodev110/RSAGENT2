export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
}

export class EmailDispatcher {
  private readonly senderAddress = process.env.EMAIL_SENDER_ADDRESS ?? "";
  private readonly senderName = process.env.EMAIL_SENDER_NAME ?? "Lead Concierge";

  constructor() {
    if (!this.senderAddress) {
      throw new Error("Missing EMAIL_SENDER_ADDRESS env var");
    }
  }

  async send(message: EmailMessage): Promise<void> {
    // TODO: Integrate with transactional email provider (e.g., Postmark, SendGrid)
    console.log("Email dispatch placeholder", {
      from: `${this.senderName} <${this.senderAddress}>`,
      ...message
    });
  }
}
