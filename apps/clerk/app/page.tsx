import Link from "next/link";
import { StatusBadge } from "@/components/device-status";
import { GITHUB_URL, HERO, STEPS } from "@/lib/landing-content";
import { DEMO_MATTER_ID } from "@/lib/matters";

function Ph({ children }: { children: string }) {
  return <span className="rounded bg-rules px-1 text-rules-ink">{children}</span>;
}

export default function Landing() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-stone-200">
        <div aria-hidden className="splita-grid absolute inset-0" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-16 pt-20 text-center">
          <StatusBadge />
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-stone-900 sm:text-6xl">{HERO.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
            {HERO.sub}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/workspace?matter=${DEMO_MATTER_ID}`}
              className="rounded-md bg-accent-600 px-5 py-2.5 text-sm font-semibold text-stone-50 hover:bg-accent-800"
            >
              Open workspace
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-800 hover:border-stone-500"
            >
              View on GitHub
            </a>
          </div>

          <div className="mt-12 w-full overflow-hidden rounded-lg border border-stone-200 bg-white text-left shadow-2xl shadow-black/60">
            <div className="flex items-center gap-2 border-b border-stone-200 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
              <span className="ml-3 font-mono text-xs text-stone-500">what the cloud receives</span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap p-5 font-mono text-[13px] leading-6 text-stone-700">
              <span className="text-stone-500">$ </span>
              <span className="text-stone-900">splita ask --matter ogunleye-v-zenith</span>
              {"\n"}
              <span className="text-accent-800">✓</span> detect · pseudonymize · verify <span className="text-stone-500">on-device</span>
              {"\n"}
              <span className="text-stone-500">→ payload</span>
              {"\n\n"}I act for <Ph>EMPLOYEE_1</Ph> (the Employee), who was employed by <Ph>EMPLOYER_1</Ph> as a relationship manager from
              March 2019. <Ph>EMPLOYEE_1</Ph> was born on <Ph>DOB_1</Ph> and earned a monthly salary of <Ph>AMOUNT_NGN_MID_1</Ph>. … Please
              advise on a claim at the National Industrial Court in <Ph>CITY_NG_2</Ph>.
            </pre>
          </div>
        </div>
      </section>

      <ol className="mx-auto grid max-w-6xl gap-px overflow-hidden border-x border-stone-200 bg-stone-200 md:grid-cols-2 lg:grid-cols-4" aria-label="How identity-split inference works">
        {STEPS.map((s) => (
          <li key={s.n} className="flex flex-col bg-stone-50 p-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-accent-800">{s.n}</span>
              <span className="rounded border border-stone-300 px-1.5 py-0.5 uppercase tracking-wide text-stone-500">{s.tag}</span>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-stone-900">{s.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{s.body}</p>
            <div className="mt-5 flex items-center gap-2 rounded border border-stone-200 bg-white px-3 py-2 font-mono text-xs">
              <span className="truncate text-stone-500">{s.from}</span>
              <span aria-hidden className="text-stone-400">→</span>
              <span className="truncate text-stone-900">{s.to}</span>
            </div>
          </li>
        ))}
      </ol>

      <p className="mx-auto max-w-6xl border-x border-t border-stone-200 px-6 py-6 font-mono text-xs text-stone-500">
        Firebase AI Logic hybrid inference · Gemini Nano on-device for detection · Gemini in the cloud for reasoning
      </p>
    </main>
  );
}
