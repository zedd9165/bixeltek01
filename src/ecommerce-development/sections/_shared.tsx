"use client";
// sections/_shared.tsx
// One place for the ecommerce template's look. Uses the same Bixeltek tokens as the
// mobile-app city pages (bx-* colours from mobile-app-development/theme.css), Inter
// headings + Poppins body, and the pastel "pinned card" family from the Meta Ads pages.

import * as React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle, Store, Gauge, Layers, Megaphone, Database, Smartphone, Package,
  Plug, Search, Route, ShieldCheck, Wallet, Truck, Receipt, Bell, Gem, Shirt,
  Utensils, Boxes, Rocket, ArrowRight, Car, Cpu, Factory, Activity, Ship,
  RefreshCw, FileText, MessageSquare, Users, ShoppingCart, Monitor, ShoppingBag,
  Image as ImageIcon, Code2,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../types";

export const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

/** Booking-modal hook: pass your own handler from the page. `source` = analytics tag. */
export type OnBook = (source: string) => void;

export const CONTAINER = "mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8";

/* ───────── icons (data stores names, not components) ───────── */
const ICONS: Record<IconName, LucideIcon> = {
  message: MessageCircle, store: Store, gauge: Gauge, layers: Layers, megaphone: Megaphone,
  database: Database, smartphone: Smartphone, package: Package, plug: Plug, search: Search,
  route: Route, shield: ShieldCheck, wallet: Wallet, truck: Truck, receipt: Receipt, bell: Bell,
  gem: Gem, shirt: Shirt, utensils: Utensils, boxes: Boxes, rocket: Rocket,
  car: Car, cpu: Cpu, factory: Factory, activity: Activity, ship: Ship, "refresh-cw": RefreshCw,
  "file-text": FileText, "message-square": MessageSquare, "messages-square": MessageSquare,
  users: Users, "shopping-cart": ShoppingCart,
  monitor: Monitor, "shopping-bag": ShoppingBag,
  image: ImageIcon, code: Code2,
};
export const Icon = ({ name, className }: { name: IconName | string; className?: string }) => {
  const I = ICONS[name as IconName] ?? Store;
  return <I className={className} aria-hidden strokeWidth={1.9} />;
};

/* ───────── pastel tones shared by every section ───────── */
export type Tone = "violet" | "peach" | "mint" | "blue" | "rose";
export const TONES: Tone[] = ["violet", "peach", "mint", "blue", "rose"];
export const TONE: Record<Tone, { card: string; icon: string; pin: string; text: string; chip: string; solid: string }> = {
  violet: {
    card: "border-violet-100 bg-gradient-to-br from-violet-50 to-[#EDE4FF]",
    icon: "bg-bx-primary text-white",
    pin: "from-violet-300 to-bx-primary shadow-[0_6px_14px_-2px_rgba(103,14,247,0.55)]",
    text: "text-violet-900/70", chip: "border-violet-200 bg-white/70 text-violet-800", solid: "#670EF7",
  },
  peach: {
    card: "border-orange-100 bg-gradient-to-br from-orange-50 to-[#FFE4CC]",
    icon: "bg-orange-500 text-white",
    pin: "from-orange-300 to-orange-600 shadow-[0_6px_14px_-2px_rgba(234,88,12,0.55)]",
    text: "text-orange-900/70", chip: "border-orange-200 bg-white/70 text-orange-800", solid: "#F97316",
  },
  mint: {
    card: "border-emerald-100 bg-gradient-to-br from-emerald-50 to-[#D6F5E6]",
    icon: "bg-emerald-600 text-white",
    pin: "from-emerald-300 to-emerald-600 shadow-[0_6px_14px_-2px_rgba(5,150,105,0.55)]",
    text: "text-emerald-900/70", chip: "border-emerald-200 bg-white/70 text-emerald-800", solid: "#059669",
  },
  blue: {
    card: "border-blue-100 bg-gradient-to-br from-blue-50 to-[#DAE4FF]",
    icon: "bg-blue-600 text-white",
    pin: "from-sky-300 to-blue-600 shadow-[0_6px_14px_-2px_rgba(37,99,235,0.55)]",
    text: "text-blue-900/70", chip: "border-blue-200 bg-white/70 text-blue-800", solid: "#2563EB",
  },
  rose: {
    card: "border-rose-100 bg-gradient-to-br from-rose-50 to-[#FFDAE5]",
    icon: "bg-rose-500 text-white",
    pin: "from-pink-300 to-rose-500 shadow-[0_6px_14px_-2px_rgba(225,29,72,0.5)]",
    text: "text-rose-900/70", chip: "border-rose-200 bg-white/70 text-rose-800", solid: "#F43F5E",
  },
};
export const toneAt = (i: number) => TONE[TONES[i % TONES.length]];

