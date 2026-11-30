import { GlowCard } from "@/components/landing/glow-card";
import { PillButton } from "@/components/landing/pill-button";
import { Em } from "@/components/landing/section";
import { GITHUB_URL } from "@/lib/landing-content";
import { DEMO_MATTER_ID } from "@/lib/matters";

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-h" className="mx-auto max-w-6xl px-6 pb-16 pt-8">
      <GlowCard className="flex flex-col items-center px-6 py-20 text-center">
        <h2 id="cta-h" className="max-w-2xl text-4xl font-light leading-tight tracking-tight text-stone-900 sm:text-5xl">
          Cloud AI on client files. <Em>Without the risk.</Em>
        </h2>
        <p className="mt-5 max-w-lg text-stone-600">Open the demo matter and watch every identity get split off before the cloud is asked.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href={`/workspace?matter=${DEMO_MATTER_ID}`}>Open workspace</PillButton>
          <PillButton href={GITHUB_URL} variant="ghost" external>
            View on GitHub
          </PillButton>
        </div>
      </GlowCard>
      <footer className="mt-12 flex flex-col justify-between gap-2 font-mono text-xs text-stone-500 sm:flex-row">
        <span>Firebase AI Logic hybrid inference · Gemini Nano on device · Gemini in the cloud</span>
        <span>Not legal advice.</span>
      </footer>
    </section>
  );
}
