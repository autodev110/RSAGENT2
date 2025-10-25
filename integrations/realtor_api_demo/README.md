# Realtor.com Lead Delivery API Demo

This Flask microservice mimics the Realtor.com Lead Delivery webhook so you can test end-to-end ingestion before wiring it into the Next.js dashboard. It authenticates requests using an API key, archives payloads for inspection, and exposes helper endpoints you can tunnel externally.

## Project Layout

- `app.py` – Flask application exposing `/realtor-lead/receive` and helper endpoints.
- `requirements.txt` – Python dependencies for the demo service.
- `.env.example` – Sample environment variables.
- `sample_lead.json` – Example payload you can replay for testing.

## Prerequisites

- Python 3.9+
- `pip` for dependency installation
- `ngrok` or `cloudflared` if you want to expose the local server publicly

## Quick Start

```bash
cd integrations/realtor_api_demo
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
export REALTOR_API_KEY=YOUR_SECRET_API_KEY_HERE_12345  # or edit .env
python app.py
```

The server listens on `http://127.0.0.1:5000/realtor-lead/receive` by default. Set `PORT` if you need to run on a different port.

## Exposing the Endpoint

Start your preferred tunneling tool in a new terminal:

```bash
ngrok http 5000
# or
cloudflared tunnel --url http://localhost:5000
```

Point Realtor.com to the forwarding URL with `/realtor-lead/receive` appended.

## Simulate a Lead

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -H "X-Realtor-API-Key: YOUR_SECRET_API_KEY_HERE_12345" \
  --data @sample_lead.json \
  https://<your-forwarding-host>/realtor-lead/receive
```

Successful requests respond with:

```json
{
  "lead_id": "RDC-1234567890",
  "message": "Lead received and processing initiated",
  "status": "success"
}
```

## Inspect Archived Leads

By default every authenticated payload is written to the `leads/` directory. To see the latest without opening files manually:

```bash
curl https://<your-forwarding-host>/realtor-lead/latest
```

## Deployment Notes

- Store API keys in a proper secrets manager for production.
- Enable HTTPS end-to-end when exposing the webhook.
- Add idempotency/duplicate detection before persisting leads.
- Replace `_persist_lead_payload` with your database/queue logic once you integrate with the Next.js app.

## Vercel Serverless Configuration

If you need to deploy this demo on Vercel alongside the Next.js app, create a `vercel.json` with a Python build target:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "integrations/realtor_api_demo/app.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/realtor-lead/receive",
      "dest": "integrations/realtor_api_demo/app.py"
    },
    {
      "src": "/realtor-lead/latest",
      "dest": "integrations/realtor_api_demo/app.py"
    }
  ]
}
```

Drop that file in the repository root when you are ready to deploy; the example here keeps it in the documentation so it does not conflict with other deployment targets yet.
