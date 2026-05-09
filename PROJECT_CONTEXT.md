# TarotDesigner Project Context

Use this file as the baseline context for every AI coding session on TarotDesigner.

## Product Vision

TarotDesigner is a premium AI-assisted creative tool for designing complete tarot and oracle decks.
The product helps users move from a raw creative concept to a coherent, exportable deck through an
AI-orchestrated pipeline: concept intake, style bible generation, card concept development, prompt
engineering, image generation, quality evaluation, workspace review, iterative refinement, and deck
export.

The product should feel like a serious creative studio rather than a novelty generator. It serves
creative professionals, illustrators, brand designers, spiritual entrepreneurs, tarot readers,
coaches, educators, and independent creators who want visually consistent decks for products,
client work, communities, or personal brands.

Positioning: premium creative workflow software with cinematic polish, reliable project management,
and transparent AI orchestration. The user should feel in control of a structured creative process,
not trapped in a random prompt box.

## Tech Stack

- Frontend: React with TypeScript, organized into modular components, pages, hooks, and utilities.
- Backend: Supabase Postgres, Auth, Storage, Realtime, and Edge Functions.
- Edge orchestration: Supabase Edge Functions for AI coordination, Stripe webhooks, Resend sends,
  privileged database updates, and file storage workflows.
- Deployment: Vercel for frontend hosting and deployment workflows.
- Authentication: Supabase Auth.
- Payments: Stripe Billing subscriptions and credit/entitlement management.
- Notifications: Resend transactional email.
- Analytics: PostHog client and server-side event tracking.
- AI services: External text, image, and vision/quality-evaluation providers behind adapter
  interfaces.

## Design System Direction

TarotDesigner is dark-mode-first and should feel cinematic, editorial, and premium.

Core styling:

- Primary color: `#4B3F72`.
- Headings: Cormorant Garamond.
- Body text and UI text: Inter.
- Visual mood: dark studio surfaces, luminous details, restrained mystical cues, high contrast,
  refined spacing, and glassmorphism accents.
- UI composition: tool-first workspace layouts, clear panels, direct controls, and dense but elegant
  project views.
- Avoid generic SaaS gradients, playful novelty tarot styling, cluttered decorative elements, and
  marketing-page composition inside the product workspace.

Interaction patterns:

- Use clear multi-step flows for generation.
- Show durable job progress and recoverable error states.
- Keep card variants, style versions, and export status visible.
- Make generated images the visual focus while keeping editing controls close and predictable.

## Core User Flow

```text
Concept input
  -> Style Bible generation
  -> Card concept creation
  -> Prompt engineering
  -> AI image generation
  -> Quality evaluation
  -> Workspace review
  -> Iterative refinement
  -> Deck export
```

Detailed flow:

1. User signs in with Supabase Auth.
2. User creates a deck from concept, audience, tone, deck type, and visual references.
3. Supabase stores the deck and initial card records.
4. Edge Function generates a Style Bible from the concept.
5. Style Bible defines visual language, palette, symbolism, composition rules, typography direction,
   prompt prefix, and negative prompt.
6. Edge Function creates card-level concepts and prompts using tarot metadata plus the active Style
   Bible.
7. Edge Function calls the selected AI image provider.
8. Generated images are written to Supabase Storage.
9. Image metadata, job status, provider/model data, cost data, and quality review data are persisted
   in Postgres.
10. Supabase Realtime subscriptions update the React workspace.
11. User reviews cards, selects variants, edits prompts/style rules, and regenerates.
12. User exports the deck as ZIP, PDF, high-resolution images, or future marketplace-ready assets.

## Core Entities

- Users: Supabase Auth users plus `profiles` rows for plan, billing, and product metadata.
- Decks: User-owned creative projects containing concept, deck settings, status, and cover image.
- Cards: Tarot or oracle card records with meanings, prompt state, status, and selected image.
- StyleBibles: Versioned creative direction for consistent deck generation.
- GenerationJobs: Durable records for AI, export, quality evaluation, and batch workflows.
- Images: Metadata for generated, uploaded, selected, rejected, and exported assets.

## Technical Patterns

Database-driven workflows:

- Persist every long-running operation as a `GenerationJob`.
- Treat job status as the source of truth for progress, retries, failures, and UI recovery.
- Store prompt inputs, prompt outputs, provider, model, cost, and error metadata for auditability.
- Preserve image variants and style bible versions instead of overwriting history.

