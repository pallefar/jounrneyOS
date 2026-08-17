"use client";

import { useState } from "react";

export default function BuyButton({ journey, label }: { journey: string; label: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);

  async function buy() {
    setBusy(true);
    setErr(false);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ journey })
      });
      const data = await res.json();
      if (!data.url) throw new Error("no url");
      window.location.href = data.url;
    } catch {
      setErr(true);
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        onClick={buy}
        disabled={busy}
        className="rounded px-8 py-4 text-lg font-bold text-white disabled:opacity-60"
        style={{ background: "var(--route)" }}
      >
        {busy ? "Opening checkout…" : label}
      </button>
      {err && (
        <p className="mt-2 text-sm" style={{ color: "var(--stamp)" }}>
          Checkout didn't open. Try again in a moment.
        </p>
      )}
    </div>
  );
}
