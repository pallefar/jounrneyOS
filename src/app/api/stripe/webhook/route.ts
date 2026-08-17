import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/supabase";
import { newRefCode } from "@/lib/referral";
import { sendDelivery } from "@/lib/email";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(
      raw,
      sig as string,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (e) {
    console.error("webhook signature failed", e);
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const s = event.data.object as Stripe.Checkout.Session;
    const email = (s.customer_details?.email || "").toLowerCase();
    const journey = s.metadata?.journey || "";
    const refUsed = s.metadata?.ref || null;
    const own = newRefCode();

    if (email && journey) {
      const { error } = await db().from("purchases").insert({
        journey,
        email,
        amount_cents: s.amount_total || 0,
        currency: s.currency || "eur",
        ref_code_used: refUsed,
        own_ref_code: own,
        stripe_session_id: s.id
      });

      // Duplicate delivery (Stripe retries) → unique constraint blocks it; skip email.
      if (!error) {
        try {
          await sendDelivery(email, journey, own);
        } catch (e) {
          console.error("delivery email failed", e);
        }
      }
    }
  }

  return NextResponse.json({ ok: true });
}
