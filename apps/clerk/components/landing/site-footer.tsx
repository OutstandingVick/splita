import Link from "next/link";
import { GITHUB_URL } from "@/lib/landing-content";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Workspace", href: "/workspace" },
      { label: "Receipts", href: "/receipts" },
      { label: "How it works", href: "/#how" },
    ],
  },
  {
    title: "Built with",
    links: [
      { label: "Firebase AI Logic", href: "https://firebase.google.com/docs/ai-logic" },
      { label: "Gemini Nano", href: "https://developer.chrome.com/docs/ai/built-in" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: GITHUB_URL },
      { label: "README", href: `${GITHUB_URL}#readme` },
    ],
  },
] as const;

function FooterLink({ label, href }: { label: string; href: string }) {
  const external = href.startsWith("http");
  const cls = "text-sm text-stone-500 transition-colors hover:text-stone-900";
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {label} <span aria-hidden>↗</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}

/** Landing footer: link columns, then a big logo lockup beside one line about Splita. */
export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12">
      <div className="grid gap-10 border-t border-stone-200 py-12 sm:grid-cols-3">
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">{c.title}</p>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <FooterLink {...l} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid items-end gap-10 border-t border-stone-200 pt-12 md:grid-cols-2">
        <div className="flex items-center gap-5 sm:gap-8" aria-label="Splita">
          <svg aria-hidden viewBox="0 0 512 512" className="h-24 w-24 shrink-0 sm:h-36 sm:w-36">
            <rect width="512" height="512" rx="112" fill="#f5f5f5" />
            <g fill="none" stroke="#0a0a0a" strokeWidth="48">
              <path d="M171 151 A50 50 0 1 0 128 226 A50 50 0 1 1 85 301" />
              <path d="M213 102 V410" />
              <circle cx="313" cy="226" r="100" />
            </g>
          </svg>
          <span className="text-7xl font-medium leading-none tracking-tighter text-stone-900 sm:text-9xl">splita</span>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">What it is</p>
          <p className="mt-4 max-w-md text-stone-700">Cloud AI on client files. Names stay on your device.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200 pt-6 text-sm text-stone-500">
            <span>Apache-2.0</span>
            <span>Not legal advice</span>
            <span>© {new Date().getFullYear()} Splita</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
