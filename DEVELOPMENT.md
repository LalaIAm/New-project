# TarotDesigner Development Setup

This guide defines the local development environment and tooling for TarotDesigner: React/Next.js
frontend, Supabase database/auth/storage/Edge Functions, Vercel deployment, Stripe billing, Resend
notifications, PostHog analytics, and external AI providers.

## Requirements

- Node.js `20.11.1` or newer within the Node 20 LTS line. The repository includes `.nvmrc`
  and `.node-version`.
- npm `10+`. Yarn can run the same scripts, but npm is canonical because `packageManager` is
  pinned in `package.json`.
- Docker Desktop for local Supabase services.
- Supabase CLI `2.x`.
- Vercel CLI for project linking, env pulls, preview builds, and deployments.

Recommended installation:

```bash
nvm install
nvm use
npm install
npm install -g supabase vercel
```

Yarn equivalent:

```bash
corepack enable
yarn install
yarn dev
```

## Repository Tooling

Key files:

- `package.json`: app, test, Supabase, and Vercel scripts.
- `tsconfig.json`: strict React TypeScript with aliases for `src`, `components`, `hooks`,
  `utils`, and `types`.
- `.eslintrc.cjs`: Next.js, TypeScript, and Prettier-aligned lint rules.
- `.prettierrc.cjs`: consistent formatting for a polished creative tool codebase.
- `supabase/config.toml`: local Supabase API, database, auth, storage, realtime, and Edge Runtime.
- `supabase/migrations`: database and storage migrations.
- `supabase/functions`: local Edge Function source.
- `.vscode/launch.json`: frontend, test, and Edge Function debugging launchers.

Primary scripts:

```bash
npm run dev
npm run dev:vercel
npm run build
npm run typecheck
npm run lint
npm run format
npm run test
npm run supabase:start
npm run supabase:status
npm run supabase:reset
npm run supabase:types
npm run supabase:functions:serve
npm run vercel:env:pull
```

## Environment Variables

Copy templates:

```bash
cp .env.example .env.local
cp supabase/.env.example supabase/.env.local
```

PowerShell:

```powershell
Copy-Item .env.example .env.local
Copy-Item supabase/.env.example supabase/.env.local
```

Browser-exposed values must use `NEXT_PUBLIC_`. Never put service role keys, Stripe secrets, Resend
keys, or AI provider keys in browser-exposed variables.

Required app variables:

```text
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_ENV=local
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

Required server and Edge Function variables:

```text
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_DB_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
POSTHOG_PROJECT_API_KEY=
OPENAI_API_KEY=
REPLICATE_API_TOKEN=
STABILITY_API_KEY=
AI_DEFAULT_TEXT_MODEL=
AI_DEFAULT_IMAGE_MODEL=
```

Get local Supabase values after the stack starts:

```bash
npm run supabase:start
npm run supabase:status
```

Copy the local API URL, anon key, and service role key into `.env.local` and
`supabase/.env.local`. Keep both local files uncommitted.

## Local Supabase Setup

Start Supabase:

```bash
npm run supabase:start
```

Rebuild the local database from migrations and seed data:

```bash
npm run supabase:reset
```

Open local Supabase Studio using the Studio URL printed by:

```bash
npm run supabase:status
```

The initial migration configures a private `generated-images` storage bucket with authenticated
owner policies. `supabase/seed.sql` also upserts the same bucket so local resets keep storage
configuration available.

Generate TypeScript database types after schema changes:

```bash
npm run supabase:types
```

When creating new migrations, use the CLI so filenames are generated consistently:

```bash
npm run supabase:migration:new create_tarot_core_schema
```

Then edit the generated SQL file under `supabase/migrations`.

## Edge Functions Workflow

Serve functions locally:

```bash
npm run supabase:functions:serve
```

The function runtime reads secrets from `supabase/.env.local`. Test the placeholder function:

```bash
curl -i --request POST \
  --url http://127.0.0.1:54321/functions/v1/generate-style-bible \
  --header "Authorization: Bearer <local-anon-or-user-jwt>" \
  --header "Content-Type: application/json" \
  --data '{"deckId":"local-dev","concept":"Art nouveau celestial tarot"}'
