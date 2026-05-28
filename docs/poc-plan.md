# PoC Plan: Agentic AI Assistant for Onboarding

## Goal
Build a PoC assistant that helps an engineer complete onboarding tasks by combining:
- prompt templates;
- grounded retrieval;
- embeddings-based context search;
- simple tool-using agent behavior.

## Business Outcome
- Reduce onboarding preparation time.
- Improve consistency of onboarding artifacts.
- Provide auditability (citations, test coverage, reproducible workflow).

## Scope (PoC)
1. User enters onboarding request.
2. System retrieves relevant context from local knowledge base.
3. Agent chooses a tool path:
   - `search_knowledge` for conceptual questions;
   - `calculate` for simple numeric tasks.
4. System returns grounded response with references.
5. n8n workflow demonstrates low-code orchestration of the same flow.

## Architecture
- **Core code**: TypeScript modules in `src/labs` and `src/agents`.
- **Validation**: Zod schemas for prompt contracts.
- **Retrieval**: local embedding + nearest-neighbor logic.
- **Orchestration**: optional n8n workflow (`n8n/workflows`).
- **Quality gates**: Vitest holdout scenarios in `tests`.

## Milestones
- **M1 (Done)**: foundational labs + tests.
- **M2 (In progress)**: n8n integration and workflow screenshot evidence.
- **M3**: connect external LLM/provider API (DIAL/OpenAI/Azure OpenAI).
- **M4**: final demo and concept definition for next PoC iteration.

## Risks and Mitigations
- **Hallucinations** -> grounding + citation requirement.
- **Contract drift** -> schema validation and typed interfaces.
- **Low retrieval quality** -> chunking and embedding tuning.
- **Workflow fragility** -> n8n retries and error branch.

## Success Criteria
- All local checks pass (`lint`, `test`, `build`).
- n8n workflow executes end-to-end.
- Evidence pack includes:
  - workflow screenshot;
  - AI literacy screenshot;
  - repository link.
