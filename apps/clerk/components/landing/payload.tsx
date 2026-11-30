import { GlowCard } from "@/components/landing/glow-card";
import { Em, Section } from "@/components/landing/section";
import { PAYLOAD, parsePayload } from "@/lib/landing-content";

const segments = parsePayload(PAYLOAD);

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
      </GlowCard>
    </Section>
  );
}
