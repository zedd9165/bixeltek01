"use client";
// sections/_newSectionParts.tsx
// Small helpers shared by LocalMarket, Compliance, Growth and WhyBixeltek.
// Same colour language as LocalCollections.tsx, so the new sections sit naturally between the old ones.
//
// CTA WIRING: your existing sections pass a `source` string to a lead/booking handler. These components do the same through
// the optional `onCta(source)` prop. If you already have a CTA button component in _shared, swap <CtaButton> for it.

import { ArrowRight } from "lucide-react";
import { cx } from "./_shared";

export const CARD_THEMES = [
  {
    iconBg: "bg-purple-50 border-purple-200 text-purple-600",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
    glow: "from-purple-500/10 via-indigo-500/5 to-transparent",
    accent: "from-transparent via-purple-500/40 to-transparent",
    border: "border-purple-100 hover:border-purple-300",
    dot: "bg-purple-500",
  },
  {
    iconBg: "bg-blue-50 border-blue-200 text-blue-600",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    glow: "from-blue-500/10 via-sky-500/5 to-transparent",
    accent: "from-transparent via-blue-500/40 to-transparent",
    border: "border-blue-100 hover:border-blue-300",
    dot: "bg-blue-500",
  },
  {
    iconBg: "bg-amber-50 border-amber-200 text-amber-600",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    glow: "from-amber-500/10 via-yellow-500/5 to-transparent",
    accent: "from-transparent via-amber-500/40 to-transparent",
    border: "border-amber-100 hover:border-amber-300",
    dot: "bg-amber-500",
  },
  {
    iconBg: "bg-emerald-50 border-emerald-200 text-emerald-600",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glow: "from-emerald-500/10 via-teal-500/5 to-transparent",
    accent: "from-transparent via-emerald-500/40 to-transparent",
    border: "border-emerald-100 hover:border-emerald-300",
    dot: "bg-emerald-500",
  },
  {
    iconBg: "bg-rose-50 border-rose-200 text-rose-600",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    glow: "from-rose-500/10 via-pink-500/5 to-transparent",
    accent: "from-transparent via-rose-500/40 to-transparent",
    border: "border-rose-100 hover:border-rose-300",
    dot: "bg-rose-500",
  },
  {
    iconBg: "bg-cyan-50 border-cyan-200 text-cyan-600",
    badge: "bg-cyan-50 text-cyan-700 border-cyan-200",
    glow: "from-cyan-500/10 via-sky-500/5 to-transparent",
    accent: "from-transparent via-cyan-500/40 to-transparent",
    border: "border-cyan-100 hover:border-cyan-300",
    dot: "bg-cyan-500",
  },
] as const;

export type Cta = { label: string; source: string; href?: string };

/** Primary button used at the foot of each new section. Renders a link when `href` is set, otherwise a button. */
export function CtaButton({
  cta,
  onCta,
  tone = "dark",
  className,
}: {
  cta: Cta;
  onCta?: (source: string) => void;
  tone?: "dark" | "light";
  className?: string;
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-6 py-3 font-poppins text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary focus-visible:ring-offset-2";
  const look =
    tone === "dark"
      ? "bg-[#08080C] text-white shadow-[0_12px_30px_rgba(8,8,12,0.25)] hover:shadow-[0_18px_40px_rgba(8,8,12,0.3)]"
      : "bg-white text-[#08080C] shadow-[0_12px_30px_rgba(255,255,255,0.15)]";
  const inner = (
    <>
      {cta.label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </>
  );
  if (cta.href) {
    return (
      <a href={cta.href} onClick={() => onCta?.(cta.source)} className={cx(base, look, className)}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => onCta?.(cta.source)} className={cx(base, look, className)}>
      {inner}
    </button>
  );
}

/** Soft ambient glow used behind every glass card, copied from LocalCollections. */
export function CardGlow({ gradient, accent }: { gradient: string; accent?: string }) {
  return (
    <>
      <div
        aria-hidden
        className={cx(
          "pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gradient-to-br blur-2xl transition-transform duration-500 group-hover:scale-125",
          gradient
        )}
      />
      {accent && (
        <div
          aria-hidden
          className={cx(
            "pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            accent
          )}
        />
      )}
    </>
  );
}