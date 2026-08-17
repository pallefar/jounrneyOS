# ROADMAP.md — phases sized for GSD (plan → execute in fresh context → verify)

Each phase is independently shippable with checkable "Done means" criteria —
use them as GSD's verification targets. Order matters; don't skip.

## Phase 0 — Deploy & verify V1 (no new code)
Goal: existing V1 live on Vercel, full journey proven twice in Stripe test mode.
Done means: Supabase schema applied; env vars set (placeholders replaced
locally, never committed); `/?ref=TEST1` → opt-in → welcome email received;
test purchase → delivery email + owner ticket; `/admin` shows lead, sale,
and TEST1 on leaderboard; cron endpoint returns 200 with CRON_SECRET.

## Phase 1 — Journeys: file → database
Goal: journey configs live in a `journeys` table; pages render from DB.
Done means: existing J1 migrated; `/admin/journeys` lists, creates, edits,
publishes/unpublishes; unknown slugs 404; zero visual regression on J1 pages.

## Phase 2 — AI journey generator
Goal: `/admin/new-journey`: niche + optional example URL or screenshot →
Anthropic API → complete JourneyConfig (copy, emails, price, viral reward)
→ AUTO-PUBLISHES after automated checks pass (required blocks present,
links valid, price inside band). Style-transfer only from examples:
structure and density, never their copy.
Done means: J2 (Ecommerce) generated and LIVE in-app in <10 min with zero
manual steps; audit log records the publish; one-click rollback restores
the previous state; a failing check blocks publish with a plain reason.

## Phase 3 — Block pages + AI rewrite
Goal: pages become ordered blocks (hero, journey-line, bullets, proof,
ticket, CTA, FAQ); per-block "AI rewrite" with tone presets; add/remove/
reorder blocks. No free-form drag-and-drop.
Done means: J1 pages reproduced as blocks pixel-close; a block rewrite
round-trips through the API and saves; blocks reorder without layout breaks.

## Phase 4 — Funnel graph + analytics
Goal: per-journey funnel view (optin → sales → checkout → thanks) with
per-step counts and conversion; event tracking table; AND (Intake 002)
order bump at checkout, post-purchase 1-click upsell page, and A/B
variants per block — shipping day one, not slots.
Done means: funnel numbers match manual SQL and events are append-only;
a bump attaches to the checkout session and fulfills with the main
product; the upsell charges with one tap post-purchase, no card re-entry;
A/B splits 50/50, records per-variant conversion, founder locks a winner.

## Phase 5 — Flagship newsletter (free, top-of-funnel)
Goal: one newsletter across all journeys: subscribe block on all pages,
issue composer with AI draft in house voice, broadcast via Resend, archive
pages, every issue footer carries the reader's share link.
Done means: an issue drafts, edits, sends to a test list, renders on an
archive URL; new subscriber gets share code; unsubscribe works.

## Phase 6 — Membership + first mini-app
Goal: magic-link access for buyers; member area = content vault + mini-apps.
Ship mini-apps ×3 (Intake 002): **Launch-Post Generator**, **Niche Profit
Calculator**, **AI Product Outliner** — every output ends with the member's
ref link (shareable-output loop).
Done means: buyer signs in via emailed link; vault gates on purchase; all
three apps produce ref-linked outputs; copy-to-clipboard works on each.

## Phase 7 — Cross-sell engine + journey map
Goal: rules like "bought J1 → day-7 email + success-page slot offers J2";
admin journey map showing journeys as nodes with cross-sell routes and
revenue per route (wireframe screen 01).
Done means: a J1 test buyer receives the J2 offer on schedule; map numbers
match DB; routes editable in admin.

## Phase 8 — Real money + affiliates
Goal: merchant-of-record integration (Paddle or Lemon Squeezy) behind the
same fulfillment webhook; affiliate ledger: flat % on first sale, payout
export CSV. Human review gate before enabling live mode.
Done means: sandbox MoR purchase fulfills identically to Stripe test;
ledger accrues correct %; export matches ledger. Live switch is a manual,
documented step — never automated.

## Phase 9 — Multi-tenant (sell access)
Goal: auth + workspaces (`workspace` column becomes tenant key), operator
onboarding = "AI builds your first journey in 10 minutes", per-workspace
domains, subscription billing for operators.
Done means: two isolated workspaces cannot see each other's data (tested);
new operator reaches a published journey in one session.

## Standing guardrails (every phase)
Secrets in env only; AI auto-publishes content only after automated checks
(rollback always available) — enabling live payments stays manual; no
dark-pattern virality (reward, never trick); tax/entity questions go to a
qualified professional.
