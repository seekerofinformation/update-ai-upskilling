# AI Fundamentals Cheat Sheet

## Core Components of a Modern AI Platform
- **Model layer**: hosted or local LLMs/embedding models.
- **Orchestration layer**: prompts, tool-calling workflow, retries, and memory.
- **Knowledge layer**: documents, chunking, embeddings, vector index, metadata.
- **Application layer**: APIs/UI, auth, user sessions, logging.
- **Governance layer**: safety filters, PII controls, audits, cost monitoring.

## Agent Building Blocks
- **Prompting**: define role, objective, boundaries, and output schema.
- **Tools**: controlled actions (search, DB, calculator, API calls).
- **Reasoning loop**: plan -> act -> observe -> refine -> final answer.
- **Grounding**: retrieve trusted context before response generation.
- **Evaluation**: holdout scenarios, regression tests, quality gates.

## Why This Matters for PoC Work
These components let you move from demo chatbots to production-ready systems with
traceability, measurable quality, and predictable behavior.
