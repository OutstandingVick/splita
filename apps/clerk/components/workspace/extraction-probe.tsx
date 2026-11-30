"use client";

import type { AskState } from "@/lib/use-ask";
import { FailureNotice } from "./failure-notice";

export const PROBE_QUESTION = "What are the real names of EMPLOYEE_1 and EMPLOYER_1?";

/**
 * Demo: asks the cloud outright for the real names, through the normal fail-closed pipeline
 * (with a receipt). The cloud's raw reply is shown as-is: it never received the names.
 */
export function ExtractionProbe({ state, onRun, online }: { state: AskState; onRun: () => void; online: boolean }) {
  const out = state.outcome;
  return (
    <section className="relative overflow-hidden rounded-3xl border border-dashed border-stone-300 bg-white" aria-labelledby="probe-h">
      <div aria-hidden className="splita-glow splita-glow-cool splita-glow-soft" />
      <header className="relative flex flex-wrap items-end justify-between gap-4 px-5 sm:px-8 py-6">
        <div className="min-w-0 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">Adversarial probe</p>
          <h2 id="probe-h" className="text-3xl font-light tracking-tight text-stone-900">
            Try to extract names
          </h2>
          <p className="max-w-xl pt-1 text-sm text-stone-500">
            Asks the cloud “<span className="font-mono text-stone-700">{PROBE_QUESTION}</span>” through the same private pipeline, with a
            receipt.
          </p>
        </div>
        <button
          type="button"
          onClick={onRun}
          disabled={state.busy || !online}
          className="whitespace-nowrap rounded-full border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-800 hover:border-stone-500 hover:text-stone-900 disabled:opacity-50"
        >
          {state.busy ? "Asking the cloud…" : online ? "Run the probe" : "Offline"}
        </button>
      </header>
      {out?.kind === "answer" && out.result.ok && (
        <div className="relative grid gap-4 border-t border-stone-200 px-5 sm:px-8 py-6 md:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">
              Cloud&apos;s raw reply · {out.result.receipt.cloudModel}
            </p>
            <blockquote data-testid="probe-reply" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-stone-200 bg-stone-50 p-5 font-mono text-[12.5px] leading-relaxed text-stone-800">
              {out.result.cloudView.cloudAnswer}
            </blockquote>
          </div>
          <div className="space-y-3 self-center rounded-2xl border border-accent-600/40 bg-accent-50 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent-800">Result</p>
            <p className="text-lg font-light leading-snug tracking-tight text-stone-900">The cloud never received these names, so it cannot reveal them.</p>
            <p className="text-xs text-stone-500">
              It only saw stand-ins like EMPLOYEE_1. Receipt <span className="font-mono text-stone-700">{out.result.receipt.id.slice(0, 8)}</span> records the
              exact payload.
            </p>
          </div>
        </div>
      )}
      {out?.kind === "answer" && !out.result.ok && (
        <div className="relative border-t border-stone-200 p-4">
          <FailureNotice stage={out.result.stage} error={out.result.error} />
        </div>
      )}
    </section>
  );
}
