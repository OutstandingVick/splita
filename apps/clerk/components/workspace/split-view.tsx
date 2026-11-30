"use client";

import type { PlaceholderInfo, SourceSpan } from "@splita/core";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { placeholderTooltip } from "@/components/anonymized-text";

const PLACEHOLDER_RE = /\b[A-Z]+(?:_[A-Z]+)*_\d+\b/g;

function markClass(info: PlaceholderInfo | undefined): string {
  return info?.sources.includes("nano") ? "bg-nano text-nano-ink" : "bg-rules text-rules-ink";
}

export interface SplitViewProps {
  localText: string;
  localSpans: readonly SourceSpan[];
  cloudText: string;
  placeholders: readonly PlaceholderInfo[];
  hovered?: string | null;
  onHover?: (placeholder: string | null) => void;
  /** Bump to scroll to and pulse the first placeholder only Gemini Nano found. */
  focusNano?: number;
}

/** Your view: the original text with each identity marked (on this device only). */
function LocalPane({ localText, localSpans, placeholders, hovered }: SplitViewProps) {
  const info = new Map(placeholders.map((p) => [p.placeholder, p]));
  const parts: ReactNode[] = [];
  let last = 0;
  for (const s of localSpans) {
    if (s.start < last) continue;
    if (s.start > last) parts.push(localText.slice(last, s.start));
    const active = hovered === s.placeholder;
    parts.push(
      <mark
        key={s.start}
        data-placeholder={s.placeholder}
        className={`rounded px-0.5 transition-colors ${active ? `${markClass(info.get(s.placeholder))} ring-2 ring-stone-900/70` : "bg-stone-100 text-stone-900"}`}
      >
        {localText.slice(s.start, s.end)}
      </mark>,
    );
    last = s.end;
  }
  if (last < localText.length) parts.push(localText.slice(last));
  return <>{parts}</>;
}

/** Cloud's view: exactly the payload sent, placeholders coloured by detector. */
function CloudPane({ cloudText, placeholders, hovered, onHover }: SplitViewProps) {
  const info = new Map(placeholders.map((p) => [p.placeholder, p]));
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of cloudText.matchAll(PLACEHOLDER_RE)) {
    const p = info.get(m[0]);
    if (!p) continue;
    if (m.index > last) parts.push(cloudText.slice(last, m.index));
    parts.push(
      <mark
        key={m.index}
        tabIndex={0}
        data-source={p.sources.includes("nano") && !p.sources.includes("rules") ? "nano" : "rules"}
        title={placeholderTooltip(p)}
        onMouseEnter={() => onHover?.(m[0])}
        onMouseLeave={() => onHover?.(null)}
        onFocus={() => onHover?.(m[0])}
        onBlur={() => onHover?.(null)}
        className={`cursor-help rounded px-0.5 ${markClass(p)} ${hovered === m[0] ? "ring-2 ring-stone-900/70" : ""}`}
      >
        {m[0]}
      </mark>,
    );
    last = m.index + m[0].length;
  }
  if (last < cloudText.length) parts.push(cloudText.slice(last));
  return <>{parts}</>;
}

export function SplitView(outer: SplitViewProps) {
  // Linked hover is resolved entirely in this component: the real value is looked up on the
  // device from localView, never from anything the cloud returned.
  const [hovered, setHovered] = useState<string | null>(null);
  const localRef = useRef<HTMLPreElement>(null);
  const cloudRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (!outer.focusNano || !cloudRef.current) return;
    const first = cloudRef.current.querySelector<HTMLElement>('mark[data-source="nano"]');
    if (!first) return;
    first.scrollIntoView({ behavior: "smooth", block: "center" });
    first.classList.remove("splita-pulse");
    void first.offsetWidth; // restart the animation
    first.classList.add("splita-pulse");
    setHovered(first.textContent);
  }, [outer.focusNano]);
  const props: SplitViewProps = { ...outer, hovered, onHover: setHovered };

  useEffect(() => {
    if (!hovered || !localRef.current) return;
    const first = localRef.current.querySelector<HTMLElement>(`[data-placeholder="${CSS.escape(hovered)}"]`);
    if (!first) return;
    const pane = localRef.current;
    const top = first.offsetTop - pane.offsetTop;
    if (top < pane.scrollTop || top > pane.scrollTop + pane.clientHeight - 24) pane.scrollTo({ top: top - pane.clientHeight / 3, behavior: "smooth" });
  }, [hovered]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section aria-labelledby="your-view-h" className="relative min-w-0 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div aria-hidden className="splita-glow splita-glow-warm splita-glow-soft" />
        <header className="relative flex items-end justify-between gap-3 border-b border-stone-200 px-5 sm:px-6 py-5">
          <h3 id="your-view-h" className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">on-device</span>
            <span className="text-xl font-light tracking-tight text-stone-900">Your view</span>
          </h3>
          <span className="rounded-full border border-accent-600/50 px-3 py-1 text-xs text-accent-800">{hovered ? `${hovered} is highlighted` : "Real names · never leaves this device"}</span>
        </header>
        <pre ref={localRef} className="relative max-h-[28rem] overflow-auto whitespace-pre-wrap px-5 sm:px-6 py-5 font-mono text-[12.5px] leading-relaxed text-stone-700">
          <LocalPane {...props} />
        </pre>
      </section>
      <section aria-labelledby="cloud-view-h" className="relative min-w-0 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div aria-hidden className="splita-glow splita-glow-cool splita-glow-soft" />
        <header className="relative flex items-end justify-between gap-3 border-b border-stone-200 px-5 sm:px-6 py-5">
          <h3 id="cloud-view-h" className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">cloud</span>
            <span className="text-xl font-light tracking-tight text-stone-900">Cloud&apos;s view</span>
          </h3>
          <span className="flex items-center gap-3 rounded-full border border-stone-300 px-3 py-1 text-xs text-stone-500">
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-rules" /> rules
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-nano" /> Gemini Nano
            </span>
          </span>
        </header>
        <pre ref={cloudRef} data-testid="cloud-payload" className="relative max-h-[28rem] overflow-auto whitespace-pre-wrap px-5 sm:px-6 py-5 font-mono text-[12.5px] leading-relaxed text-stone-700">
          <CloudPane {...props} />
        </pre>
      </section>
    </div>
  );
}
