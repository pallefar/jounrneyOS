import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { db } from "@/lib/supabase";
import { newRefCode } from "@/lib/referral";
import { sendWelcome } from "@/lib/email";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const journey = String(body.journey || "");
  if (!email.includes("@") || !journey) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const refUsed = req.cookies.get("jref")?.value || null;
  const own = newRefCode();

  const client = db();
  const { error } = await client.from("leads").insert({
    journey,
    email,
    ref_code_used: refUsed,
    own_ref_code: own
  });

  let code = own;
  if (error) {
    // Duplicate email for this journey → reuse their existing code.
    const { data } = await client
      .from("leads")
      .select("own_ref_code")
      .eq("journey", journey)
      .eq("email", email)
      .maybeSingle();
    if (!data) return NextResponse.json({ ok: false }, { status: 500 });
    code = data.own_ref_code;
  } else {
    // New lead → fire the welcome email, but never block the signup on it.
    try {
      await sendWelcome(email, journey, code);
    } catch (e) {
      console.error("welcome email failed", e);
    }
  }

  const res = NextResponse.json({ ok: true, code });
  res.cookies.set("jmine", code, { maxAge: 60 * 60 * 24 * 365, path: "/" });
  return res;
}
