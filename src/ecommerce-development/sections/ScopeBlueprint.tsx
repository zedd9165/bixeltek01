"use client";
// sections/ScopeBlueprint.tsx
// Dark left scope rail paired with a crisp elevated white right-side blueprint
// panel sized to match the full height of the left rail.

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  CheckCircle2,
  CreditCard,
  Layers,
  Package,
  Plug,
  ShieldCheck,
  SlidersHorizontal,
  Store,
  Truck,
  Wallet,
} from "lucide-react";
import type { ScopeData } from "../types";
import { BookButton, Icon, Reveal, Section, SectionHead, TextLink, cx, type OnBook } from "./_shared";

const ZONE_META_BY_INDEX = [
  { code: "SYS-01", label: "Storefront UI", summary: "Homepage, PLPs & PDPs" },
  { code: "SYS-02", label: "Catalogue & Variants", summary: "Filters, SKUs & bundles" },
  { code: "SYS-03", label: "Cart & Checkout", summary: "Gateways, COD & GST" },
  { code: "SYS-04", label: "Orders & Stock", summary: "Fulfilment & refunds" },
  { code: "SYS-05", label: "B2B & Wholesale", summary: "Dealers, MOQ & quotes" },
  { code: "SYS-06", label: "Integrations", summary: "ERP, CRM & couriers" },
];

function ZoneCard({
  zoneIndex,
  active,
  onSelect,
  className,
  children,
}: {
  zoneIndex: number;
  active: number;
  onSelect: (index: number) => void;
  className?: string;
  children: ReactNode;
}) {
  const isActive = active === zoneIndex;
  const isDimmed = !isActive;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(zoneIndex)}
      onMouseEnter={() => onSelect(zoneIndex)}
      animate={{
        y: isActive ? -3 : 0,
        opacity: isDimmed ? 0.65 : 1,
      }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={cx(
        "group relative flex h-full min-h-[144px] w-full flex-col justify-between rounded-2xl border p-4 text-left transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary md:p-5",
        isActive
          ? "z-20 border-bx-primary bg-[#F7F3FF] shadow-[0_0_0_1px_rgba(103,14,247,0.28),0_20px_40px_-14px_rgba(103,14,247,0.34)]"
          : "z-10 border-slate-200 bg-white hover:border-bx-primary/45 hover:bg-slate-50/70",
        className
      )}
    >
      <span
        className={cx(
          "absolute -left-2.5 -top-2.5 z-20 grid h-6 w-6 place-items-center rounded-full font-poppins text-[10px] font-extrabold shadow",
          isActive
            ? "bg-bx-primary text-white ring-2 ring-white"
            : "border border-slate-200 bg-slate-900 text-white"
        )}
      >
        {zoneIndex + 1}
      </span>
      {children}
    </motion.button>
  );
}

function BlueprintGrid({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="relative flex flex-1 flex-col justify-center select-none font-poppins">
      {/* Aligned SVG dotted connectors sitting strictly inside the 2x3 gutter */}
      <svg
        viewBox="0 0 600 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full sm:block"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="bxLightWire" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#670EF7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#DB2777" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {[70, 210, 350].map((y) => (
          <motion.line
            key={y}
            x1="274"
            y1={y}
            x2="326"
            y2={y}
            stroke="url(#bxLightWire)"
            strokeWidth="2"
            strokeDasharray="4 5"
            animate={{ strokeDashoffset: [0, -18] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        ))}

        <motion.path
          d="M274 70 H300 V350 H274"
          stroke="rgba(103,14,247,0.28)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M326 70 H300 V350 H326"
          stroke="rgba(219,39,119,0.25)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
          animate={{ strokeDashoffset: [0, -16] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />

        {[70, 210, 350].map((y) => (
          <g key={`dots-${y}`}>
            <circle cx="274" cy={y} r="3.5" fill="#670EF7" />
            <circle cx="326" cy={y} r="3.5" fill="#DB2777" />
          </g>
        ))}
      </svg>

      {/* Non-overlapping 2x3 grid with dedicated center gutter for the lines */}
      <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-6">
        {/* 1. Storefront */}
        <ZoneCard zoneIndex={0} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="ml-1.5 font-poppins text-[10px] text-slate-500">
                storefront.in
              </span>
            </div>
            <Store className="h-4 w-4 text-bx-primary" />
          </div>
          <div className="mt-3 rounded-xl border border-bx-primary/15 bg-gradient-to-r from-[#F4EEFF] to-[#FDF2F8] p-3">
            <p className="font-inter text-xs font-bold text-slate-900">
              Responsive PDP &amp; PLPs
            </p>
            <p className="mt-1 text-[10px] text-slate-600">
              Mobile, tablet &amp; desktop parity
            </p>
          </div>
        </ZoneCard>

        {/* 6. Integrations */}
        <ZoneCard zoneIndex={5} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="font-poppins text-[10px] font-semibold uppercase tracking-widest text-pink-600">
              Integrations
            </span>
            <Plug className="h-4 w-4 text-pink-600" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["ERP", "CRM", "Shipping", "WhatsApp"].map((sys) => (
              <span
                key={sys}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-800"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {sys}
              </span>
            ))}
          </div>
        </ZoneCard>

        {/* 2. Catalogue & variants */}
        <ZoneCard zoneIndex={1} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="inline-flex items-center gap-1.5 font-poppins text-[10px] font-semibold uppercase tracking-widest text-purple-700">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Catalogue &amp; Variants
            </span>
            <Layers className="h-4 w-4 text-purple-700" />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["Sizes", "Colours", "Weights", "Bundles"].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-purple-200 bg-purple-50 px-2.5 py-1 font-poppins text-[10px] font-medium text-purple-900"
              >
                {tag}
              </span>
            ))}
          </div>
        </ZoneCard>

        {/* 3. Cart & checkout */}
        <ZoneCard zoneIndex={2} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="font-poppins text-[10px] font-semibold uppercase tracking-widest text-emerald-700">
              Cart &amp; Checkout
            </span>
            <Wallet className="h-4 w-4 text-emerald-700" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-[10px] text-slate-800">
              <span className="flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-emerald-600" /> Gateways &amp; COD
              </span>
              <span className="font-poppins text-[9px] font-semibold text-emerald-700">Ready</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] text-emerald-900">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Delivery &amp; Tax
              </span>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            </div>
          </div>
        </ZoneCard>

        {/* 4. Orders & inventory */}
        <ZoneCard zoneIndex={3} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="font-poppins text-[10px] font-semibold uppercase tracking-widest text-amber-700">
              Orders &amp; Inventory
            </span>
            <Package className="h-4 w-4 text-amber-700" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-poppins text-[10px]">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 py-1.5 font-semibold text-emerald-800">
              Orders
            </div>
            <div className="rounded-lg border border-violet-200 bg-violet-50 py-1.5 font-semibold text-violet-800">
              Stock
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 py-1.5 font-semibold text-amber-800">
              Refunds
            </div>
          </div>
        </ZoneCard>

        {/* 5. B2B & wholesale */}
        <ZoneCard zoneIndex={4} active={active} onSelect={onSelect}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="font-poppins text-[10px] font-semibold uppercase tracking-widest text-sky-700">
              B2B &amp; Wholesale
            </span>
            <Boxes className="h-4 w-4 text-sky-700" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 text-[10px]">
            <span className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 font-medium text-slate-800">
              Dealer Pricing &amp; MOQ
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 font-poppins text-[9px] font-semibold text-sky-800">
              <Truck className="h-3.5 w-3.5" /> Quotes
            </span>
          </div>
        </ZoneCard>
      </div>
    </div>
  );
}

