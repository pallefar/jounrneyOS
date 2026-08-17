import { cookies } from "next/headers";
import JourneyLine from "@/components/JourneyLine";
import Ticket from "@/components/Ticket";
import { getJourney, DEFAULT_JOURNEY } from "@/content/journeys";
import { shareUrl } from "@/lib/referral";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function Thanks() {
  const j = getJourney(DEFAULT_JOURNEY);
  const code = cookies().get("jmine")?.value;
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tracking-widest" style={{ color: "var(--stamp)" }}>
        CHECK YOUR INBOX
      </p>
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight mt-4">
        The 10 prompts are on their way.
      </h1>
      <p className="mt-4 text-lg text-ink/80 max-w-xl">
        While they land: this journey has a second track. Share it, and the platform pays you back.
      </p>

      <div className="mt-10">
        <JourneyLine stops={["Lead", "Reader", "Owner", "Advocate"]} current={0} />
      </div>

      {code && (
        <div className="mt-10 max-w-xl">
          <Ticket
            code={code}
            url={shareUrl(code)}
            rewardLine={`3 sign-ups through your link unlocks ${j.viral.milestoneReward} — tracked automatically, delivered by email.`}
          />
        </div>
      )}

      <p className="mt-12">
        <Link href={`/p/${j.slug}`} className="underline underline-offset-4 font-semibold">
          Skip ahead: see the full 48-Hour Product playbook →
        </Link>
      </p>
    </main>
  );
}
