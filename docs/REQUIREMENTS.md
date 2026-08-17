# REQUIREMENTS.md — functional requirements by module (phase in brackets)

## Journeys & products
R1 Journey = config: slug, type, niche, price, copy, emails, viral settings [P1]
R2 Types: pdf_guide (live), prompt_pack [P2], paid_newsletter [P5*], mini_course [P3+]
R3 AI generation from niche and/or example URL/screenshot; auto-publish
   after automated checks; audit log + one-click rollback [P2]
R4 Product generator: niche → outline → chapters → assembled PDF [P2]

## Pages & funnels
R5 Block-based pages; per-block AI rewrite; reorder; no drag-drop [P3]
R6 Funnel graph with per-step conversion; order bump, 1-click upsell and
   A/B variants ship as core [P4]
R7 Example ingestion = structure/style only, never source copy [P2/P3]

## Growth loops
R8 Every lead & buyer auto-issued a share code (live) — never remove
R9 Milestone rewards auto-delivered (live); thresholds configurable [P1]
R10 Shareable outputs: mini-app results embed owner ref link [P6]
R11 Cross-sell rules engine journey→journey; success-page + email slots [P7]

## Newsletter
R12 One flagship, free; subscribe block everywhere; AI-drafted issues in
    house voice; share link in every footer [P5]

## Membership & mini-apps
R13 Magic-link auth for buyers; vault gated by purchase [P6]
R14 Mini-apps ×3 at launch (Launch-Post Gen, Niche Profit Calculator,
    AI Product Outliner): sandboxed React widgets, AI-scaffolded [P6]

## Money
R15 Test mode until entity/MoR resolved; MoR sandbox parity with Stripe [P8]
R16 Affiliate ledger flat % first sale; CSV payout export [P8]
R17 Live-mode switch = manual, human-reviewed, documented [P8]

## Platform
R18 All data carries `workspace`; tenant isolation enforced at query layer [P9]
R19 Admin protected; secrets in env only; placeholders in all examples [all]
R20 AI artifacts auto-publish after automated validation; audit log and
    rollback mandatory; the live-payments switch stays manual (R17) [all]
