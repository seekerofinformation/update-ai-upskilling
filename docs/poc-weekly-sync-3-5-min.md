# 3-5 Minute Weekly Sync Script

## 1) Context (30-40 sec)
- Goal: deliver an AI chatbot PoC over structured and unstructured incident data.
- Why now: incident analysis is fragmented and slow.

## 2) Concept (60 sec)
- Users: support engineers and incident managers.
- Core value: fast grounded answers for policy, metrics, and root causes.
- Modes: fact Q&A, SQL-style Q&A, mixed reasoning.

## 3) Architecture (60-80 sec)
- n8n workflow orchestrates API fetch, transform, IF branch, and Slack delivery.
- Structured data seeded from CSV/SQL.
- Unstructured docs used for grounding and citation.
- LLM plan: Azure AI Foundry first, DIAL/local fallback.

## 4) Demo Story (60-80 sec)
- Show daily briefing flow.
- Show true/false branch behavior.
- Show Slack alert + Slack log channels.
- Mention error workflow handling.

## 5) Status and Next Steps (30-40 sec)
- Done: concept, workflows, sample data, runbooks.
- Next 2 weeks: connect hosted LLM, add retrieval evaluation, finalize MVP deck.
- Blockers (if any): credentials/access for cloud endpoint and integrations.
