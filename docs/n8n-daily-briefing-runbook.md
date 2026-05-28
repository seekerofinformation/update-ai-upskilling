# n8n Daily Briefing Runbook

## Goal
Deliver a week-1 n8n PoC that demonstrates:
- schedule trigger usage;
- API ingestion from a public source;
- data transformation;
- IF branching with critical/non-critical path;
- alert integration;
- guaranteed logging via dedicated Slack log channel;
- dedicated error workflow.

## Workflows in Repository
- Main workflow: `n8n/workflows/daily-briefing-main.json`
- Error workflow: `n8n/workflows/daily-briefing-error-handler.json`
- UI-aligned webhook workflow: `n8n/workflows/incident-chat-webhook.json`

## UI and n8n Theme Alignment
For week-2 demo, use `incident-chat-webhook.json` as the primary automation linked from UI.
- UI sends latest chat exchange to `/api/webhook-forward`.
- Backend forwards payload to `N8N_WEBHOOK_URL`.
- n8n receives `question`, `answer`, `messageCount`, classifies criticality, and posts to Slack alert/log channels.

## Main Workflow Design
1. `Schedule Trigger` runs every 24h.
2. `Fetch Weather` requests weather data from Open-Meteo API.
3. `Transform Briefing` creates normalized briefing JSON with `isCritical`.
4. `Critical IF` splits flow:
   - `true`: send `Slack Alert` and then log;
   - `false`: skip alert and log directly.
5. `Slack Log` always executes.

## Error Workflow Design
1. `Error Trigger` captures failed execution metadata.
2. `Format Error` normalizes fields for alerting/logging.
3. `Slack Error Alert` notifies about failure.
4. `Slack Error Log` persists incident.

## Import and Demo Steps (5 minutes)
1. Start n8n:
   - `cd n8n`
   - `docker compose up -d`
2. Open `http://localhost:5678`.
3. Import both JSON workflows.
4. Configure Slack credential (reuse for both alert and log nodes).
5. Run main workflow once manually and show:
   - successful path;
  - log message in dedicated Slack log channel;
   - alert behavior.
6. Trigger a controlled error (invalid URL) and show error workflow.
7. Capture screenshot to `evidence/n8n-workflow.png`.

## Notes for Interview / Demo
- Explain why Schedule Trigger fits periodic briefing.
- Contrast with Webhook Trigger for event-driven scenarios.
- Show `$json` mapping and why Set/Code normalization reduces downstream errors.
