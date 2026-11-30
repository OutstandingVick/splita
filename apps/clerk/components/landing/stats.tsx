import { GlowCard } from "@/components/landing/glow-card";
import { Em, Section } from "@/components/landing/section";
import { STATS } from "@/lib/landing-content";

export function Stats() {
  return (
    <Section id="proof" eyebrow="By the numbers" title={<>Cloud answers. <Em>Zero names.</Em></>}>
      <GlowCard className="grid divide-stone-200 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
        {STATS.map((s) => (
          <div key={s.label} className="p-8">
            <p className="text-6xl font-light tabular-nums tracking-tight text-stone-900">
              {s.value}
              {s.unit && <span className="ml-2 text-2xl text-stone-500">{s.unit}</span>}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">{s.label}</p>
          </div>
        ))}
      </GlowCard>
    </Section>
  );
}
