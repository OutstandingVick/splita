"use client";

import type { DetectionMode, Receipt } from "@splita/core";
import type { ReactNode } from "react";

const short = (h: string) => `${h.slice(0, 10)}…${h.slice(-6)}`;

const TYPE_LABEL: Record<string, string> = {
  PERSON: "People",
  ORG: "Organisations",
  MONEY: "Amounts",
  EMAIL: "Emails",
  PHONE: "Phones",
  ACCOUNT_NUMBER: "Accounts",
  LOCATION: "Locations",
  DATE_OF_BIRTH: "Birth dates",
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 py-3 text-sm">
      <dt className="font-mono text-xs uppercase tracking-wide text-stone-500 pt-0.5">{label}</dt>
      <dd className="min-w-0 text-stone-800">{children}</dd>
    </div>
  );
}

export function ReceiptCard({ receipt, mode, verify }: { receipt: Receipt; mode: DetectionMode; verify?: ReactNode }) {
  const t = receipt.timings;
  const total = Object.values(t).reduce((a, b) => a + b, 0) || 1;
  const identities = Object.values(receipt.entityCounts).reduce((a, b) => a + (b ?? 0), 0);
  const stats = [
    { value: identities.toLocaleString(), label: "Identities split" },
    { value: String(receipt.cloudAttempts ?? 1), label: receipt.cloudAttempts === 1 ? "Cloud attempt" : "Cloud attempts" },
    { value: `${(total / 1000).toFixed(1)}s`, label: "End to end" },
  ];
  return (
    <section aria-labelledby="receipt-h" className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white">
      <div aria-hidden className="splita-glow splita-glow-cool splita-glow-soft" />
      <header className="relative flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 px-5 sm:px-6 py-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent-800">sealed · receipt</p>
          <h2 id="receipt-h" className="text-3xl font-light tracking-tight text-stone-900">
            Privacy receipt
          </h2>
          <p className="font-mono text-xs text-stone-500">
            Saved to Firestore · {new Date(receipt.timestamp).toLocaleString()} · metadata only, no text
          </p>
        </div>
        {verify}
      </header>
      <div className="relative grid divide-stone-200 border-b border-stone-200 sm:grid-cols-3 sm:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-5 sm:px-6 py-6">
            <p className="text-4xl font-light tabular-nums tracking-tight text-stone-900">{s.value}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>
      <dl className="relative divide-y divide-stone-200 px-6 py-2">
        <Row label="Payload hash">
          <code className="font-mono text-xs" title={receipt.payloadHash}>
            sha256 {short(receipt.payloadHash)}
          </code>
        </Row>
        <Row label="Identities split">
          <span className="flex flex-wrap gap-1.5">
            {Object.entries(receipt.entityCounts).map(([type, n]) => (
              <span key={type} className="rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 font-mono text-xs">
                {TYPE_LABEL[type] ?? type} <strong className="font-semibold">{n}</strong>
              </span>
            ))}
          </span>
        </Row>
        <Row label="Detection">
          {mode === "rules+nano" ? "Rules + Gemini Nano (on device)" : "Rules only (on device)"}
          <span className="text-stone-500"> · found by {receipt.detectorSources.join(" + ")}</span>
        </Row>
        <Row label="Inference">
          <span className="rounded-full border border-stone-300 px-2.5 py-0.5 font-mono text-[11px] text-sky-800">{receipt.inferenceSource === "in_cloud" ? "cloud" : "on device"}</span>{" "}
          <span className="font-mono text-xs">{receipt.cloudModel}</span>
          <span className="text-stone-500">
            {" "}
            · {receipt.cloudAttempts === 1 ? "first try" : `${receipt.cloudAttempts} attempts`}
          </span>
        </Row>
        <Row label="Timings">
          <div className="space-y-1">
            <div className="flex h-2 overflow-hidden rounded-full bg-stone-100" aria-hidden>
              {Object.entries(t).map(([stage, ms], i) => (
                <span key={stage} style={{ width: `${(ms / total) * 100}%` }} className={["bg-accent-600", "bg-accent-600/70", "bg-accent-600/50", "bg-sky-600", "bg-accent-600/30"][i]} />
              ))}
            </div>
            <p className="font-mono text-xs text-stone-600">
              {Object.entries(t)
                .map(([stage, ms]) => `${stage} ${ms.toLocaleString()} ms`)
                .join(" · ")}
            </p>
          </div>
        </Row>
        <Row label="Chain">
          {receipt.prevReceiptHash ? (
            <span className="font-mono text-xs">
              ← {short(receipt.prevReceiptHash)} <span className="font-sans text-stone-500">(previous receipt in this matter)</span>
            </span>
          ) : (
            <span className="text-stone-600">First receipt in this matter</span>
          )}
          <span className="block font-mono text-xs text-stone-500" title={receipt.hash}>
            this receipt {short(receipt.hash)}
          </span>
        </Row>
      </dl>
    </section>
  );
}
