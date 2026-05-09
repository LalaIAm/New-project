# TarotDesigner Delivery Roadmap

This roadmap organizes TarotDesigner into three six-week delivery phases. Each phase has clear
milestones, feature gates, quality gates, and success criteria so scope can be evaluated before
moving forward.

## Roadmap Principles

- Ship one usable workflow per phase before expanding breadth.
- Keep AI generation observable through durable `GenerationJobs`, logs, and user-visible status.
- Protect paid AI usage with authentication, entitlement checks, rate limits, and cost tracking.
- Treat export quality as a product feature, not a final packaging step.
- Promote features only when test users can complete the intended workflow without internal help.

## Phase 1: MVP, Weeks 1-6

**Goal:** Functional end-to-end deck generation for 10 test users.

**Primary user outcome:** A user can sign up, create a deck concept, generate a basic style bible,
generate individual cards with one AI image model, view generated cards, and export the deck as a
ZIP.

### MVP Scope

- Supabase authentication with email/password and magic link.
- Core deck generation wizard.
- Basic Style Bible creation from concept input.
- Single-card generation using one configured AI image model.
- Simple workspace for viewing generated cards.
- Basic Stripe subscription setup.
- Fundamental export workflow as ZIP download.
- Minimal telemetry and operational logging for generation failures.

### Week 1: Foundation

Milestones:

- Confirm repository structure for frontend, Supabase functions, migrations, and shared types.
- Create Supabase schema for `profiles`, `decks`, `cards`, `style_bibles`, `generation_jobs`, and
  `images`.
- Enable RLS for all public tables and storage policies for generated images.
- Configure local, staging, and production environment variable templates.
- Add baseline app shell, auth routes, and protected workspace layout.

Feature gate:

- A developer can run the app locally, start Supabase, apply migrations, sign in, and see a
  protected empty workspace.

Quality gate:

- `typecheck`, `lint`, and database reset pass locally.
- No service role or AI provider key is exposed to the browser bundle.

### Week 2: Deck Wizard

Milestones:

- Build deck creation wizard with concept, deck type, visual direction, audience, and constraints.
- Insert `decks` and initial `cards` rows through RLS-protected Supabase calls.
- Add validation for required concept fields and supported deck sizes.
- Add draft persistence so users can leave and return to the wizard.

Feature gate:

- A signed-in user can create a deck project and see generated placeholder card records in the
  workspace.

Quality gate:

- Wizard form validation covers missing concept, unsupported deck type, and interrupted save.

### Week 3: Basic Style Bible

Milestones:

- Implement `generate-style-bible` Edge Function.
- Create prompt template for visual language, palette, symbolism, composition, and negative prompt.
- Persist `StyleBible` version 1 and link it to the deck.
- Display style bible summary in the workspace.

Feature gate:

- A user can submit a concept and receive a reusable style bible attached to the deck.

Quality gate:

- Failed AI calls create failed `GenerationJobs` with visible retry affordance.
- Prompt inputs and outputs are stored for debugging and auditability.

### Week 4: Single-Card Generation

Milestones:

- Implement `generate-card` Edge Function using one configured image AI provider.
- Compose card prompt from tarot metadata, deck concept, and active style bible.
- Upload generated image to Supabase Storage.
- Insert `images` metadata and update `cards.selected_image_id`.
- Show job progress and completion state in the card workspace.

Feature gate:

- A user can generate one card image and view it in the deck workspace.

Quality gate:

- Storage paths are user/deck/card scoped.
- Failed image generations do not leave cards stuck in `generating`.

### Week 5: Workspace, Billing, and Export

Milestones:

- Build simple card grid workspace with card status, preview image, and selected card detail.
- Add Stripe Checkout for one subscription tier.
- Add entitlement check before paid generation starts.
- Implement ZIP export for generated images and card metadata.
- Add basic account/billing page.

Feature gate:

- A subscribed test user can generate multiple cards and download a ZIP export.

Quality gate:

- Stripe webhook is idempotent.
- ZIP export includes image files and a manifest JSON.

### Week 6: MVP Hardening and Test User Pilot

Milestones:

- Run a 10-user pilot with guided onboarding.
- Fix critical failures in auth, generation, storage, billing, and export.
- Add operational dashboard or SQL views for failed jobs and provider costs.
- Document known MVP limitations.

Feature gate:

- 10 test users can each complete deck creation, style generation, at least one card generation, and
  ZIP export.

Quality gate:

- End-to-end smoke test passes against staging.
- Critical generation errors are recoverable without manual database edits.

### MVP Exit Criteria

- 10 invited users complete end-to-end deck generation.
- At least 80% of pilot users generate a style bible and one card without internal support.
- ZIP export works for every completed test deck.
- Stripe subscription state correctly gates paid AI generation.
- No critical auth, RLS, or storage access issue remains open.

