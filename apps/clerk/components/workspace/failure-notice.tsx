import type { Stage } from "@splita/core";
import { explainFailure } from "@/lib/explain-failure";

/** Stage names as the pipeline log shows them. */
const STAGE_LABEL: Partial<Record<Stage, string>> = { reason: "cloud", resolve: "pseudonymize" };

export function FailureNotice({ stage, error }: { stage: Stage; error: { name?: string; message: string } }) {
  const f = explainFailure(stage, error);
  return (
    <section role="alert" className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white">
      <div aria-hidden className="splita-glow splita-glow-warm splita-glow-soft" />
      <header className="relative flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 px-5 sm:px-8 py-6">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-red-700">Stopped · {STAGE_LABEL[stage] ?? stage}</p>
          <h2 className="text-3xl font-light tracking-tight text-stone-900">{f.title}</h2>
        </div>
        <span className="rounded-full border border-red-300 px-3 py-1 font-mono text-xs text-red-700">fail-closed</span>
      </header>
      <div className="relative space-y-5 px-5 sm:px-8 py-6">
        <p className="max-w-3xl text-[15px] leading-7 text-stone-700">{f.body}</p>
        <p className="inline-flex items-center gap-2 rounded-full border border-accent-600/50 px-4 py-1.5 text-xs text-accent-800">
          <span aria-hidden>⛨</span>
          {f.sent === "nothing" ? "Nothing left this device." : "No real names, numbers or addresses left this device."}
        </p>
      </div>
      <details className="relative border-t border-stone-200 px-5 sm:px-8 py-4 text-xs text-stone-500">
        <summary className="cursor-pointer select-none font-mono uppercase tracking-[0.15em] hover:text-stone-800">Technical detail</summary>
        <p className="mt-3 break-words rounded-2xl bg-stone-100 p-4 font-mono leading-relaxed text-stone-700">{f.detail}</p>
      </details>
    </section>
  );
}
