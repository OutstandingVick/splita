import { Em, Section } from "@/components/landing/section";
import { STEPS } from "@/lib/landing-content";

export function HowItWorks() {
  return (
    <Section id="how" eyebrow="How it works" title={<>Names stay home. <Em>Reasoning travels.</Em></>}>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <li key={s.n} className="flex flex-col rounded-3xl border border-stone-200 bg-white p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-accent-800">{s.n}</span>
              <span className="rounded-full border border-stone-300 px-2.5 py-0.5 font-mono text-[11px] text-stone-500">{s.tag}</span>
            </div>
            <h3 className="mt-6 text-xl font-normal text-stone-900">{s.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{s.body}</p>
            <div className="mt-6 flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 font-mono text-xs">
              <span className="truncate text-stone-500">{s.from}</span>
              <span aria-hidden className="text-stone-400">
                →
              </span>
              <span className="truncate text-stone-900">{s.to}</span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
