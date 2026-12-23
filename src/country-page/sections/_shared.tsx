"use client";
// sections/_shared.tsx
// Country-page primitives. The look (Section, SectionHead, Pin, pastel TONE, Reveal,
// Highlight) is re-used from the ecommerce city template so every Bixeltek template
// reads as one system: bx-* tokens, Inter headings, Poppins body, pinned pastel cards.

import * as React from "react";
import { animate, useInView } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Building2, CalendarDays, CreditCard, Factory, FileText, Gauge, GraduationCap, Hammer,
  Languages, Lock, MapPin, Megaphone, MessageCircle, Plane, Receipt, Rocket, Scale, School, Search,
  ShieldCheck, ShoppingBag, Smartphone, Sparkles, Stethoscope, Store, Table2, TrendingUp, Truck,
  Users, UtensilsCrossed, Wallet, Workflow, Car, Cpu, Activity, Gem, Shirt, Ship, Monitor, Package, Boxes, Home, Settings, Globe, Laptop, type LucideIcon,
} from "lucide-react";
import type { IconName, SourceRef } from "../types";
import { cx } from "@/ecommerce-development/sections/_shared";

import {
  CONTAINER, Eyebrow, Highlight, Pin, Reveal, Section, TONE, TONES, toneAt, PlaceholderTag,
} from "@/ecommerce-development/sections/_shared";

export {
  cx, CONTAINER, Eyebrow, Highlight, Pin, Reveal, Section, TONE, TONES, toneAt, PlaceholderTag,
};

export function SectionHead({
  eyebrow, title, intro, dark, align = "left", className,
}: { eyebrow: string; title: string; intro?: string; dark?: boolean; align?: "left" | "center"; className?: string }) {
  return (
    <Reveal className={cx("max-w-5xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={cx(
          "mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-bx-ink"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cx("mt-5 font-poppins text-base leading-relaxed md:text-lg", dark ? "text-white/65" : "text-bx-muted", align === "center" && "mx-auto")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

const ICONS: Record<IconName, LucideIcon> = {
  "map-pin": MapPin, message: MessageCircle, megaphone: Megaphone, gauge: Gauge, languages: Languages,
  sheet: Table2, wallet: Wallet, truck: Truck, shield: ShieldCheck, smartphone: Smartphone,
  receipt: Receipt, calendar: CalendarDays, store: Store, bag: ShoppingBag, stethoscope: Stethoscope,
  school: School, building: Building2, factory: Factory, utensils: UtensilsCrossed, rocket: Rocket,
  scale: Scale, hammer: Hammer, trending: TrendingUp, workflow: Workflow, search: Search,
  sparkles: Sparkles, users: Users, lock: Lock, file: FileText, bell: Bell,
  "credit-card": CreditCard, plane: Plane, "briefcase-business": BriefcaseBusiness,
  "shopping-bag": ShoppingBag, "graduation-cap": GraduationCap, "building-2": Building2,
  car: Car, cpu: Cpu, activity: Activity, gem: Gem, shirt: Shirt, ship: Ship,
  monitor: Monitor, package: Package, boxes: Boxes, home: Home,
  settings: Settings, globe: Globe, laptop: Laptop,
};

export const Icon = ({ name, className }: { name: IconName; className?: string }) => {
  const I = ICONS[name] ?? Sparkles;
  return <I className={className} aria-hidden strokeWidth={1.9} />;
};

/** Pill CTA (same family as BookButton) that scrolls to an anchor, usually the form. */
export function CtaLink({
  label, href = "#start", variant = "primary", className, source,
}: { label: string; href?: string; variant?: "primary" | "ink" | "white"; className?: string; source?: string }) {
  const skin = {
    primary: "bg-bx-primary text-white shadow-[0_14px_34px_-10px_rgb(var(--bx-primary)/.7)] hover:bg-bx-deep",
    ink: "bg-bx-ink text-white shadow-[0_10px_30px_-12px_rgba(8,8,12,0.6)] hover:bg-bx-primary",
    white: "bg-white text-bx-ink shadow-[0_14px_40px_-12px_rgb(var(--bx-primary)/.8)] hover:bg-bx-soft",
  }[variant];
  const puck = variant === "white" ? "bg-bx-primary text-white" : "bg-white text-bx-ink";
  return (
    <a
      href={href}
      data-cta-source={source}
      className={cx(
        "group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-poppins text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary focus-visible:ring-offset-2 md:text-[15px]",
        skin, className
      )}
    >
      <span className="py-1.5">{label}</span>
      <span className={cx("grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5", puck)}>
        <ArrowRight className="h-4 w-4" />
      </span>
    </a>
  );
}

/** Small "Source ↗" chip. Every figure on the page carries one. */
export function SourceLink({ source, dark, className }: { source: SourceRef; dark?: boolean; className?: string }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      title={source.label}
      className={cx(
        "group inline-flex max-w-full items-center gap-1 font-poppins text-[11px] leading-snug underline decoration-dotted underline-offset-2 transition-colors",
        dark ? "text-white/45 hover:text-white/80" : "text-bx-muted/80 hover:text-bx-deep",
        className
      )}
    >
      <span className="truncate">{source.label}</span>
      <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

/** Animated number that counts up once in view. Renders the final value for SSR / no-JS. */
export function CountUp({ value, decimals = 0, className }: { value: number; decimals?: number; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const fmt = React.useCallback((n: number) => n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }), [decimals]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { el.textContent = fmt(v); },
    });
    return () => controls.stop();
  }, [inView, value, fmt]);

  return <span ref={ref} className={className}>{fmt(value)}</span>;
}

/**
 * Renders copy and marks unresolved "[...]" placeholders (e.g. [X working days])
 * so they are impossible to miss in dev. In production they render as plain text.
 */
export function Copy({ text }: { text: string }) {
  if (process.env.NODE_ENV === "production" || !text.includes("[")) return <>{text}</>;
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <mark key={i} className="rounded bg-amber-200 px-1 text-amber-950" title="Placeholder: confirm before launch">{p}</mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  );
}
