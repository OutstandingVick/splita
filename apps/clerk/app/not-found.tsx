import { PillButton } from "@/components/landing/pill-button";
import { Em } from "@/components/landing/section";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden">
      <div aria-hidden className="splita-crosshair absolute inset-0" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">404</p>
        <h1 className="mt-4 text-5xl font-light leading-tight tracking-tight text-stone-900 sm:text-6xl">
          Nothing here. <Em>Nothing sent.</Em>
        </h1>
        <p className="mt-5 max-w-md text-stone-600">This page doesn&apos;t exist. Your matters are still safe on this device.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href="/workspace">Open workspace</PillButton>
          <PillButton href="/" variant="ghost">
            Back home
          </PillButton>
        </div>
      </div>
    </main>
  );
}