## Phase 2: Version 1, Weeks 7-12

**Goal:** 100 active users creating complete decks.

**Primary user outcome:** A user can manage a full deck library, edit style and card details,
generate variants across multiple AI models, evaluate quality, regenerate iteratively, and export
print-ready assets.

### Version 1 Scope

- Advanced card and style bible editing.
- Multi-model AI generation.
- Quality evaluation and automated review.
- Iterative regeneration workflows.
- Enhanced card management workspace.
- Export to PDF, high-resolution images, and ZIP bundles.
- User dashboard with deck library.
- Resend email notifications.

### Week 7: Deck Library and Dashboard

Milestones:

- Build dashboard with deck library, deck status, last updated, and generation progress.
- Add deck search, sort, and archive.
- Add resume points for incomplete generation jobs.
- Add account-level usage and subscription summary.

Feature gate:

- A user can find, resume, archive, and open any deck from their library.

Quality gate:

- Dashboard queries are indexed and remain fast with at least 100 decks in seed data.

### Week 8: Advanced Style Bible Editing

Milestones:

- Add editable style bible sections for palette, composition rules, visual language, symbolism, and
  negative prompt.
- Add versioning for style bible revisions.
- Allow users to preview style bible impact before applying to future generations.
- Preserve old style bible versions for existing image audit history.

Feature gate:

- A user can revise a style bible and choose whether future cards use the new version.

Quality gate:

- Existing card images remain linked to the style bible version used to generate them.

### Week 9: Advanced Card Editing and Regeneration

Milestones:

- Add card detail editor for name, meanings, prompt, negative prompt, notes, and generation
  constraints.
- Add image variant history.
- Add iterative regeneration based on user feedback.
- Add compare view for current image versus variants.

Feature gate:

- A user can request a card variant, compare outputs, and select the preferred image.

Quality gate:

- Regeneration creates new image records instead of overwriting previous outputs.

### Week 10: Multi-Model Generation and Quality Evaluation

Milestones:

- Add AI provider adapter interface for multiple image models.
- Add model selection policy based on subscription, requested quality, and cost.
- Add automated quality evaluation using text or vision review.
- Store quality scores and review notes on `images` or `generation_jobs`.

Feature gate:

- A user can generate variants using at least two model options, with a visible quality signal.

Quality gate:

- Provider failures degrade gracefully and are visible in job history.
- Cost tracking records provider, model, duration, and estimated spend.

### Week 11: Export Expansion and Notifications

Milestones:

- Add PDF export for card sheets or deck review.
- Add high-resolution image export.
- Add export job tracking for long-running exports.
- Add Resend notifications for completed generation, failed generation, and export readiness.
- Add email preference controls.

Feature gate:

- A user can request a PDF or high-res export and receive notification when it is ready.

Quality gate:

- Export jobs are idempotent and retryable.
- Notification sends are deduplicated.

### Week 12: V1 Launch Hardening

Milestones:

- Run broader beta with 100 active users.
- Improve onboarding from pilot feedback.
- Add error-state copy for common AI, billing, and export failures.
- Review RLS, storage policies, Stripe webhooks, and function secrets.
- Add support runbook for failed generation and billing issues.

Feature gate:

- 100 active users can create, edit, regenerate, manage, and export complete decks in staging or
  production.

Quality gate:

- No known P0/P1 issues in auth, billing, generation, or exports.
- Export success rate is at least 95% for decks under supported size limits.

### Version 1 Exit Criteria

- 100 active users have created at least one deck.
- At least 40 complete decks are generated and exported.
- Multi-model generation is available and cost-tracked.
- Regeneration workflow preserves history and selected outputs.
- Resend notifications are active for generation and export lifecycle events.

## Phase 3: Version 2, Weeks 13-18

**Goal:** 500 registered users with 50% deck completion rate.

**Primary user outcome:** Users can collaborate, share deck previews, apply advanced style controls,
perform batch edits, use the app comfortably on mobile, and move toward marketplace participation.

### Version 2 Scope

- Collaborative deck sharing.
- Marketplace preview features.
- Advanced style customization.
- Batch operations for card editing.
- PostHog analytics integration.
- Performance optimizations.
- Mobile responsiveness improvements.

### Week 13: Collaboration Foundation

Milestones:

- Add `deck_collaborators` schema with owner, editor, and viewer roles.
- Add invite links or direct email invites.
- Add shared deck access policies.
- Add activity events for collaboration actions.

Feature gate:

- A deck owner can invite another user to view or edit a deck.

Quality gate:

- RLS prevents collaborators from accessing decks they were not invited to.

### Week 14: Sharing and Marketplace Preview

Milestones:

- Add read-only public or private deck preview pages.
- Add marketplace readiness fields: title, description, cover image, tags, sample cards, license
  posture, and pricing intent.
