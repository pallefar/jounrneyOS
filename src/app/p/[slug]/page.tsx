import { notFound } from "next/navigation";
import JourneyLine from "@/components/JourneyLine";
import BuyButton from "@/components/BuyButton";
import { getJourney } from "@/content/journeys";

export default function SalesPage({ params }: { params: { slug: string } }) {
  let j;
  try {
    j = getJourney(params.slug);
  } catch {
    notFound();
  }
  const price = (j.priceCents / 100).toFixed(0);
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tracking-widest" style={{ color: "var(--stamp)" }}>
        {j.sales.eyebrow.toUpperCase()}
      </p>
      <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[1.05] mt-4">
        {j.sales.headline}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-ink/80">{j.sales.subhead}</p>

      <div className="mt-10">
        <JourneyLine stops={j.landing.waypoints} current={1} />
      </div>

      <ul className="mt-10 space-y-4 border-t border-line pt-8">
        {j.sales.bullets.map((b, i) => (
          <li key={i} className="flex gap-4">
            <span className="font-mono text-sm mt-0.5" style={{ color: "var(--route)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="leading-relaxed">{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-5">
        <BuyButton journey={j.slug} label={j.sales.cta} />
        <div className="font-mono text-xs text-mist max-w-[220px] leading-relaxed">
          {j.sales.guarantee.toUpperCase()}
        </div>
      </div>

      <p className="mt-16 font-mono text-xs text-mist">
        {price}€ · INSTANT PDF DELIVERY · LIFETIME UPDATES
      </p>
    </main>
  );
}
