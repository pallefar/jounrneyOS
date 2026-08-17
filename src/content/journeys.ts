// ─────────────────────────────────────────────────────────────
// JOURNEY CONFIG — this file IS the "AI builds the page" layer
// in V1. Claude generates/rewrites this config; the app renders
// it. Swap the niche by regenerating this one file.
// Product types supported: pdf_guide | prompt_pack | mini_course
// | paid_newsletter  (V1 ships pdf_guide end-to-end).
// ─────────────────────────────────────────────────────────────

export type JourneyConfig = typeof JOURNEYS[keyof typeof JOURNEYS];

export const JOURNEYS = {
  "48-hour-product": {
    slug: "48-hour-product",
    type: "pdf_guide" as const,
    currency: "eur",
    priceCents: 1900,
    product: {
      name: "The 48-Hour Product",
      promise:
        "A step-by-step playbook for building and launching a paid digital product with AI — in one weekend, without an audience.",
      deliveryUrl: () => process.env.DELIVERY_URL_JOURNEY_1 || "#set-DELIVERY_URL_JOURNEY_1"
    },
    leadMagnet: {
      name: "The 10-Prompt Product Sprint",
      hook: "The exact 10 prompts that take you from blank page to sellable product outline in one sitting.",
      url: "#hosted-lead-magnet-link" // host the freebie PDF and paste its link here
    },
    landing: {
      eyebrow: "Free checklist · 10 prompts · 5 min read",
      headline: "Your first paid product is one weekend away.",
      subhead:
        "Get the 10-Prompt Product Sprint — the prompts I use to go from idea to sellable outline in a single sitting. Free, instant, no fluff.",
      cta: "Send me the 10 prompts",
      waypoints: ["Idea", "Outline", "Product", "First sale"]
    },
    sales: {
      eyebrow: "PDF playbook · 60 pages · lifetime updates",
      headline: "Build it Saturday. Sell it Sunday.",
      subhead:
        "The 48-Hour Product walks you through every step: picking a niche buyers already pay in, generating the product with AI, pricing it, and getting the first 10 sales without an audience.",
      bullets: [
        "The Niche Filter — 5 questions that kill weak ideas before you waste a weekend on them",
        "The full AI production line: prompts for outline, draft, polish, and packaging",
        "Pricing psychology for low-ticket products (why 19 beats 9 and 29)",
        "The First-10-Sales protocol when you have zero followers",
        "The Viral Receipt — turn every buyer into a referrer on day one"
      ],
      cta: "Get the playbook — €19",
      guarantee: "14-day no-questions refund. If you don't ship, you don't pay."
    },
    emails: {
      welcome: {
        subject: "Your 10 prompts (open before the weekend)",
        body:
          "Here's the 10-Prompt Product Sprint. Run prompts 1–3 tonight — most people have a real product outline in under an hour. The rest of the week I'll send you the two lessons that make the difference between an outline and a product that sells."
      },
      day2: {
        subject: "The mistake that kills 90% of first products",
        body:
          "Most first products fail before they're built: the niche is one nobody pays in. The 48-Hour Product opens with the Niche Filter — 5 questions that tell you in 10 minutes whether an idea can make money. Here's the short version: if you can't name where your buyers already spend money on this problem, pick a different problem.",
        cta: "See the full playbook"
      },
      day4: {
        subject: "Weekend's coming. Ship something.",
        body:
          "You have the prompts. The only thing between you and a live product is 48 focused hours and a system to follow. The playbook is €19 — less than the first sale it's designed to get you. This is the last email about it, promise.",
        cta: "Get The 48-Hour Product — €19"
      }
    },
    viral: {
      milestoneCount: 3,
      milestoneReward: "the Launch Week Swipe File (my 25 best launch posts, ready to adapt)",
      rewardUrl: () => "#hosted-reward-link" // host the bonus and paste its link here
    }
  }
};

export function getJourney(slug: string) {
  const j = (JOURNEYS as Record<string, JourneyConfig>)[slug];
  if (!j) throw new Error(`Unknown journey: ${slug}`);
  return j;
}

export const DEFAULT_JOURNEY = "48-hour-product";
