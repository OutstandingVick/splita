import { PillButton } from "@/components/landing/pill-button";
import { StatusBadge } from "@/components/device-status";
import { Em } from "@/components/landing/section";
import { GITHUB_URL, HERO } from "@/lib/landing-content";
import { DEMO_MATTER_ID } from "@/lib/matters";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="splita-crosshair absolute inset-0" />
      <div className="splita-reveal relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-16 text-center sm:pb-24 sm:pt-28">
        <p className="flex items-center gap-3 text-sm text-stone-600">
          <span className="font-semibold text-stone-900">splita</span>
          <span aria-hidden className="text-stone-400">
            +
          </span>
          <span>Firebase AI Logic</span>
        </p>
        <h1 className="mt-8 text-5xl font-light leading-[1.05] tracking-tight text-stone-900 sm:text-7xl">
          Manual redaction,
          <br />
          <Em>automated.</Em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">{HERO.sub}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href={`/workspace?matter=${DEMO_MATTER_ID}`}>Open workspace</PillButton>
          <PillButton href={GITHUB_URL} variant="ghost" external>
            View on GitHub
          </PillButton>
        </div>
        <div className="mt-8">
          <StatusBadge />
        </div>
      </div>
    </section>
  );
}
