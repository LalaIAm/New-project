# TarotDesigner Local Development Setup

This guide sets up TarotDesigner for React/Next.js development, local Supabase services,
Supabase Edge Functions, Vercel previews, and third-party integrations.

## Requirements

- Node.js `20.11.1` or newer, below Node `23`. The repo includes `.nvmrc` and
  `.node-version`.
- npm `10+`. Yarn can be used for installs, but the committed scripts use npm-compatible
  commands.
- Docker Desktop, Rancher Desktop, Podman, or another Docker-compatible runtime for the local
  Supabase stack.
- Supabase CLI. The official Supabase docs currently recommend running it with `npx`, `bunx`, or
  installing it as a project dev dependency. Global npm installs are not supported by Supabase.
- Vercel CLI for project linking, environment pulls, local Vercel runtime checks, and deployments.
- Optional but recommended: Deno CLI and the VS Code Deno extension for Edge Function language
  support.

Verified references:

- Supabase local development requires a Docker-compatible container runtime and starts with
  `supabase init` then `supabase start`.
- Supabase CLI via npm/npx requires Node.js 20 or later.
- Supabase Edge Functions run TypeScript on Deno and can be served locally with the Supabase CLI.
- Vercel environment variables should be pulled with `vercel env pull .env.local`, and only
  `NEXT_PUBLIC_*` variables are exposed to the browser.

## Install Dependencies

```bash
nvm use
npm install
```

Yarn alternative:

```bash
corepack enable
yarn install
```

The current `package.json` includes project scripts for Next.js, Vitest, Supabase, and Vercel. If
you change dependencies, refresh `package-lock.json` with `npm install`.

## Environment Files

Copy the templates:

```bash
cp .env.example .env.local
cp supabase/.env.example supabase/.env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
Copy-Item supabase/.env.example supabase/.env.local
```

Frontend variables in `.env.local`:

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

Server-only variables in `.env.local` or Supabase function secrets:

```text
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_DB_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_PRO_MONTHLY=
STRIPE_PRICE_CREDIT_PACK=
OPENAI_API_KEY=
REPLICATE_API_TOKEN=
STABILITY_API_KEY=
AI_DEFAULT_TEXT_MODEL=
AI_DEFAULT_IMAGE_MODEL=
RESEND_API_KEY=
RESEND_FROM_EMAIL=TarotDesigner <notifications@example.com>
POSTHOG_PROJECT_API_KEY=
```

Do not put Stripe secret keys, Supabase service role keys, Resend keys, or AI provider keys in
`NEXT_PUBLIC_*` variables.

## Local Supabase Setup

Start Docker first, then run:

```bash
npm run supabase:start
npm run supabase:status
```

Use the `supabase status` output to fill:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, if your project uses publishable keys
- `SUPABASE_SERVICE_ROLE_KEY`

Apply migrations and seed local storage configuration:

```bash
npm run supabase:reset
```

This resets the local database, applies files in `supabase/migrations`, and runs
`supabase/seed.sql`.

Local Supabase services:

- API: `http://127.0.0.1:54321`
- Database: `postgresql://postgres:postgres@127.0.0.1:54322/postgres`
- Studio: `http://127.0.0.1:54323`
- Inbucket email viewer: `http://127.0.0.1:54324`

## Local Storage

The migration `supabase/migrations/000001_storage_setup.sql` creates a private
`generated-images` bucket with image/PDF MIME allow-listing and owner-scoped object policies.

Generated assets should use owner-scoped paths:

```text
generated-images/{userId}/{deckId}/cards/{cardId}/{imageId}.png
generated-images/{userId}/{deckId}/cards/{cardId}/{imageId}-thumb.webp
generated-images/{userId}/{deckId}/style/{styleBibleId}/{imageId}.png
generated-images/{userId}/{deckId}/exports/{exportId}.pdf
```

Frontend code should read private files through signed URLs. Edge Functions can use the service role
for server-side uploads after validating the user JWT and entitlement.

## Database Migrations

Create migrations with the CLI so filenames are consistent:

```bash
npm run supabase:migration:new create_core_tarot_schema
```

Apply local migrations:

```bash
npm run supabase:migration:up
```

Reset local state:

```bash
npm run supabase:reset
```

Generate TypeScript database types:

```bash
npm run supabase:types
```

Keep generated database types in `types/database.types.ts` and hand-authored domain types in
`types/entities.ts`, `types/api.ts`, and `types/generation.ts`.

## Edge Functions Workflow

Function code lives in `supabase/functions`. Shared helpers live in `supabase/functions/_shared`.

Prepare function secrets:

