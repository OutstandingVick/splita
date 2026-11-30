import Link from "next/link";
import type { ReactNode } from "react";

const BASE = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";
const VARIANT = {
  primary: "bg-accent-600 text-stone-50 hover:bg-accent-800",
  ghost: "border border-stone-300 text-stone-800 hover:border-stone-500 hover:text-stone-900",
} as const;

/** Fully rounded call-to-action. External links open in a new tab. */
export function PillButton({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANT;
  external?: boolean;
}) {
  const cls = `${BASE} ${VARIANT[variant]}`;
  const body = (
    <>
      {children}
      {variant === "primary" && <span aria-hidden>→</span>}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}
