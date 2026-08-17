import { cookies } from "next/headers";
import { db } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <form action="/api/admin/login" method="POST" className="w-full max-w-xs">
        <p className="font-mono text-xs tracking-widest text-mist">CONTROL ROOM</p>
        <input
          type="password"
          name="password"
          placeholder="Admin password"
          aria-label="Admin password"
          className="mt-3 w-full rounded border border-line bg-white px-4 py-3"
        />
        <button
          type="submit"
          className="mt-3 w-full rounded px-4 py-3 font-semibold text-white"
          style={{ background: "var(--route)" }}
        >
          Enter
        </button>
      </form>
    </main>
  );
}

export default async function Admin() {
  const key = cookies().get("admin_key")?.value;
  if (!process.env.ADMIN_PASSWORD || key !== process.env.ADMIN_PASSWORD) {
    return <Login />;
  }

  const client = db();
  const [{ data: leads }, { data: purchases }] = await Promise.all([
    client.from("leads").select("email, ref_code_used, created_at").order("created_at", { ascending: false }),
    client.from("purchases").select("email, amount_cents, ref_code_used, created_at").order("created_at", { ascending: false })
  ]);

  const L = leads || [];
  const P = purchases || [];
  const revenue = P.reduce((s, p) => s + (p.amount_cents || 0), 0) / 100;
  const conv = L.length ? ((P.length / L.length) * 100).toFixed(1) : "0.0";

  const counts: Record<string, number> = {};
  for (const l of L) if (l.ref_code_used) counts[l.ref_code_used] = (counts[l.ref_code_used] || 0) + 1;
  const board = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);

  const stat = (label: string, value: string) => (
    <div className="border border-line rounded-lg bg-white p-5">
      <p className="font-mono text-xs tracking-widest text-mist">{label}</p>
      <p className="font-display font-bold text-3xl mt-1">{value}</p>
    </div>
  );

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-12">
      <p className="font-mono text-xs tracking-widest text-mist">CONTROL ROOM · JOURNEY Nº 001</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {stat("LEADS", String(L.length))}
        {stat("SALES", String(P.length))}
        {stat("REVENUE", `€${revenue.toFixed(2)}`)}
        {stat("LEAD → SALE", `${conv}%`)}
      </div>

      <div className="grid sm:grid-cols-2 gap-8 mt-10">
        <section>
          <h2 className="font-display font-bold text-xl">Latest leads</h2>
          <ul className="mt-3 space-y-2 font-mono text-sm">
            {L.slice(0, 12).map((l, i) => (
              <li key={i} className="flex justify-between gap-3 border-b border-line pb-2">
                <span className="truncate">{l.email}</span>
                <span className="text-mist shrink-0">{l.ref_code_used ? `via ${l.ref_code_used}` : "direct"}</span>
              </li>
            ))}
            {L.length === 0 && <li className="text-mist">No leads yet — share the landing page to start the line.</li>}
          </ul>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Latest sales</h2>
          <ul className="mt-3 space-y-2 font-mono text-sm">
            {P.slice(0, 12).map((p, i) => (
              <li key={i} className="flex justify-between gap-3 border-b border-line pb-2">
                <span className="truncate">{p.email}</span>
                <span className="shrink-0">€{((p.amount_cents || 0) / 100).toFixed(0)}</span>
              </li>
            ))}
            {P.length === 0 && <li className="text-mist">No sales yet — the day-4 email usually breaks the seal.</li>}
          </ul>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="font-display font-bold text-xl">Referral leaderboard</h2>
        <ul className="mt-3 space-y-2 font-mono text-sm max-w-md">
          {board.map(([code, n]) => (
            <li key={code} className="flex justify-between border-b border-line pb-2">
              <span>{code}</span>
              <span>{n} sign-up{n === 1 ? "" : "s"}</span>
            </li>
          ))}
          {board.length === 0 && <li className="text-mist">Nobody has shared yet. First milestone pays at 3.</li>}
        </ul>
      </section>
    </main>
  );
}
