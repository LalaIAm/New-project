# Weekend Explorer

Discovery-first U.S. weekend road trip planner (Web MVP).

## Stack
- Next.js + TypeScript
- NextAuth (Google OAuth)
- Prisma/Postgres schema
- In-memory cache and data store scaffolding (replace with Postgres/Redis adapters for production)

## Setup
1. Copy `.env.example` to `.env.local` and fill secrets.
2. Install deps: `npm install`
3. Start app: `npm run dev`

## API Endpoints
- `POST /api/trips`
- `POST /api/trips/:id/generate`
- `GET /api/trips/:id/options`
- `POST /api/trips/:id/edits`
- `GET /api/trips/:id`
- `POST /api/trips/:id/share`

## Notes
- This implementation ships the full API/UI contract and generation/edit orchestration scaffold.
- Provider adapters are currently stubbed to deterministic sample data for local development.
