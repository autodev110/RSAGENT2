# Lead Intelligence Hub

Next.js dashboard for orchestrating Realtor.com lead intake, BrightMLS enrichment, and LLM-powered outreach workflows.

## Getting Started

1. Copy `.env.example` to `.env.local` and add API credentials for Realtor.com, CREXI, BrightMLS, and your LLM provider.
2. Install dependencies (requires Node 18+):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description |
| --- | --- |
| `REALTOR_API_KEY` | Realtor.com API key used for webhook validation and data fetches |
| `REALTOR_API_SECRET` | Realtor.com API secret/token for authenticated calls |
| `REALTOR_WEBHOOK_SECRET` | Webhook signing secret to verify inbound requests |
| `CREXI_CLIENT_ID` / `CREXI_CLIENT_SECRET` | Credentials for CREXI property detail lookups |
| `CREXI_API_BASE_URL` | Optional override for CREXI base URL |
| `BRIGHTMLS_API_KEY` | BrightMLS API key |
| `BRIGHTMLS_USERNAME` / `BRIGHTMLS_PASSWORD` | BrightMLS credentials |
| `BRIGHTMLS_API_BASE_URL` | Optional override for BrightMLS base URL |
| `LLM_PROVIDER` | Provider id (`anthropic`, `openai`, `azure-openai`) |
| `LLM_API_KEY` | API key for the chosen LLM provider |
| `LLM_MODEL` | Model id to use for lead summaries and email drafts |
| `LLM_SUMMARY_TEMPLATE` | Optional template identifier for structured prompts |
| `NEXT_PUBLIC_DASHBOARD_REFRESH_INTERVAL` | Client polling interval in ms |
| `EMAIL_SENDER_ADDRESS` | From-address for dispatched outreach |
| `EMAIL_SENDER_NAME` | Friendly from-name for emails |

## Project Structure

```
src/
  app/
    api/leads/route.ts      # API route for webhook ingest + demo data
    (dashboard)/dashboard/  # Dashboard route group
    layout.tsx              # Root layout with global styles
    page.tsx                # Landing page with dashboard shell
  components/
    LeadDashboard.tsx       # Client-side dashboard controller
    LeadDetailPanel.tsx     # Detailed lead insights and actions
    LeadSummaryCard.tsx     # Summary tile for lead list
  lib/
    api/                    # External API clients (Realtor, BrightMLS, CREXI)
    services/               # Orchestration services (LLM, lead processing)
    types/                  # Shared TypeScript types
  styles/
    globals.css             # Tailwind + global styles
integrations/
  realtor_api_demo/         # Flask webhook receiver for Realtor.com lead intake testing
```

## Next Steps

- Plug in the existing Realtor.com webhook handler into `RealtorClient`.
- Implement BrightMLS and CREXI API clients.
- Replace the LLM placeholder with provider-specific SDK calls.
- Persist leads in a database (e.g., Postgres via Prisma) and surface historical context.
- Integrate an email service (Postmark, Resend, etc.) in `EmailDispatcher`.
- Wire the Flask demo webhook into your infrastructure or use it to replay payloads into the Next.js API route.
# RSAGENT2
