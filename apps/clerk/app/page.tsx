import { HowItWorks } from "@/components/landing/how-it-works";
import { Hero } from "@/components/landing/hero";
import { Payload } from "@/components/landing/payload";
import { Stats } from "@/components/landing/stats";

export default function Landing() {
  return (
    <main>
      <Hero />
      <Stats />

      <HowItWorks />
      <Payload />

      <p className="mx-auto max-w-6xl border-x border-t border-stone-200 px-6 py-6 font-mono text-xs text-stone-500">
        Firebase AI Logic hybrid inference · Gemini Nano on-device for detection · Gemini in the cloud for reasoning
      </p>
    </main>
  );
}
