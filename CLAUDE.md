# CLAUDE.md — JourneyOS

@START-HERE.md

## What this repo is
An AI-native platform where one operator launches viral **product journeys**
(AI-generated products + funnels + emails + memberships) that cross-sell each
other. V1 code is complete and committed; nothing has run in CI yet. Your
first job is **ROADMAP Phase 0: deploy and verify** — never skip phases.

## Read in this order before writing any code
1. `docs/DECISIONS.md` — every product decision, locked by the founder
2. `docs/ROADMAP.md` — Phases 0–9; each phase's "Done means" list is the
   verification target (GSD-style: plan → execute fresh → verify)
3. `docs/REQUIREMENTS.md` — R1–R20, referenced everywhere
4. `wireframes/wireframes.html` — STRUCTURE contract (22 screens, Q# tags =
   decision provenance; builder notes are requirements)
5. `design/app-design.html` — LOOK contract (tokens, type, light buyer
   surfaces / dark admin; do not invent a new visual system)
6. `demo/interactive-demo.html` — BEHAVIOR contract. Open it in a browser and
   click through both modes. Every interaction is spec, especially: admin
   block edits republish the buyer sales page; funnel toggles add/remove the
   buyer's bump and 1-tap upsell; A/B lock swaps the live hero.

## Build & run
```
npm install
cp .env.example .env.local   # fill placeholders locally — see README
npm run dev
```
Real keys live in `.env.local` / Vercel env ONLY. Never write a key into
code, docs, commits, or chat. If one leaks, say so and instruct rotation.

## Non-negotiable rules (founder-locked; source: DECISIONS + REQUIREMENTS)
- **Auto-publish is the philosophy**: AI-generated journeys go live after
  automated checks pass (required blocks, valid links, price in band), with
  an audit log entry and one-click rollback. No mandatory human approve gate
  for content (R3, R20).
- **The one manual gate that never moves**: enabling live payments (R17).
  Never automate it, never weaken the review modal, and keep merchant-of-
  record as the recommended live rail until an entity exists.
- Every lead AND every buyer is auto-issued a share code; the Share-Ticket
  block is non-removable on sales/thanks/success pages (R8).
- Pages are ordered blocks with per-block AI rewrite. No free-form
  drag-and-drop, ever (R5).
- Example ingestion (URL/screenshot) copies structure and density only.
  Reproducing source text is a hard failure (R7).
- Mini-app outputs always embed the owner's ref link (R10). Order bump,
  1-click upsell, and A/B ship as core funnel features, not slots (R6).
- Every table carries `workspace` (default 'me') for future multi-tenant (R18).
- All numbers in design/demo are SAMPLE targets, not results — never present
  them as real performance.

## Working style
This repo is pre-shaped for **Open GSD** (github.com/open-gsd/
get-shit-done-redux). Adopt `docs/ROADMAP.md` phases verbatim — do not invent
new phases or reorder them. Small atomic commits per task. When a check or
test fails, fix forward or roll back; never delete the audit trail.

## When sources conflict, precedence is
`docs/DECISIONS.md` → `docs/REQUIREMENTS.md` → `docs/ROADMAP.md` →
`demo/` (behavior) → `design/` (look) → `wireframes/` (structure) → README.

## Do not
- Skip Phase 0 or ship features before the V1 journey is verified twice in
  Stripe test mode
- Add community feeds/cohorts (explicitly deferred), redesign the visual
  tokens, or add dark-pattern share mechanics (reward, never trick)
- Touch anything that would flip payments live, store secrets, or present
  sample metrics as real
