# JourneyOS — V1

> **If you are Claude Code or another AI agent:** `CLAUDE.md` at this root
> is loaded automatically — follow its reading order and rules before doing
> anything. Humans: quickstart is below.

One complete, viral **product journey**, end to end, single operator (you):

```
?ref=CODE → Landing (opt-in) → Welcome email + share ticket
         → Day-2 / Day-4 emails → Sales page → Stripe Checkout
         → Delivery email + owner's share ticket → Referral milestones (auto-paid)
```

Every lead and every buyer gets a personal share code. Three sign-ups through a
code auto-triggers a reward email. That is the viral loop, fused with the
future affiliate system.

**Stack:** Next.js 14 · Supabase (Postgres) · Stripe Checkout · Resend · Vercel cron.
Single-user by design; the schema carries a `workspace` column so multi-tenant
("sell access later") is a migration, not a rewrite. See `docs/ROADMAP.md` for Phases 0–9.

---

## Go live (~30 minutes)

**1. Install & run**
```bash
npm install
cp .env.example .env.local
npm run dev
```

**2. Supabase** — create a free project → SQL Editor → paste `supabase/schema.sql`
→ Run. Copy Project URL + `service_role` key into `.env.local`.

**3. Stripe** — copy your Secret key into `.env.local`. Start in **test mode**;
card `4242 4242 4242 4242` completes a fake purchase.

**4. Resend** — create an API key. Until you verify your own domain, set
`EMAIL_FROM="Journey <onboarding@resend.dev>"` (Resend's sandbox sender, which
only delivers to your own account email — verify your domain before real traffic).

**5. Your files** — upload two PDFs anywhere linkable (Supabase Storage works):
the lead magnet and the product. Paste links into `src/content/journeys.ts`
(`leadMagnet.url`, `viral.rewardUrl`) and `.env.local` (`DELIVERY_URL_JOURNEY_1`).

**6. Deploy** — push to GitHub → import in Vercel → add every var from
`.env.local` → deploy. Set `NEXT_PUBLIC_SITE_URL` to the live URL.

**7. Stripe webhook** — Developers → Webhooks → Add endpoint
`https://YOUR-DOMAIN/api/stripe/webhook`, event `checkout.session.completed`.
Copy the signing secret into `STRIPE_WEBHOOK_SECRET` on Vercel → redeploy.

**8. Test the full journey** — open `/?ref=TEST1` → opt in with a real email →
check welcome email → buy with the test card → check delivery email → open
`/admin` (your `ADMIN_PASSWORD`) → you should see 1 lead, 1 sale, and TEST1 on
the leaderboard.

The daily cron (`vercel.json`, 09:00 UTC) sends day-2/day-4 emails and pays
referral milestones automatically once `CRON_SECRET` is set on Vercel.

---

## Where things live

| What | Where |
|---|---|
| All copy, pricing, emails, viral reward | `src/content/journeys.ts` — regenerate this one file with AI to change niche |
| Pages (landing / sales / thanks / success) | `src/app/**` |
| Lead capture, checkout, fulfillment, cron | `src/app/api/**` |
| Referral attribution cookie (`?ref=`) | `src/middleware.ts` |
| Dashboard | `/admin` |
| Agent instructions (auto-loaded by Claude Code) | `CLAUDE.md` |
| Product decisions / roadmap / requirements | `docs/` |
| Structure contract — 22 wireframe screens | `wireframes/wireframes.html` |
| Look contract — hi-fi design system | `design/app-design.html` |
| Behavior contract — clickable prototype | `demo/interactive-demo.html` |

## Before real money moves

- **Keys:** never commit `.env.local`, never paste real keys into chats or docs.
  If a key ever leaks, rotate it immediately.
- **Taxes/entity:** selling digital products cross-border raises VAT/OSS and
  entity questions. This repo and its docs are not legal, tax, or financial
  advice — confirm your setup with a qualified professional before launch, and
  consider a merchant of record (Paddle, Lemon Squeezy) if you'd rather
  outsource VAT entirely.
- **IP:** this code and the product copy are AI-generated. Review them and
  verify IP clearance before commercial use, as you would with any generated
  content.
- **Live switch:** test mode until the full journey works twice. Flipping to
  live keys is a money decision — human eyes on it first.

## Publish / clone

```bash
git remote add origin https://github.com/pallefar/jounrneyOS.git
git push -u origin main
```
Authenticate with your own local GitHub credentials (`gh auth login` or
HTTPS). Never paste tokens into chats, files, or commits.
