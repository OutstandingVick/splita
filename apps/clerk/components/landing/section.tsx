import type { ReactNode } from "react";

/** Italic, dimmer phrase inside a headline ("For real *businesses*"). */
export function Em({ children }: { children: ReactNode }) {
  return <em className="italic text-stone-500">{children}</em>;
}

/** One landing section: small mono eyebrow, large light-weight headline, then content. */
export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="splita-reveal mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">{eyebrow}</p>
      <h2 id={`${id}-h`} className="mt-4 max-w-3xl text-4xl font-light leading-tight tracking-tight text-stone-900 sm:text-5xl">
        {title}
      </h2>
      <div className="mt-12">{children}</div>
    </section>
  );
}
