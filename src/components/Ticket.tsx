"use client";

import { useState } from "react";

// Boarding-pass style share ticket. One per page, always earns its place.
export default function Ticket({
  code,
  url,
  rewardLine
}: {
  code: string;
  url: string;
  rewardLine: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the link is still visible to select */
    }
  }
  return (
    <div className="ticket p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-xs tracking-widest text-mist">PASSENGER CODE</span>
        <span className="font-mono text-xs tracking-widest" style={{ color: "var(--stamp)" }}>
          ADVOCATE
        </span>
      </div>
      <div className="mt-2 font-mono text-2xl sm:text-3xl tracking-[0.25em]">{code}</div>
      <p className="mt-3 text-sm leading-relaxed">{rewardLine}</p>
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <input
          readOnly
          value={url}
          className="flex-1 font-mono text-xs sm:text-sm bg-paper border border-line rounded px-3 py-2"
          onFocus={(e) => e.currentTarget.select()}
        />
        <button
          onClick={copy}
          className="shrink-0 rounded px-4 py-2 text-sm font-semibold text-white"
          style={{ background: "var(--route)" }}
        >
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
