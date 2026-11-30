import type { ReactNode } from "react";

/** Large rounded panel with a thin border and a blurred colour glow behind its content. */
export function GlowCard({
  children,
  tone = "warm",
  className = "",
}: {
  children: ReactNode;
  tone?: "warm" | "cool";
  className?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white">
      <div aria-hidden className={`splita-glow splita-glow-${tone}`} />
      <div className={`relative ${className}`}>{children}</div>
    </div>
  );
}
