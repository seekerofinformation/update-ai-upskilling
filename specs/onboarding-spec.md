# AI Onboarding Level 3 Specification

## Problem Statement
Build a reproducible upskilling project that proves readiness for AI Foundry and n8n-based PoC work:
- explain modern AI platform architecture and RAG design choices;
- run practical labs for prompt design, grounding, embeddings, and RAG;
- implement a production-minded n8n "daily briefing" workflow with branching and error handling;
- deliver a simple tool-using agent with a reasoning loop;
- provide weekly reporting artifacts, Jira updates, and evidence checklist.

## In Scope
- Local TypeScript project with runnable demos.
- Foundational labs in code.
- Written explanation of architecture and tools.
- Setup instructions for local and cloud providers (Azure AI Foundry preferred; DIAL/local fallback allowed).
- Repository initialization and contribution workflow.
- n8n workflows committed as JSON.
- Weekly progress and 5-minute demo support artifacts.

## Out of Scope
- Completing gated external courses automatically.
- Uploading screenshots to third-party portals.

## Acceptance Criteria
1. Engineer can explain core components of a modern AI platform.
2. Environment is configured and sample labs run locally.
3. Labs are stored in a personal repository.
4. Engineer is ready for PoC concept definition.
5. AI literacy completion screenshot from `https://leap.epam.com/my-ai-skills` is attached manually.
6. Public repository link is present and shared in Jira.
7. 5-minute weekly progress presentation materials are available.
8. 1-pager use-case deck is prepared and attached to Jira.
9. n8n daily-briefing demo workflow is available in repository as JSON.

## Holdout Validation Scenarios
- Changing the user query in the RAG chatbot still returns context-grounded answers.
- Agent selects a tool based on user intent (`calculate`, `search_knowledge`).
- Prompt engineering lab rejects malformed prompt definitions via schema validation.
- n8n workflow triggers on schedule, fetches public API data, transforms data, branches via IF, alerts on critical path, and always logs to Google Sheets.
- n8n error workflow captures failures and sends dedicated alert + log entry.
