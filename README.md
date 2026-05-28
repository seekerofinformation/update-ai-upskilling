# AI Onboarding Level 3

Spec-driven onboarding project that covers AI fundamentals, environment setup,
and foundational hands-on labs: prompt design, grounding, embeddings, RAG, and a simple agent loop.

## Project Structure
- `specs/onboarding-spec.md` - scope, acceptance criteria, holdout scenarios.
- `docs/` - architecture notes, setup runbook, learning checklist, n8n notes.
- `docs/poc-plan.md` - PoC scope, milestones, risks, success metrics.
- `docs/n8n-daily-briefing-runbook.md` - week-1 demo workflow runbook.
- `docs/weekly-progress-template.md` - 5-minute weekly demo template.
- `docs/poc-concept-week1.md` - written PoC concept for Jira.
- `docs/poc-weekly-sync-3-5-min.md` - ready script for weekly sync presentation.
- `docs/jira-update-checklist.md` - Jira updates checklist.
- `docs/week2-execution-plan.md` - week-2 task breakdown and DoD.
- `docs/week2-jira-comment-template.md` - ready-to-paste weekly Jira update.
- `docs/free-db-setup-neon.md` - free online PostgreSQL setup.
- `docs/n8n-incident-workflow-full.md` - full operational description of webhook workflow.
- `docs/next-2-weeks-concept-definition.md` - concept plan requested in acceptance criteria.
- `docs/interview-prep-rag-llm.md` - concise interview prep answers.
- `data/structured/` - structured sample dataset and SQL schema.
- `data/unstructured/` - unstructured grounding documents.
- `progress/weekly-log.md` - running weekly accomplishments/blockers log.
- `n8n/` - local n8n setup and importable workflow JSON.
- `web-ui/` - Next.js chat interface and API endpoint.
- `src/labs/` - foundational labs.
- `src/agents/` - simple tool-using agent.
- `tests/` - holdout validations for level-3 style quality gates.

## Quick Start
```bash
npm install
npm run lint
npm run test
npm run dev
npm run report:weekly
npm run ui:dev
```

## n8n Quick Start
```bash
cd n8n
docker compose up -d
```

Open `http://localhost:5678`, import `n8n/workflows/foundational-agent-workflow.json`,
run the workflow, and save screenshot to `evidence/n8n-workflow.png`.

For week-1 task use:
- `n8n/workflows/daily-briefing-main.json`
- `n8n/workflows/daily-briefing-error-handler.json`
- Week-2 UI-integrated flow: `n8n/workflows/incident-chat-webhook.json`

## Next.js UI (Week 2 PoC)
- Start UI: `npm run ui:dev`
- Open: `http://localhost:3000`
- Demo screen: `http://localhost:3000/demo`
- API endpoint: `POST /api/chat`
- n8n forward endpoint: `POST /api/webhook-forward`
- Backend integration: endpoint calls shared agent modules via `web-ui/lib/chatService.ts`
- To enable webhook forwarding create `web-ui/.env.local` from `web-ui/.env.example`
- Recommended week-2 webhook URL: `http://localhost:5678/webhook/incident-chat`
- To enable free online PostgreSQL follow `docs/free-db-setup-neon.md`

## Task Breakdown (Subtasks)
1. Understand AI fundamentals and architecture.
2. Prepare local/cloud environment and IDE.
3. Initialize repository and automation checks.
4. Implement foundational labs:
   - prompt design;
   - grounding;
   - embeddings;
   - RAG chatbot;
   - simple agent with reasoning loop.
5. Validate with holdout tests (level 3 quality gate).
6. Complete external learning modules and attach proof screenshot manually.

## Repository Setup
```bash
git init
git add .
git commit -m "Initialize AI onboarding level-3 project"
```

Optional GitHub publish:
```bash
gh repo create ai-onboarding-level3 --private --source=. --remote=origin --push
```

## Acceptance Coverage
- Core platform components explained in `docs/ai-fundamentals.md`.
- Environment setup documented in `docs/environment-setup.md`.
- Foundational labs runnable via `npm run dev`.
- Evidence checklist available in `docs/learning-checklist.md`.
- Daily briefing n8n scenario covered in `docs/n8n-daily-briefing-runbook.md`.
- Weekly update and Jira tracking templates included in `docs/weekly-progress-template.md` and `docs/jira-update-checklist.md`.
- PoC concept and weekly presentation artifacts included in `docs/poc-concept-week1.md` and `docs/poc-weekly-sync-3-5-min.md`.
- Week-2 delivery framework is available in `docs/week2-execution-plan.md`, `docs/week2-jira-comment-template.md`, and `progress/weekly-log.md`.

## Important Manual Step
Add AI literacy screenshot:
- file path: `evidence/ai-literacy-proof.png`
- source: `https://leap.epam.com/my-ai-skills`

Add repository URL:
- file path: `evidence/repository-link.txt`
