import type { DetectionMode, InferenceSource } from "@splita/core";
import { hybridSummary } from "@/lib/hybrid-summary";

export function HybridLine({ mode, inferenceSource, cloudModel }: { mode: DetectionMode; inferenceSource: InferenceSource; cloudModel: string }) {
  const parts = hybridSummary(mode, inferenceSource, cloudModel);
  return (
    <p className="flex flex-wrap items-center gap-2 text-xs text-stone-600" data-testid="hybrid-line">
      {parts.map((p, i) => (
        <span key={p.label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-stone-400">→</span>}
          <span className="flex items-center gap-2 rounded-full border border-stone-300 px-3 py-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${p.where === "device" ? "bg-accent-600" : "bg-sky-600"}`} aria-hidden />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-500">{p.label}</span>
            <span className="text-stone-800">{p.stages}</span>
          </span>
        </span>
      ))}
    </p>
  );
}
