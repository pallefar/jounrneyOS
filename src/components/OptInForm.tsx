"use client";

import { useState } from "react";

export default function OptInForm({ journey, cta }: { journey: string; cta: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  async function submit() {
    if (!email.includes("@")) { setState("error"); return; }
    setState("busy");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, journey })
      });
      if (!res.ok) throw new Error("failed");
      window.location.href = "/thanks";
    } catch {
      setState("error");
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="you@example.com"
          aria-label="Email address"
          className="flex-1 rounded border border-line bg-white px-4 py-3 text-base"
        />
        <button
          onClick={submit}
          disabled={state === "busy"}
          className="rounded px-5 py-3 text-base font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--route)" }}
        >
          {state === "busy" ? "Sending…" : cta}
        </button>
      </div>
      {state === "error" && (
        <p className="mt-2 text-sm" style={{ color: "var(--stamp)" }}>
          That email didn't go through. Check it and try again.
        </p>
      )}
      <p className="mt-2 text-xs text-mist">Instant delivery. Unsubscribe with one reply.</p>
    </div>
  );
}
