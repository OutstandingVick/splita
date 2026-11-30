"use client";

import { findPublicTerms } from "@splita/core";
import type { ReactNode } from "react";
import { useRef } from "react";
import { Markdown, renderInline } from "@/components/markdown";
import { SourceBadge, useQuickExplain } from "@/components/quick-explain";
import { getSplita } from "@/lib/splita";

/** Inline renderer that makes courts, agencies and statutes clickable for Quick explain. */
function termInline(onPick: (term: string) => void) {
  return (text: string): ReactNode[] =>
    renderInline(text).flatMap((node, i) => {
      if (typeof node !== "string") return [node];
      const out: ReactNode[] = [];
      let last = 0;
      for (const t of findPublicTerms(node)) {
        if (t.start > last) out.push(node.slice(last, t.start));
        out.push(
          <button
            key={`${i}-${t.start}`}
            type="button"
            onClick={() => onPick(t.text)}
            title="Quick explain"
            className="rounded-md underline decoration-accent-600/60 decoration-dotted underline-offset-[5px] transition-colors hover:bg-accent-50 hover:text-accent-800 hover:decoration-solid"
          >
            {t.text}
          </button>,
        );
        last = t.end;
      }
      if (last < node.length) out.push(node.slice(last));
      return out;
    });
}

export function AnswerPanel({ matterId, answer }: { matterId: string; answer: string }) {
  const explain = useQuickExplain((term) => getSplita().explain(matterId, term));
  const boxRef = useRef<HTMLDivElement>(null);
  const st = explain.state;

  function explainSelection() {
    const sel = window.getSelection();
    const picked = sel?.toString().trim();
    if (!picked || !boxRef.current?.contains(sel?.anchorNode ?? null)) {
      explain.fail("Select a term in the answer first.");
      return;
    }
    explain.pick(picked);
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white" aria-labelledby="answer-h">
      <div aria-hidden className="splita-glow splita-glow-warm splita-glow-soft" />
      <div className="relative flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 px-5 sm:px-8 py-6">
        <h2 id="answer-h" className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent-800">Restored on this device</span>
          <span className="text-3xl font-light tracking-tight text-stone-900">Answer</span>
        </h2>
        <button type="button" onClick={explainSelection} className="rounded-full border border-stone-300 px-4 py-2 text-xs font-medium text-stone-800 hover:border-stone-500 hover:text-stone-900">
          Explain selection
        </button>
      </div>
      <div ref={boxRef} className="relative px-5 sm:px-8 py-7 text-[15px] leading-7">
        <Markdown text={answer} inline={termInline(explain.pick)} />
      </div>
      <p className="relative border-t border-stone-200 px-5 sm:px-8 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500" data-testid="legal-disclaimer">
        AI assistance, not legal advice. Confirm with a qualified lawyer.
      </p>
      <div className="relative min-h-16 border-t border-stone-200 bg-stone-50/60 px-5 sm:px-8 py-4 text-sm" aria-live="polite">
        {st.status === "idle" && (
          <p className="text-xs text-stone-500">
            Click an underlined legal term, or select one, for a quick explanation. It runs on Gemini Nano when available (Firebase AI Logic
            PREFER_ON_DEVICE), and text containing a client identity is never sent.
          </p>
        )}
        {st.status === "loading" && <p className="text-stone-500">Explaining “{st.term}”…</p>}
        {st.status === "error" && (
          <p role="alert" className="text-stone-700">
            {st.message}
          </p>
        )}
        {st.status === "done" && (
          <div className="space-y-1">
            <p className="flex flex-wrap items-center gap-2 text-lg font-light tracking-tight text-stone-900">
              {st.result.term} <SourceBadge source={st.result.source} />
              <span className="font-mono text-xs font-normal text-stone-500">{st.result.latencyMs} ms</span>
            </p>
            <p className="leading-relaxed text-stone-700">{st.result.text}</p>
          </div>
        )}
      </div>
    </section>
  );
}
