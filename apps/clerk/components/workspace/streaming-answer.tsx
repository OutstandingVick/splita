import type { ReactNode } from "react";
import { Markdown } from "@/components/markdown";

const PLACEHOLDER_RE = /\b[A-Z]+(?:_[A-Z]+)*_\d+\b/g;

function highlight(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PLACEHOLDER_RE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <mark key={m.index} className="rounded bg-rules px-0.5 text-rules-ink">
        {m[0]}
      </mark>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * Live view while the cloud answer streams. Right: the raw reply exactly as it arrives (stand-ins
 * only). Left: the same text restored on this device, one complete placeholder at a time.
 */
const words = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

export function StreamingAnswer({ cloud, restored }: { cloud: string; restored: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2" aria-live="off">
      <section className="relative min-w-0 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div aria-hidden className="splita-glow splita-glow-warm splita-glow-soft" />
        <header className="relative flex items-end justify-between gap-3 border-b border-stone-200 px-5 sm:px-6 py-5">
          <h2 className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent-800">Restoring on this device</span>
            <span className="text-xl font-light tracking-tight text-stone-900">Answer</span>
          </h2>
          <span className="flex items-center gap-2 rounded-full border border-accent-600/50 px-3 py-1 font-mono text-xs tabular-nums text-accent-800">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-600" />
            {words(restored)} words
          </span>
        </header>
        <div className="relative max-h-[28rem] overflow-auto px-5 sm:px-6 py-5">
          <Markdown text={restored} />
        </div>
      </section>
      <section className="relative min-w-0 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div aria-hidden className="splita-glow splita-glow-cool splita-glow-soft" />
        <header className="relative flex items-end justify-between gap-3 border-b border-stone-200 px-5 sm:px-6 py-5">
          <h2 className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">Cloud · stand-ins only</span>
            <span className="text-xl font-light tracking-tight text-stone-900">Cloud&apos;s view</span>
          </h2>
          <span className="flex items-center gap-2 rounded-full border border-stone-300 px-3 py-1 font-mono text-xs text-stone-500">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-600" />
            streaming
          </span>
        </header>
        <pre data-testid="cloud-stream" className="relative max-h-[28rem] overflow-auto whitespace-pre-wrap px-5 sm:px-6 py-5 font-mono text-[12.5px] leading-relaxed text-stone-700">
          {highlight(cloud)}
          <span aria-hidden className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-accent-600 align-middle" />
        </pre>
      </section>
    </div>
  );
}
