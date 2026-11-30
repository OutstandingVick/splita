import { GlowCard } from "@/components/landing/glow-card";
import { Em, Section } from "@/components/landing/section";
import { PAYLOAD, parsePayload, standInStats } from "@/lib/landing-content";

const segments = parsePayload(PAYLOAD);
const totals = standInStats(segments);

export function Payload() {
  return (
    <Section id="payload" eyebrow="The cloud's view" title={<>What Gemini reads. <Em>Nothing more.</Em></>}>
      <GlowCard tone="cool">
        <div className="flex items-center gap-2 border-b border-stone-200 px-6 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="ml-3 font-mono text-xs text-stone-500">$ splita ask --matter ogunleye-v-zenith-bank</span>
        </div>
        <p className="p-6 font-mono text-[14px] leading-7 text-stone-700 sm:p-8">
          {segments.map((s, i) =>
            s.kind === "standin" ? (
              <span key={i} className="rounded bg-rules px-1 text-rules-ink">
                {s.text}
              </span>
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500 sm:px-8">
          <span>
            <span className="text-stone-900">{totals.total}</span> stand-ins
          </span>
          <span>
            <span className="text-stone-900">{totals.distinct}</span> identities
          </span>
          <span>
            <span className="text-stone-900">0</span> real names
          </span>
        </div>
      </GlowCard>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-stone-500">
        <span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-rules align-middle" />
        Stand-ins replace people, companies, amounts and places. Courts, agencies and statutes stay visible, because the model
        needs that public context to reason.
      </p>
    </Section>
  );
}
