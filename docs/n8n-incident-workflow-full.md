# n8n Incident Workflow (Current Operational Version)

## Purpose
This workflow receives chat outcomes from the UI, evaluates incident risk, routes by severity, sends Slack notifications, writes an audit event, and returns a webhook response.

This document describes the **current operating setup used in demo**, where the `Duplicate IF` step is removed/bypassed to avoid skipped branches during presentations.

## Business Theme
- Domain: incident intelligence chatbot
- Input source: UI button `Send to n8n webhook`
- Outcome: operational alerting + audit trace + webhook response for UI

## Trigger and Input Contract
Trigger node: `Webhook Trigger`  
Path: `incident-chat`  
Method: `POST`

Expected payload:
```json
{
  "question": "string",
  "answer": "string",
  "messageCount": 12,
  "source": "web-ui",
  "sentAt": "2026-05-28T09:01:00.000Z"
}
```

## Active Node Sequence (without Duplicate IF)
1. `Webhook Trigger`
2. `Input Validation`
3. `Dedup + SLA Timer` (kept only for SLA/fingerprint metadata)
4. `Risk Scoring`
5. `Escalation IF (risk >= 80)`
6. `Critical IF (risk >= 60)` (for non-escalation path)
7. Notification nodes (one branch):
   - `Slack Escalation` OR
   - `Slack Alert` OR
   - `Slack Advisory`
8. `Slack Log` (audit-friendly ops log)
9. `Audit Webhook` (external sink)
10. `Respond to Webhook`

## Logic Details

## Input Validation
- Rejects payload when `question` or `answer` is empty.
- Rejects very short question strings.
- Normalizes `source`, `sentAt`, and `messageCount`.

## Dedup + SLA Timer (current usage)
- Calculates:
  - `fingerprint`
  - `slaSeconds`
- In demo mode, dedup branch is not used for routing.

## Risk Scoring
Risk is computed from keyword signals:
- `p1`, `critical`
- auth/identity indicators (`oauth`, `token`, `credential`)
- data/platform indicators (`database`, `migration`, `lock`)

Output fields:
- `riskScore`
- `severity` (`critical`, `high`, `medium`, `low`)
- `category`
- `recommendedAction`
- `isCritical`

## Severity Routing
- `risk >= 80` -> `Slack Escalation`
- else if `risk >= 60` -> `Slack Alert`
- else -> `Slack Advisory`
- `Slack Log` is sent for traceability in all operational paths

## Audit and Response
- `Audit Webhook` forwards structured event to an external endpoint (for demo: webhook.site).
- `Respond to Webhook` returns execution verdict to UI:
  - `status`
  - `severity`
  - `critical`
  - `riskScore`
  - `category`
  - `slaSeconds`
  - `recommendedAction`

## Required Configuration
- Slack credentials in all Slack nodes.
- Valid URL in `Audit Webhook` node (not placeholder).
- Workflow published/active for production webhook URL.

## URLs Used
- UI forward endpoint: `POST /api/webhook-forward`
- n8n production webhook: `http://localhost:5678/webhook/incident-chat`
- n8n test webhook (editor mode): `http://localhost:5678/webhook-test/incident-chat`

## Demo Checklist (Green Status)
1. Ask question in UI and get assistant answer.
2. Click `Send to n8n webhook`.
3. Confirm successful execution in n8n.
4. Verify one severity notification + log in Slack.
5. Verify payload in audit sink (webhook.site).
6. Verify UI receives successful webhook response.