```bash
cp supabase/.env.example supabase/.env.local
```

Serve functions locally:

```bash
npm run supabase:functions:serve
```

Invoke the placeholder style bible function:

```bash
curl -i --request POST \
  --url http://127.0.0.1:54321/functions/v1/generate-style-bible \
  --header "Authorization: Bearer <local-anon-or-user-jwt>" \
  --header "Content-Type: application/json" \
  --data "{\"deckId\":\"demo\",\"concept\":\"Art nouveau celestial tarot\"}"
```

Deploy one function:

```bash
supabase functions deploy generate-style-bible
```

Deploy all functions:

```bash
npm run supabase:functions:deploy
```

Set secrets on the linked Supabase project:

```bash
npm run supabase:secrets:set
```

## React Development

Run the app:

```bash
npm run dev
```

Run with Vercel's local runtime:

```bash
npm run dev:vercel
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run format
npm run test
```

Formatting and lint rules are intentionally strict about type imports and color literals so the
premium creative tool UI stays token-driven instead of drifting into one-off styling.

## Debugging

### React and Next.js

- Use the VS Code launch config `Next.js: debug server`.
- Check browser console for Supabase auth/session issues.
- Check terminal logs for server component, API route, and middleware failures.
- Run `npm run typecheck` when Supabase generated types or shared entities change.

### Supabase Edge Functions

- Use the VS Code launch config `Supabase Edge Functions`.
- Add `console.info`, `console.warn`, and `console.error` inside functions; the local runtime prints
  these logs in the serving terminal.
- Verify local secrets with `supabase/.env.local`.
- Use `npm run supabase:status` to confirm local service URLs and keys.
- Install Deno locally for editor diagnostics, then run from `supabase/functions`:

```bash
deno task check
deno task lint
deno task fmt
```

### Stripe Webhooks

Use the Stripe CLI in local development:

```bash
stripe listen --forward-to http://127.0.0.1:54321/functions/v1/stripe-webhook
```

Copy the printed webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

### PostHog

- Use `NEXT_PUBLIC_POSTHOG_KEY` for browser events.
- Use `POSTHOG_PROJECT_API_KEY` only in server or Edge Function contexts.
- Avoid sending raw tarot prompts or generated image URLs unless product analytics explicitly needs
  them.

## Staging and Production Supabase

Link a Supabase project:

```bash
supabase login
supabase link --project-ref <project-ref>
```

Pull remote schema into a migration when adopting an existing project:

```bash
supabase db pull remote_baseline
```

Deploy database changes:

```bash
npm run supabase:db:push
```

Set environment-specific function secrets:

```bash
supabase secrets set --project-ref <staging-project-ref> --env-file supabase/.env.staging
supabase secrets set --project-ref <production-project-ref> --env-file supabase/.env.production
```

Recommended project separation:

- Local: Supabase CLI stack.
- Staging: separate Supabase project, preview Stripe mode keys, test AI keys/quotas.
- Production: separate Supabase project, live Stripe keys, production PostHog project, production
  Resend domain.

Never point Vercel preview deployments at production Supabase unless the deployment is explicitly
approved for production data.

## Vercel Environment Management

Link the project:

```bash
npm run vercel:link
```

Pull development variables:

```bash
npm run vercel:env:pull
```

Pull production variables for local production checks:

```bash
vercel env pull .env.production.local --environment=production
```

Add variables by environment:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL development preview production
vercel env add STRIPE_SECRET_KEY preview production --sensitive
vercel env add OPENAI_API_KEY preview production --sensitive
```

Build and deploy:

```bash
npm run vercel:build
npm run vercel:deploy
```

For production:

```bash
vercel build --prod
vercel deploy --prebuilt --prod
```

## Environment Matrix

| Service | Local | Staging | Production |
| --- | --- | --- | --- |
| Supabase | CLI stack | Staging project | Production project |
| Stripe | Test keys, local webhook secret | Test keys | Live keys |
| AI providers | Dev keys or low quota keys | Staging quota/project | Production quota/project |
| PostHog | Dev project or disabled | Staging project | Production project |
| Resend | Test sender/domain | Verified staging sender | Verified production domain |
| Vercel | `vercel dev` or `next dev` | Preview deployment | Production deployment |

## Common Recovery Commands

```bash
npm run supabase:status
npm run supabase:stop
npm run supabase:start
npm run supabase:reset
vercel env pull .env.local --yes
npm run typecheck
```

If Supabase local services fail to start, confirm Docker is running and inspect the Supabase CLI
output before retrying. If environment values change in Vercel, re-run `vercel env pull` because it
overwrites `.env.local`.
