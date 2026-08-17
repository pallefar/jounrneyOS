# START HERE — JourneyOS package

One package, four things:
1. `wireframes/wireframes.html` — the demo. Open it in a browser. 22 annotated
   screens: visitor pages, the full operator app, future SaaS screens, and system architecture. Q# tags mark open board questions — veto by screen.
   This is the structural contract for the build. `design/app-design.html`
   is the hi-fi visual skin — structure from wireframes, look from design.
   `demo/interactive-demo.html` is the CLICKABLE prototype — behavior
   contract: what buttons do, how admin toggles change the buyer flow.
2. `docs/` — PROJECT.md (vision), DECISIONS.md (locked board answers),
   ROADMAP.md (GSD-sized phases with verification criteria), REQUIREMENTS.md.
3. The V1 codebase — already-working journey engine (see README.md to deploy).
4. This file — how to run the build with Claude Code + GSD.

## Build with Claude Code + GSD

GSD ("Get Shit Done") is a spec-driven system for Claude Code: it discusses,
writes atomic plans, executes each in a fresh context, and verifies. Since
May 2026 the maintained build lives under **Open GSD** —
github.com/open-gsd/get-shit-done-redux (opengsd.net). Install per THEIR
current README (install commands change between releases; don't trust old
blog posts).

Then, in Claude Code at this repo's root, paste:

> Read START-HERE.md, docs/PROJECT.md, docs/DECISIONS.md, docs/ROADMAP.md,
> docs/REQUIREMENTS.md and open wireframes/wireframes.html — the builder
> notes on each wireframe screen are requirements. Run the GSD new-project /
> discuss flow seeded from docs/PROJECT.md, adopt docs/ROADMAP.md as the
> phase plan (do not invent new phases), and start with Phase 0 verification.

Each ROADMAP phase's "Done means" list is the GSD verification target.

## Rules that never bend
- Real API keys only in `.env.local` / Vercel env — never in code, docs, or chats.
- Stripe TEST mode until the entity/merchant-of-record decision is made with
  a qualified professional (not legal/tax advice — get the real kind).
- AI ships fully: auto-publish after automated checks, with audit log and
  one-click rollback. The one manual gate that never moves: live payments.
- AI-generated code and content: verify IP clearance before commercial use.
