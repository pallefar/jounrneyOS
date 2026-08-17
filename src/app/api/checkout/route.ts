import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { stripe } from "@/lib/stripe";
import { getJourney } from "@/content/journeys";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const journey = String(body.journey || "");
  let j;
  try {
    j = getJourney(journey);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const ref = req.cookies.get("jref")?.value || "";

  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: j.currency,
          unit_amount: j.priceCents,
          product_data: {
            name: j.product.name,
            description: j.product.promise
          }
        }
      }
    ],
    metadata: { journey: j.slug, ref },
    success_url: `${site}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/p/${j.slug}`
  });

  return NextResponse.json({ ok: true, url: session.url });
}