Realtime UI:

- Use Supabase Realtime subscriptions for deck-scoped updates to cards, images, style bibles, and
  generation jobs.
- Keep realtime events as UI synchronization, while the database remains the durable source of
  truth.
- The workspace should recover correctly after refresh by reading current database state.

Edge Functions:

- Use Edge Functions for AI orchestration, provider calls, Stripe webhooks, Resend notifications,
  privileged database writes, and storage uploads.
- Validate user identity and entitlements before paid AI calls.
- Keep all service role keys and provider secrets server-side.
- Make functions idempotent where webhooks, retries, exports, or generation queue dispatch are
  involved.

React architecture:

- `src/components`: presentation and workflow components.
- `src/pages`: route-level composition and guarded pages.
- `src/hooks`: Supabase queries, mutations, realtime subscriptions, and workflow state.
- `src/utils`: browser-safe clients, validators, storage path helpers, analytics wrappers, and
  Edge Function callers.
- `types`: shared contracts for entities, API payloads, billing, generation, and integrations.

Supabase architecture:

- `supabase/migrations`: schema, RLS, indexes, storage policies, realtime publications, and
  triggers.
- `supabase/functions`: AI, billing, notification, export, and queue orchestration.
- `supabase/functions/_shared`: shared auth, CORS, database, AI provider, Stripe, Resend, PostHog,
  and storage helpers.
- `supabase/seed.sql`: local development seed data and storage bucket setup.

## Integration Guidance

Stripe:

- Stripe owns subscription lifecycle and billing state.
- Supabase profiles and entitlement tables mirror only the product access state needed by the app.
- Stripe webhooks must verify signatures and be idempotent.
- Generation functions must check subscription or credit entitlements before paid provider calls.

Resend:

- Use for transactional lifecycle emails: generation completed, generation failed, export ready,
  payment failed, subscription updates, collaboration invites, and marketplace status changes.
- Sends should originate from Edge Functions or trusted server code.

PostHog:

- Track product funnel events: signup, deck created, style bible generated, first card generated,
  regeneration requested, deck exported, deck shared, and deck completed.
- Avoid raw prompt content, secrets, and sensitive personal notes in analytics payloads.
- Distinguish local, staging, preview, and production environments.

AI providers:

- Use provider adapters rather than hard-coding one model throughout the app.
- Text models handle concept expansion, style bible creation, prompt synthesis, feedback
  summarization, and quality critique.
- Image models generate card artwork, card backs, borders, and variants.
- Vision or multimodal models can evaluate image quality against prompts and style bible rules.

## Implementation Priorities

MVP:

- Supabase Auth.
- Deck wizard.
- Basic Style Bible generation.
- Single-card generation with one AI model.
- Simple workspace.
- Basic Stripe subscription gate.
- ZIP export.

Version 1:

- Advanced card and style bible editing.
- Multi-model generation.
- Quality evaluation.
- Iterative regeneration.
- Deck dashboard and library.
- PDF and high-resolution exports.
- Resend notifications.

Version 2:

- Collaboration and deck sharing.
- Marketplace preview.
- Advanced style customization.
- Batch card operations.
- PostHog analytics dashboards.
- Performance and mobile responsiveness improvements.

## Security and Quality Rules

- Enable RLS on every exposed Supabase table.
- Keep service role keys out of frontend code.
- Scope storage paths by user, deck, card, and asset id.
- Never overwrite generated image history; create new variants.
- Use signed URLs or authenticated storage policies for private assets.
- Treat Stripe webhooks, export jobs, and AI generation jobs as retryable and idempotent.
- Keep UI states explicit: queued, running, succeeded, failed, canceled, needs review, approved.
- Do not let failed provider calls leave cards or jobs stuck in running states.

## Official Documentation References

- Supabase Edge Functions: [https://supabase.com/docs/guides/functions](https://supabase.com/docs/guides/functions)
- Stripe Billing subscriptions: [https://docs.stripe.com/billing/subscriptions/overview](https://docs.stripe.com/billing/subscriptions/overview)
- Vercel Functions: [https://vercel.com/docs/functions/serverless-functions](https://vercel.com/docs/functions/serverless-functions)

Implementation should follow these documentation sources for function runtime behavior, local
development workflows, webhook handling, subscriptions, deployment constraints, and environment
configuration.
