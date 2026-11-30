"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { DEMO_MATTER_ID } from "@/lib/matters";

const NAV = [
  { href: "/workspace", label: "Workspace", external: false },
  { href: "/receipts", label: "Receipts", external: false },
  { href: "/#how", label: "How it works", external: false },
  { href: "https://github.com/OutstandingVick/splita", label: "GitHub", external: true },
] as const;

const PILL = "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 text-[17px] font-medium tracking-tight text-stone-900">
      <svg aria-hidden viewBox="0 0 512 512" className="h-8 w-8 rounded-[9px] ring-1 ring-stone-300">
        <rect width="512" height="512" rx="112" fill="#000" />
        <g fill="none" stroke="#fff" strokeWidth="48">
          <path d="M171 151 A50 50 0 1 0 128 226 A50 50 0 1 1 85 301" />
          <path d="M213 102 V410" />
          <circle cx="313" cy="226" r="100" />
        </g>
      </svg>
      splita
    </Link>
  );
}

function NavLinks({ path, onNavigate = () => {}, className }: { path: string | null; onNavigate?: () => void; className: string }) {
  return (
    <>
      {NAV.map((n) => {
        const active = !n.external && !n.href.includes("#") && path?.startsWith(n.href);
        const cls = `${className} transition-colors ${active ? "text-stone-900" : "text-stone-500 hover:text-stone-900"}`;
        return n.external ? (
          <a key={n.href} href={n.href} target="_blank" rel="noreferrer" className={cls} onClick={onNavigate}>
            {n.label}
          </a>
        ) : (
          <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className={cls} onClick={onNavigate}>
            {n.label}
          </Link>
        );
      })}
    </>
  );
}

/** Floating pill navbar. Below md the links fold into a menu; logo and CTA stay visible. */
export function SiteHeader({ status }: { status?: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="sticky top-0 z-30 px-4 pt-3">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-stone-200 bg-stone-50/75 shadow-lg shadow-black/40 backdrop-blur-md">
        <div className="flex h-16 items-center gap-4 pl-4 pr-3 sm:pl-6 md:gap-8">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            <NavLinks path={path} className="rounded-full px-3 py-2 text-sm" />
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">{status}</div>
            <Link href={`/workspace?matter=${DEMO_MATTER_ID}`} className={`${PILL} bg-accent-600 text-stone-50 hover:bg-accent-800`}>
              Open workspace
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 text-stone-700 hover:text-stone-900 md:hidden"
            >
              <span aria-hidden className="text-lg leading-none">
                {open ? "×" : "≡"}
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Main" className="flex flex-col gap-1 border-t border-stone-200 px-4 pb-4 pt-2 md:hidden">
            <NavLinks path={path} onNavigate={() => setOpen(false)} className="rounded-full px-3 py-2.5 text-base" />
            <div className="px-3 pt-2 sm:hidden">{status}</div>
          </nav>
        )}
      </div>
    </header>
  );
}