export default function ScopeBlueprint({ data, onBook }: { data: ScopeData; onBook: OnBook }) {
  const [active, setActive] = useState<number>(0);

  const activeItem = data.items[active] ?? data.items[0];
  const activeMeta = ZONE_META_BY_INDEX[active] ?? ZONE_META_BY_INDEX[0];

  return (
    <Section id="scope" tone="dark">
      {/* Dark architectural backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:linear-gradient(rgba(167,139,250,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,0.35)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_25%_45%,black,transparent_78%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-16 h-[520px] w-[520px] rounded-full bg-bx-primary/35 blur-[130px]"
      />

      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} dark />

      <div className="relative z-10 mt-12 grid items-stretch gap-8 lg:mt-14 lg:grid-cols-[0.86fr_1.24fr] lg:gap-10">
        {/* Left: original dark scope rail */}
        <ol className="space-y-2.5">
          {data.items.map((it, i) => {
            const on = active === i;
            return (
              <li key={it.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={cx(
                    "group w-full rounded-2xl border p-4 text-left transition-all duration-300 md:p-5",
                    on
                      ? "border-bx-pink/50 bg-white/[0.08] shadow-[0_16px_40px_-24px_rgba(103,14,247,0.85)]"
                      : "border-white/10 bg-[#120E24]/70 hover:border-white/20 hover:bg-white/[0.04]"
                  )}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={cx(
                        "font-poppins text-xs tabular-nums transition-colors",
                        on ? "text-bx-pink" : "text-white/40"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cx(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors",
                        on
                          ? "bg-bx-primary text-white"
                          : "bg-white/[0.07] text-white/75"
                      )}
                    >
                      <Icon name={it.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-inter text-base font-bold text-white md:text-[17px]">
                      {it.title}
                    </span>
                  </span>

                  <motion.span
                    initial={false}
                    animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="block overflow-hidden pl-[3.6rem] md:pl-[4.6rem]"
                  >
                    <span className="block pt-2.5 text-sm leading-relaxed text-white/70">
                      {it.text}
                    </span>
                  </motion.span>
                </button>

                {it.link && (
                  <div className="pb-2 pl-[4.6rem] pt-1 text-sm md:pl-[5.6rem]">
                    <TextLink href={it.link.href} dark>
                      {it.link.label}
                    </TextLink>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Right: popped-up white blueprint panel matching left rail height */}
        <Reveal className="flex h-full flex-col lg:sticky lg:top-28">
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[30px] border border-white/90 bg-white p-6 text-slate-900 shadow-[0_36px_95px_-25px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.3)] md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 font-poppins text-[10px] uppercase tracking-[0.18em]">
              <span className="flex items-center gap-2 font-semibold text-slate-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                Operations map · {activeMeta?.code ?? "SYS"}
              </span>
              <span className="font-bold text-bx-primary">
                {activeItem?.title ?? `${data.items.length} systems`}
              </span>
            </div>

            <BlueprintGrid active={active} onSelect={setActive} />

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 font-poppins text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <span>{activeMeta?.summary ?? "Connected commerce architecture"}</span>
              <span className="text-slate-900 font-semibold">
                {data.items.length} core modules
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="relative z-10 mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:flex-row md:items-center md:p-7">
        <p className="max-w-2xl text-sm leading-relaxed text-white/65">{data.note}</p>
        <BookButton
          label={data.cta.label}
          source={data.cta.source}
          onBook={onBook}
          variant="white"
          className="shrink-0"
        />
      </Reveal>
    </Section>
  );
}