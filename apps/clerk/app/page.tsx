import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { STEPS } from "@/lib/landing-content";

export default function Landing() {
  return (
    <main>
      <Hero />
      <Stats />

      <ol className="mx-auto grid max-w-6xl gap-px overflow-hidden border-x border-stone-200 bg-stone-200 md:grid-cols-2 lg:grid-cols-4" aria-label="How identity-split inference works">
        {STEPS.map((s) => (
          <li key={s.n} className="flex flex-col bg-stone-50 p-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-accent-800">{s.n}</span>
              <span className="rounded border border-stone-300 px-1.5 py-0.5 uppercase tracking-wide text-stone-500">{s.tag}</span>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-stone-900">{s.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{s.body}</p>
            <div className="mt-5 flex items-center gap-2 rounded border border-stone-200 bg-white px-3 py-2 font-mono text-xs">
              <span className="truncate text-stone-500">{s.from}</span>
              <span aria-hidden className="text-stone-400">→</span>
              <span className="truncate text-stone-900">{s.to}</span>
            </div>
          </li>
        ))}
      </ol>

      <p className="mx-auto max-w-6xl border-x border-t border-stone-200 px-6 py-6 font-mono text-xs text-stone-500">
        Firebase AI Logic hybrid inference · Gemini Nano on-device for detection · Gemini in the cloud for reasoning
      </p>
    </main>
  );
}