```

Develop shared helpers under `supabase/functions/_shared`. Provider-specific AI adapters, Stripe
clients, Resend senders, and PostHog server capture stay in Edge Functions so secrets never reach
the React bundle.

Deploy a function after linking the target Supabase project:

```bash
npm run supabase:functions:deploy -- generate-style-bible
```

Set function secrets from `supabase/.env.local`:

```bash
npm run supabase:secrets:set
```

## Local File Storage

Generated assets use the private `generated-images` bucket. Recommended object paths:

```text
generated-images/{userId}/{deckId}/cards/{cardId}/{imageId}.png
generated-images/{userId}/{deckId}/cards/{cardId}/{imageId}-thumb.webp
generated-images/{userId}/{deckId}/style/{styleBibleId}/{imageId}.png
generated-images/{userId}/{deckId}/exports/{exportId}.pdf
```

The frontend should request signed URLs or use storage policies with authenticated user ownership.
Edge Functions should upload provider outputs, write image metadata rows, and update card/job state
in one orchestration path.

## React Debugging

Start the frontend:

```bash
npm run dev
```

Debug options:

- Use VS Code launch target `Next.js: debug server`.
- Use browser devtools for React component state and network requests.
- Use Supabase Studio to inspect auth users, storage objects, and table rows.
- Use `npm run typecheck`, `npm run lint`, and `npm run test:watch` while iterating.

For Vercel-like local behavior:

```bash
npm run dev:vercel
```

Use this when validating Vercel env behavior, redirects, headers, and deployment runtime
assumptions.

## Edge Function Debugging

Start local functions:

```bash
npm run supabase:functions:serve
```

Debug options:

- Use VS Code launch target `Supabase Edge Functions`.
- Add temporary `console.info` statements; they print in the function terminal.
- Use Supabase Studio and `generation_jobs` rows once the core schema exists to verify durable
  status transitions.
- Keep provider calls behind adapter functions so AI, Stripe, Resend, and PostHog failures can be
  isolated with mocked responses during local testing.

If function auth fails locally, confirm the request includes a valid user JWT or local anon key and
that `supabase/.env.local` contains the current local service role key from `supabase status`.

## Vercel Environment Management

Link the repo:

```bash
npm run vercel:link
```

For deterministic team setup:

```bash
vercel link --yes --project tarot-designer --scope <team-or-user-slug>
```

Pull development variables:

```bash
npm run vercel:env:pull
```

Vercel environment strategy:

- Development: local Supabase project, test Stripe keys, dev PostHog project, low-cost AI models.
- Preview/staging: staging Supabase project, Stripe test mode, staging PostHog project, AI quotas.
- Production: production Supabase project, Stripe live mode, production PostHog project, production
  Resend sender/domain, production AI keys.

Vercel stores secrets in project environment variables scoped to Development, Preview, and
Production. Do not commit real secrets to `.env`, `.env.development`, or `.env.production`.

## Connecting Supabase Staging and Production

Create separate Supabase projects:

- `tarot-designer-staging`
- `tarot-designer-production`

Link a project when working against a remote environment:

```bash
supabase link --project-ref <project-ref>
```

Push migrations to the linked project after review:

```bash
npm run supabase:db:push
```

Set Edge Function secrets per environment:

```bash
supabase secrets set --project-ref <project-ref> --env-file supabase/.env.staging
supabase secrets set --project-ref <project-ref> --env-file supabase/.env.production
```

Deploy functions per environment:

```bash
supabase functions deploy generate-style-bible --project-ref <project-ref>
```

Keep separate local files:

```text
.env.local
.env.staging.local
.env.production.local
supabase/.env.local
supabase/.env.staging
supabase/.env.production
```

The `.local`, `.staging`, and `.production` secret files should remain uncommitted.

## Verification Checklist

Run this before opening a PR:

```bash
npm run typecheck
npm run lint
npm run format
npm run test
npm run build
```

For Supabase changes:

```bash
npm run supabase:reset
npm run supabase:types
npm run supabase:functions:serve
```

Confirm the local generated image bucket exists in Supabase Studio and the placeholder
`generate-style-bible` function responds before building the full AI orchestration pipeline.
