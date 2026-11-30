"use client";

import { useEffect, useState } from "react";
import { useDeviceStatus } from "@/components/device-status";
import { cloudInline, cloudStatusText, type Progress, type StepId, STEPS, type StepStatus } from "@/lib/pipeline-progress";

const MARK: Record<StepStatus, { ch: string; cls: string }> = {
  pending: { ch: "·", cls: "text-stone-400" },
  active: { ch: "…", cls: "text-accent-800 animate-pulse" },
  done: { ch: "✓", cls: "text-accent-800" },
  error: { ch: "✗", cls: "text-red-700" },
  skipped: { ch: "–", cls: "text-stone-300" },
};

const LABEL: Record<StepStatus, string> = {
  pending: "text-stone-400",
  active: "text-stone-900",
  done: "text-stone-800",
  error: "text-red-700",
  skipped: "text-stone-300",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "matter";

/** Terminal-style log of the run. Fixed height (one row per step), so nothing below jumps. */
export function PipelineStrip({ progress, matterTitle = "matter" }: { progress: Progress; matterTitle?: string }) {
  const cloudActive = progress.steps.reason.status === "active";
  const cloud = cloudActive ? cloudStatusText(progress.cloud, progress.primaryModel) : null;
  const { badge } = useDeviceStatus();
  const [now, setNow] = useState(() => performance.now());
  useEffect(() => {
    if (!cloudActive) return;
    const t = setInterval(() => setNow(performance.now()), 250);
    return () => clearInterval(t);
  }, [cloudActive]);
  const where: Record<StepId, string> = {
    detect: badge.tone === "ready" ? "rules + gemini-nano" : "rules",
    pseudonymize: "on-device",
    verify: "leak guard",
    reason: progress.cloud?.model ?? progress.primaryModel ?? "cloud",
    restore: "on-device",
    receipt: "sealed · receipt",
  };
  const failed = STEPS.some((s) => progress.steps[s.id].status === "error");
  const running = STEPS.some((s) => progress.steps[s.id].status === "active");
  const finished = !failed && progress.steps.receipt.status === "done";
  const doneCount = STEPS.filter((s) => progress.steps[s.id].status === "done").length;
  const state = failed ? "Stopped, fail-closed" : finished ? "Sealed" : running ? "Running" : doneCount > 0 ? "Previewed on device" : "Ready";
  const totalMs = STEPS.reduce((n, s) => n + (progress.steps[s.id].ms ?? 0), 0);
  return (
    <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white font-mono text-[13px]" aria-label="Pipeline progress">
      <div aria-hidden className={`splita-glow splita-glow-soft ${failed ? "splita-glow-warm" : "splita-glow-cool"}`} />
      <div className="relative flex items-end justify-between gap-4 border-b border-stone-200 px-5 sm:px-6 py-5">
        <div className="space-y-1.5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-stone-500">Pipeline</p>
          <p className={`font-sans text-xl font-light tracking-tight ${failed ? "text-red-700" : "text-stone-900"}`}>{state}</p>
        </div>
        <div className="flex items-center gap-3">
          {failed && <span className="rounded-full border border-red-300 px-3 py-1 text-xs text-red-700">fail-closed</span>}
          <div className="text-right">
            <p className="font-sans text-2xl font-light tabular-nums tracking-tight text-stone-900">
              {doneCount}
              <span className="text-stone-400">/{STEPS.length}</span>
            </p>
            <p className="h-4 text-[11px] uppercase tracking-[0.15em] text-stone-500">{totalMs > 0 ? `${totalMs.toLocaleString()} ms` : "stages"}</p>
          </div>
        </div>
      </div>
      <div className="relative px-5 sm:px-6 py-5 leading-7">
        <p className="truncate text-stone-500">
          $ <span className="text-stone-900">splita ask --matter {slug(matterTitle)}</span>
        </p>
        <ol>
          {STEPS.map((s) => {
            const st = progress.steps[s.id];
            const meta =
              st.status === "done" && st.ms !== undefined
                ? `${st.ms.toLocaleString()} ms`
                : st.status === "active"
                  ? s.id === "reason"
                    ? `${cloudInline(progress, now)} · streaming`
                    : "running"
                  : st.status === "error"
                    ? "stopped"
                    : st.status === "skipped"
                      ? "skipped"
                      : "";
            return (
              <li
                key={s.id}
                className="grid grid-cols-[1rem_6.5rem_minmax(0,1fr)_auto] gap-x-2 sm:grid-cols-[1.25rem_8.5rem_minmax(0,1fr)_auto] whitespace-nowrap"
                title={s.hint}
                aria-current={st.status === "active" ? "step" : undefined}
              >
                <span aria-hidden className={MARK[st.status].cls}>
                  {MARK[st.status].ch}
                </span>
                <span className={LABEL[st.status]}>{s.label.toLowerCase()}</span>
                <span className="truncate text-stone-500">{where[s.id]}</span>
                <span className="text-right tabular-nums text-stone-600" data-testid={`step-${s.id}-meta`}>
                  {meta}
                </span>
                <span className="sr-only">{`${s.label}: ${st.status}`}</span>
              </li>
            );
          })}
        </ol>
        <p className="h-6 truncate text-stone-500" aria-live="polite" data-testid="cloud-status">
          {cloud}
        </p>
      </div>
    </div>
  );
}
