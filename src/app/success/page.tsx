import JourneyLine from "@/components/JourneyLine";
import Ticket from "@/components/Ticket";
import { getJourney, DEFAULT_JOURNEY } from "@/content/journeys";
import { shareUrl } from "@/lib/referral";
import { db } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Success({
  searchParams
}: {
  searchParams: { session_id?: string };
}) {
  const j = getJourney(DEFAULT_JOURNEY);
  let code: string | null = null;

  if (searchParams.session_id) {
    const { data } = await db()
      .from("purchases")
      .select("own_ref_code")
      .eq("stripe_session_id", searchParams.session_id)
      .maybeSingle();
    code = data?.own_ref_code ?? null;
  }

  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tracking-widest" style={{ color: "var(--stamp)" }}>
        PAYMENT CONFIRMED
      </p>
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight mt-4">
        It's yours. Go build the thing.
      </h1>
      <p className="mt-4 text-lg text-ink/80 max-w-xl">
        Your download link is below and in your inbox (keep the email — it carries lifetime updates).
      </p>

      <a
        href={j.product.deliveryUrl()}
        className="inline-block mt-8 rounded px-8 py-4 text-lg font-bold text-white"
        style={{ background: "var(--route)" }}
      >
        Download {j.product.name}
      </a>

      <div className="mt-12">
        <JourneyLine stops={["Lead", "Reader", "Owner", "Advocate"]} current={2} />
      </div>

      <div className="mt-10 max-w-xl">
        {code ? (
          <Ticket
            code={code}
            url={shareUrl(code)}
            rewardLine={`You're an owner now — one stop from Advocate. 3 sign-ups through your link unlocks ${j.viral.milestoneReward}.`}
          />
        ) : (
          <p className="font-mono text-xs text-mist leading-relaxed">
            YOUR SHARE TICKET IS BEING STAMPED — IT ARRIVES IN YOUR DELIVERY EMAIL WITHIN A MINUTE.
          </p>
        )}
      </div>
    </main>
  );
}
