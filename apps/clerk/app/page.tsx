import { ClosingCta } from "@/components/landing/closing-cta";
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

      <ClosingCta />
    </main>
  );
}
