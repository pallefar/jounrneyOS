import JourneyLine from "@/components/JourneyLine";
import OptInForm from "@/components/OptInForm";
import { getJourney, DEFAULT_JOURNEY } from "@/content/journeys";
import Link from "next/link";

export default function Landing() {
  const j = getJourney(DEFAULT_JOURNEY);
  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 pt-6 flex items-center justify-between max-w-4xl w-full mx-auto">
        <span className="font-mono text-xs tracking-widest text-mist">JOURNEY Nº 001</span>
        <Link href={`/p/${j.slug}`} className="font-mono text-xs tracking-widest underline underline-offset-4">
          THE PLAYBOOK →
        </Link>
      </header>

      <section className="flex-1 flex flex-col justify-center max-w-4xl w-full mx-auto px-6 py-16">
        <p className="font-mono text-xs tracking-widest" style={{ color: "var(--stamp)" }}>
          {j.landing.eyebrow.toUpperCase()}
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[1.05] mt-4 max-w-2xl">
          {j.landing.headline}
        </h1>
        <p className="mt-5 text-lg sm:text-xl leading-relaxed text-ink/80 max-w-xl">
          {j.landing.subhead}
        </p>

        <div className="mt-8">
          <OptInForm journey={j.slug} cta={j.landing.cta} />
        </div>

        <div className="mt-14">
          <JourneyLine stops={j.landing.waypoints} current={0} />
          <p className="mt-2 font-mono text-xs text-mist">
            YOU ARE HERE. THE PROMPTS TAKE YOU TO STOP 2 TONIGHT.
          </p>
        </div>
      </section>

      <footer className="px-6 pb-6 max-w-4xl w-full mx-auto flex justify-between font-mono text-xs text-mist">
        <span>BUILT WITH JOURNEYOS</span>
        <span>NO SPAM · ONE-REPLY UNSUBSCRIBE</span>
      </footer>
    </main>
  );
}
