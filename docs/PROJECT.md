# PROJECT.md — JourneyOS

## One-liner
An AI-native platform where one operator spins up viral **product journeys**
— AI-generated products, funnels, newsletters, memberships and mini-apps —
with payments, leads and referrals built in, and journeys that cross-sell
each other so the audience compounds.

## The core concept: product journey
```
viral lead magnet → funnel → purchase → email nurture
→ membership upsell → cross-sell into the NEXT journey
```
Journeys compound: each grows the pool the next launches into. Virality is a
property of every artifact (pages, emails, receipts, mini-app outputs), not a
bolt-on feature. Prime directive: every lead and buyer gets a share code
automatically; milestones pay rewards without manual work.

## Users
- **Now:** one operator (the founder). No multi-user auth until Phase 9.
- **Later:** paying operators (multi-tenant SaaS). Schema already carries a
  `workspace` column for this.

## Constraints & context
- Solo founder, EU-based, audience under 500 → cold-start strategy required.
- No business entity yet → merchant-of-record path recommended; Stripe test
  mode until resolved (professional advice required before live payments).
- AI ships fully: journeys auto-publish after automated checks, with an
  audit log and one-click rollback. Live-payment enablement stays manual
  (R17). AI-generated code/content gets IP review before commercial use.

## What already exists (V1, shipped)
Next.js 14 + Supabase + Stripe + Resend app: landing with ?ref attribution,
opt-in + welcome email + share ticket, day-2/day-4 cron sequence, sales page,
checkout, webhook fulfillment, owner share ticket, automatic milestone
rewards at 3 sign-ups, admin dashboard. Design system: "transit" identity
(journey lines, boarding-pass tickets; Bricolage Grotesque / IBM Plex).

## Success criteria (12 weeks)
1. Journey #1 live with real payments (via MoR or entity+Stripe).
2. ≥30% of new leads arrive via ref links (viral share working from cold).
3. Journey #2 launched ≥50% via in-app AI generation (not hand-edited files).
4. First cross-sell purchase (J1 buyer → J2).

## Non-goals (until data demands them)
Community feeds, cohorts, cash affiliate payouts, free-form drag-and-drop
page building, mobile apps.

## Visual spec
`wireframes/wireframes.html` — 22 annotated screens (v2): 7 visitor pages, 11 operator app screens, 3 sell-access SaaS screens, 1 system architecture. Treat as the UI contract;
builder notes on each screen are requirements, not suggestions.
`design/app-design.html` — the hi-fi visual skin (8 production-fidelity
screens). Wireframes govern structure and coverage; the design file governs
look: tokens, type (Bricolage Grotesque / Instrument Sans / IBM Plex Mono),
light marketing surfaces, dark operator app, ticket + route-map components.
`demo/interactive-demo.html` — the clickable prototype: full buyer flow
(landing → opt-in → sales → checkout w/ bump → 1-tap upsell → success →
member area) and full admin app (dashboard, journeys, AI builder with
simulated auto-publish + rollback, block page builder, funnel with live
toggles and A/B lock, audience CRM, automations, newsletter, cross-sell
rules, money, settings). Admin state drives the buyer flow — treat every
interaction in the demo as expected behavior, not decoration.
