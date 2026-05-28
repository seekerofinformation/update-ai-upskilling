# PoC Concept (Week 1): Incident Intelligence Chatbot

## PoC Idea
Build a chatbot that answers operational incident questions over:
- **structured data** (incident/ticket records in SQL/CSV);
- **unstructured data** (postmortems, runbooks, policy docs in markdown/PDF-like text).

Primary scenario aligns with week-1 requirement: chatbot over mixed data sources.

## Target Users
- L1/L2 support engineers
- Incident managers
- Engineering leads during weekly ops review

## Problem Statement
Operational knowledge is split across dashboards, ticket exports, and documents.
Engineers spend too much time manually correlating:
- incident counts by priority/status/team;
- root-cause trends from postmortems;
- policy/process references from runbooks.

## Expected Value
- Faster incident triage and reporting.
- Consistent answers with source-backed context.
- Reduced manual analysis effort during weekly syncs.

## Planned AI Capabilities
1. **Fact Q&A (unstructured)**
   - Example: "What is our escalation policy for P1 incidents?"
2. **Data Q&A (structured)**
   - Example: "How many high-priority incidents were opened last month?"
3. **Mixed reasoning (hybrid)**
   - Example: "Based on incidents and postmortems, what are top recurring root causes?"
4. **Grounded answers with citations**
   - Source references to rows/chunks.
5. **Alert-style summaries**
   - Daily briefing output through n8n and Slack.

## Platform and Integrations
- **Orchestration**: n8n local workflow
- **LLM hosting target**: Azure AI Foundry (preferred), DIAL fallback, local model fallback
- **Data**:
  - Structured: SQL schema + CSV seed
  - Unstructured: markdown documents
- **Delivery channel**: Slack alerts/logs

## Data Inputs
- Incident CSV (priority, team, status, resolution time)
- Sales/operational example records (optional extension)
- Postmortem and runbook markdown docs

## Scope Boundaries (Week 1)
In scope:
- concept definition;
- sample datasets prepared;
- n8n workflow for daily briefing;
- demo narrative.

Out of scope:
- production auth/RBAC;
- full BI dashboard;
- enterprise-scale vector store tuning.

## Success Criteria
- Concept documented and uploaded to Jira.
- 3-5 minute concept presentation delivered in weekly sync.
- Public repository contains spec + workflow JSON + sample data.