- Add preview visibility controls.
- Add share analytics events.

Feature gate:

- A user can create a shareable deck preview without exposing private generation history.

Quality gate:

- Preview pages do not expose private storage URLs or unapproved card variants.

### Week 15: Advanced Style Customization

Milestones:

- Add advanced controls for palette locking, border systems, typography direction, symbolism
  intensity, composition templates, and reference images.
- Add style presets and duplicate style bible workflow.
- Add before/after comparison for style revisions.

Feature gate:

- A user can apply advanced style changes and generate cards against the revised style controls.

Quality gate:

- Style updates remain versioned and do not mutate historical generation records.

### Week 16: Batch Operations

Milestones:

- Add multi-select card grid.
- Add batch prompt adjustment, batch status update, batch regenerate, and batch export actions.
- Add queue controls for rate limiting and cancellation.
- Add batch operation progress UI.

Feature gate:

- A user can select multiple cards and run a batch edit or regeneration job.

Quality gate:

- Batch jobs can be canceled or retried without corrupting individual card state.

### Week 17: Analytics and Performance

Milestones:

- Integrate PostHog client and server-side events.
- Track funnel events for signup, deck creation, style generation, card generation, regeneration,
  export, sharing, and completion.
- Optimize dashboard, workspace, image loading, and realtime subscriptions.
- Add performance budgets for first load, workspace load, and card grid interactions.

Feature gate:

- Product and engineering teams can inspect deck completion funnel and generation drop-off points.

Quality gate:

- Workspace loads within target budget for decks with 78 cards and multiple image variants.

### Week 18: Mobile Polish and V2 Launch

Milestones:

- Improve mobile wizard, card grid, card detail editor, and share preview.
- Add responsive export and batch operation controls.
- Run V2 acceptance testing across desktop, tablet, and mobile breakpoints.
- Finalize launch metrics dashboard and operational runbook.

Feature gate:

- Users can create, review, and share decks on mobile without blocked workflows.

Quality gate:

- No layout overlap or inaccessible primary actions on supported mobile breakpoints.

### Version 2 Exit Criteria

- 500 registered users.
- 50% deck completion rate, measured as users who create a deck and reach approved/exportable card
  state for the supported deck scope.
- Collaboration and preview sharing work without leaking private assets.
- PostHog dashboards show activation, generation success, export success, and completion funnels.
- Workspace performance supports full 78-card decks with variant history.

## Cross-Phase Feature Gates

### Security Gate

- RLS enabled on all exposed tables.
- Storage policies scoped by authenticated ownership or collaboration role.
- Service role keys used only in Edge Functions or trusted server contexts.
- Stripe webhooks verify signatures and are idempotent.
- Public preview pages expose only approved deck/card data.

### AI Reliability Gate

- Every AI request creates or updates a durable `GenerationJob`.
- Failed jobs expose retry paths.
- Provider/model/cost metadata is stored.
- Image outputs are stored as immutable variants.
- Prompt and style bible versions are auditable.

### Billing Gate

- Entitlements checked before paid AI calls.
- Credits or subscription usage is recorded after generation.
- Failed provider calls do not consume final user credits unless explicitly configured.
- Subscription state is synchronized through Stripe webhooks.

### Export Gate

- Export jobs are tracked and retryable.
- ZIP, PDF, and high-res image exports include manifests.
- Exported assets match selected card images, not stale variants.
- Long-running exports notify users when complete.

### Product Analytics Gate

- Analytics events avoid secrets and sensitive prompt content by default.
- Core funnel events are consistent across frontend and Edge Functions.
- User identity is stable after auth.
- Dashboards distinguish local, staging, preview, and production environments.

## Milestone Metrics Summary

| Phase | Timeframe | Primary Capability | Success Metric |
| --- | --- | --- | --- |
| MVP | Weeks 1-6 | End-to-end basic deck generation | 10 test users complete deck creation, style generation, card generation, and ZIP export |
| V1 | Weeks 7-12 | Complete deck management, editing, regeneration, and export | 100 active users creating complete decks |
| V2 | Weeks 13-18 | Collaboration, sharing, analytics, performance, and mobile polish | 500 registered users with 50% deck completion rate |

## Main Risks and Mitigations

- AI cost overruns: Add entitlement checks, model policy, usage ledger, and provider cost tracking
  before opening broad beta.
- Inconsistent visual quality: Introduce style bible versioning, quality evaluation, and variant
  comparison before V1.
- Export complexity: Start with ZIP in MVP, then add PDF and high-res exports as tracked jobs in V1.
- Collaboration security: Implement collaboration through explicit roles and RLS rather than
  client-side filtering.
- Mobile scope creep: Keep mobile responsive improvements in V2 after core generation workflows are
  stable.