/** The glossy pin that sits on top of pastel cards (same as Meta Ads city pages). */
export function Pin({ tone, x = 50 }: { tone: Tone; x?: number }) {
  return (
    <span aria-hidden className="pointer-events-none absolute -top-2.5 z-10 -translate-x-1/2" style={{ left: `${x}%` }}>
      <span className={cx("relative block h-5 w-5 rounded-full bg-gradient-to-b", TONE[tone].pin)}>
        <span className="absolute left-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-white/60 blur-[1px]" />
      </span>
    </span>
  );
}

/* ───────── motion ───────── */
export function Reveal({ children, delay = 0, className, y = 22 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── type ───────── */
export function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur",
        dark ? "border-white/15 bg-white/5 text-white/80" : "border-bx-line bg-white/80 text-bx-deep"
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", dark ? "bg-bx-pink" : "bg-bx-primary")} />
      {children}
    </span>
  );
}

/** Wraps `highlight` (if present in `text`) in the brand gradient. */
export function Highlight({ text, highlight, dark }: { text: string; highlight?: string; dark?: boolean }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const i = text.indexOf(highlight);
  return (
    <>
      {text.slice(0, i)}
      <span
        className={cx(
          "bg-clip-text text-transparent",
          dark ? "bg-gradient-to-r from-[#C9B3FF] via-[#E9A8FF] to-bx-pink" : "bg-gradient-to-r from-bx-primary via-violet-500 to-fuchsia-500"
        )}
      >
        {highlight}
      </span>
      {text.slice(i + highlight.length)}
    </>
  );
}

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
        <p className={cx("mt-5 font-poppins text-base leading-relaxed md:text-lg", dark ? "text-white/65" : "text-bx-muted", align === "center" && "mx-auto max-w-3xl")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

export function Section({
  children, tone = "light", id, className,
}: { children: React.ReactNode; tone?: "light" | "tint" | "dark"; id?: string; className?: string }) {
  return (
    <section
      id={id}
      className={cx(
        "relative scroll-mt-24 overflow-hidden py-20 font-poppins lg:py-28",
        tone === "dark" ? "bg-bx-night text-white" : tone === "tint" ? "bg-bx-tint text-bx-ink" : "bg-white text-bx-ink",
        className
      )}
    >
      <div className={cx(CONTAINER, "relative")}>{children}</div>
    </section>
  );
}

/* ───────── CTA (pill with arrow puck, same family as Meta Ads CtaButton) ───────── */
export function BookButton({
  label, source, onBook, variant = "primary", className,
}: {
  label: string; source: string; onBook: OnBook;
  variant?: "primary" | "ink" | "white"; className?: string;
}) {
  const skin = {
    primary: "bg-bx-primary text-white shadow-[0_14px_34px_-10px_rgb(var(--bx-primary)/.7)] hover:bg-bx-deep",
    ink: "bg-bx-ink text-white shadow-[0_10px_30px_-12px_rgba(8,8,12,0.6)] hover:bg-bx-primary",
    white: "bg-white text-bx-ink shadow-[0_14px_40px_-12px_rgb(var(--bx-primary)/.8)] hover:bg-bx-soft",
  }[variant];
  const puck = variant === "white" ? "bg-bx-primary text-white" : "bg-white text-bx-ink";
  return (
    <button
      type="button"
      onClick={() => onBook(source)}
      className={cx(
        "group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-poppins text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary focus-visible:ring-offset-2 md:text-[15px]",
        skin, className
      )}
    >
      <span className="py-1.5">{label}</span>
      <span className={cx("grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5", puck)}>
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  );
}

export function TextLink({ href, children, dark }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={cx(
        "group inline-flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 transition-colors",
        dark ? "text-white decoration-white/30 hover:decoration-white" : "text-bx-deep decoration-bx-primary/30 hover:decoration-bx-primary"
      )}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

/** Dev-only flag for values that are not yet client-approved (see data `flags`). */
export function PlaceholderTag({ show, className }: { show?: boolean; className?: string }) {
  if (!show || process.env.NODE_ENV === "production") return null;
  return (
    <span className={cx("pointer-events-none z-30 rounded bg-amber-300 px-1.5 py-0.5 font-poppins text-[9px] font-extrabold uppercase tracking-wider text-amber-950", className)}>
      Placeholder
    </span>
  );
}

/** "Store window" chrome used by several mock-ups (platform, scope, measure). */
export function WindowChrome({ url, dark, className, children }: { url: string; dark?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-2xl border",
        dark ? "border-white/10 bg-[#15112B]" : "border-bx-line bg-white shadow-[0_40px_80px_-40px_rgb(var(--bx-ink)/.35)]",
        className
      )}
    >
      <div className={cx("flex items-center gap-3 border-b px-4 py-2.5", dark ? "border-white/10" : "border-bx-line bg-bx-tint")}>
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className={cx("flex-1 truncate rounded-md px-3 py-1 font-poppins text-[11px]", dark ? "bg-white/5 text-white/50" : "bg-white text-bx-muted")}>{url}</span>
      </div>
      {children}
    </div>
  );
}
