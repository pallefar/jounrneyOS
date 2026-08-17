import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { db } from "@/lib/supabase";
import { sendSequence, sendMilestone } from "@/lib/email";
import { getJourney } from "@/content/journeys";

// Runs daily (vercel.json). Sends day-2 and day-4 emails to leads who
// haven't bought, and pays out referral milestones. Safe to re-run.
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const client = db();
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;

  const { data: leads } = await client.from("leads").select("*");
  const { data: purchases } = await client.from("purchases").select("email, journey, own_ref_code");
  const bought = new Set((purchases || []).map((p) => `${p.journey}:${p.email}`));

  let sent2 = 0;
  let sent3 = 0;

  for (const l of leads || []) {
    if (bought.has(`${l.journey}:${l.email}`)) continue;
    const age = now - new Date(l.created_at).getTime();
    try {
      if (!l.email2_sent_at && age >= 2 * DAY) {
        await sendSequence(l.email, l.journey, 2);
        await client.from("leads").update({ email2_sent_at: new Date().toISOString() }).eq("id", l.id);
        sent2++;
      } else if (!l.email3_sent_at && l.email2_sent_at && age >= 4 * DAY) {
        await sendSequence(l.email, l.journey, 3);
        await client.from("leads").update({ email3_sent_at: new Date().toISOString() }).eq("id", l.id);
        sent3++;
      }
    } catch (e) {
      console.error("sequence email failed", l.email, e);
    }
  }

  // ── Referral milestones ──────────────────────────────────
  const counts: Record<string, { n: number; journey: string }> = {};
  for (const l of leads || []) {
    if (!l.ref_code_used) continue;
    counts[l.ref_code_used] = counts[l.ref_code_used] || { n: 0, journey: l.journey };
    counts[l.ref_code_used].n++;
  }

  const { data: rewards } = await client.from("rewards").select("ref_code, milestone");
  const paid = new Set((rewards || []).map((r) => `${r.ref_code}:${r.milestone}`));

  let milestones = 0;
  for (const [code, info] of Object.entries(counts)) {
    const target = getJourney(info.journey).viral.milestoneCount;
    if (info.n < target || paid.has(`${code}:${target}`)) continue;

    // Find the owner of this code (they may be a lead or a buyer).
    const { data: owner } = await client
      .from("leads")
      .select("email")
      .eq("own_ref_code", code)
      .maybeSingle();
    const { data: buyer } = owner
      ? { data: null }
      : await client.from("purchases").select("email").eq("own_ref_code", code).maybeSingle();

    const email = owner?.email || buyer?.email;
    if (!email) continue;

    try {
      await sendMilestone(email, info.journey, info.n);
      await client.from("rewards").insert({ ref_code: code, milestone: target });
      milestones++;
    } catch (e) {
      console.error("milestone email failed", code, e);
    }
  }

  return NextResponse.json({ ok: true, sent2, sent3, milestones });
}
