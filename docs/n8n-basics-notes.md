# n8n Basics Notes

## What n8n Is Good For
- Low-code workflow automation for APIs, chatbots, ETL, notifications.
- Fast prototyping of agent pipelines without building full backend services first.

## Core Capabilities
- Trigger-based execution (webhook, schedule, event).
- Built-in integrations (Slack, Gmail, DB, HTTP).
- Branching, conditions, retries, error handling.
- Secrets management and credential reuse.

## Minimal Agentic Flow in n8n
1. Webhook trigger receives user query.
2. Prompt template node enriches instruction.
3. LLM node generates draft answer.
4. Retrieval/API node grounds answer on trusted sources.
5. Response node returns answer with references.

## Production Considerations
- Add observability (execution logs, alerts).
- Add approval/human-in-the-loop for sensitive actions.
- Use rate limits and fail-safe defaults.
