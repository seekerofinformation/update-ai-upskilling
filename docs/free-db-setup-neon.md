# Free Online DB Setup (Neon PostgreSQL)

Use Neon free tier as online PostgreSQL for the PoC.

## 1) Create Free Database
1. Open [Neon](https://neon.tech/) and create a free account.
2. Create a new project and database.
3. Copy connection string (`postgresql://...`).

## 2) Configure App
1. In `web-ui`, create `.env.local`:
   - `cp .env.example .env.local`
2. Set:
   - `DATABASE_URL=<your neon postgres connection string>`
   - `N8N_WEBHOOK_URL=<your n8n webhook url>`

## 3) Create Schema and Seed Data
Run SQL in Neon SQL editor:
1. execute `data/structured/schema.sql`
2. execute `data/structured/incidents.seed.sql`

## 4) Verify in UI
1. Start app: `npm run ui:dev`
2. Ask: `How many high-priority incidents happened?`
3. Expected citation becomes `postgres:incidents`.

## Notes
- If `DATABASE_URL` is missing, app falls back to local sample data.
- Neon requires SSL; connection string already includes `sslmode=require`.
