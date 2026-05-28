# Environment Setup (Local + Optional Cloud)

## Local Setup
1. Install Node.js 20+ and npm.
2. Clone repository.
3. Run:
   - `npm install`
   - `npm run test`
   - `npm run dev`
4. Confirm all demos print outputs for prompting, grounding, embeddings, RAG, and agent loop.

## Optional Cloud Setup (AWS/GCP/Azure)
- Provision one VM/container service.
- Store secrets in native secret manager.
- Configure CI to run `npm run lint && npm run test && npm run build`.
- Deploy as a small API/worker service if needed for team demo.

## IDE Setup
- Cursor or VS Code with Copilot/Claude Code.
- Enable format-on-save and ESLint.
- Recommended extensions:
  - ESLint
  - Prettier
  - GitHub Copilot (optional)

## API Key Options
- EPAM DIAL API key request: `https://support.epam.com/ess?id=sc_cat_item&sys_id=910603f1c3789e907509583bb001310c&name=RequestDialApiKey`
- Keep keys only in `.env` and never commit them.
