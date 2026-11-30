"use client";

import { type FormEvent, useState } from "react";
import { DEMO_MATTER_ID, type Matter } from "@/lib/matters";

export function MatterList({
  matters,
  selectedId,
  onSelect,
  onCreate,
}: {
  matters: readonly Matter[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: (title: string) => void;
}) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    onCreate(title);
    setTitle("");
    setAdding(false);
  }

  return (
    <nav aria-label="Matters" className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white">
      <div aria-hidden className="splita-glow splita-glow-warm splita-glow-soft" />
      <div className="relative flex items-end justify-between gap-3 border-b border-stone-200 px-5 py-5">
        <h2 className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">Matters</span>
          <span className="text-3xl font-light tabular-nums tracking-tight text-stone-900">{matters.length}</span>
        </h2>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          aria-expanded={adding}
          className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-stone-500 hover:text-stone-900"
        >
          {adding ? "Cancel" : "+ New"}
        </button>
      </div>
      {adding && (
        <form onSubmit={submit} className="relative flex gap-2 border-b border-stone-200 p-3">
          <input
            autoFocus
            aria-label="Matter name"
            placeholder="e.g. Bello tenancy"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setAdding(false)}
            className="min-w-0 flex-1 rounded-full border border-stone-300 bg-stone-50 px-4 py-2 text-sm outline-none focus:border-stone-500"
          />
          <button type="submit" className="rounded-full bg-accent-600 px-4 text-xs font-medium text-stone-50 hover:bg-accent-800">
            Add
          </button>
        </form>
      )}
      <ul className="relative flex-1 space-y-1 overflow-y-auto p-2">
        {matters.map((m) => {
          const active = m.id === selectedId;
          return (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => onSelect(m.id)}
                aria-current={active ? "true" : undefined}
                className={`group flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-colors ${active ? "border-stone-300 bg-stone-100" : "border-transparent hover:bg-stone-100"}`}
              >
                <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${active ? "bg-accent-600" : "bg-stone-300 group-hover:bg-stone-400"}`} />
                <span className="min-w-0">
                  <span className={`block truncate text-sm ${active ? "text-stone-900" : "text-stone-700"}`}>{m.title}</span>
                  <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-stone-500">
                    {m.id === DEMO_MATTER_ID ? "Demo matter" : `Updated ${new Date(m.updatedAt).toLocaleDateString()}`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="relative border-t border-stone-200 px-5 py-4 text-xs leading-relaxed text-stone-500">
        Matters and their identity vaults live only in this browser, one vault per matter.
      </p>
    </nav>
  );
}
