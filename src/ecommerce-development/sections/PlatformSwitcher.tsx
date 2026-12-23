"use client";
// sections/PlatformSwitcher.tsx
// Kinetic editorial poster deck for comparing ecommerce platforms.
// - Desktop (lg+): 3 full-height posters where the active card expands via
//   pure flex-grow interpolation (9:1:1) while inactive ones become vertical spines.
// - Mobile (<lg): smooth CSS grid-rows accordion cards.
// - SEO: every word stays mounted in the DOM without conflicting `flex` + `hidden`.

import {
  useState,
  type ComponentType,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Plus,
  Sparkles,
} from "lucide-react";
import { SiMedusa, SiShopify, SiWoo } from "react-icons/si";
import type { PlatformData } from "../types";
import { Eyebrow, Reveal, cx } from "./_shared";
import guerrLogo from "@/assets/guerr_logo_black.png";

/* ───────── Optional real project screenshots ─────────
 * Drop real store screenshots here to display them inside the framed preview
 * slot on the active poster. When empty, each poster renders its custom art piece.
 *
 * Example:
 * import shopifyImg from "@/assets/shopify-store.png";
 * const PLATFORM_IMAGES: Partial<Record<string, StaticImageData>> = {
 *   shopify: shopifyImg,
 * };
 */
const PLATFORM_IMAGES: Partial<Record<string, StaticImageData>> = {};

type ThemeConfig = {
  Icon: ComponentType<{ className?: string }>;
  iconWide?: boolean;
  shortName: string;
  kicker: string;
  badge: string;
  isDark: boolean;
  surface: string;
  spineHover: string;
  accentText: string;
  dotColor: string;
  ctaClass: string;
  spotColor: string;
  watermarkClass: string;
};

const BLUE_ACTIVE_SURFACE =
  "bg-gradient-to-br from-blue-600 via-blue-700 to-blue-950 text-white border-blue-500/30";
const BLUE_INACTIVE_SURFACE =
  "bg-gradient-to-b from-blue-50/80 via-white to-blue-50/40 text-[#0F172A] border-blue-200/80 hover:border-blue-500/50 hover:bg-blue-50/80";

const PLATFORM_THEME: Record<string, ThemeConfig> = {
  shopify: {
    Icon: SiShopify,
    shortName: "Shopify",
    kicker: "Managed Cloud",
    badge: "Hosted",
    isDark: true,
    surface: BLUE_ACTIVE_SURFACE,
    spineHover: "",
    accentText: "text-sky-200",
    dotColor: "bg-sky-300",
    ctaClass: "bg-white text-blue-950 hover:bg-sky-100",
    spotColor: "rgba(96, 165, 250, 0.24)",
    watermarkClass: "text-white/[0.07]",
  },
  woocommerce: {
    Icon: SiWoo,
    iconWide: true,
    shortName: "WooCommerce",
    kicker: "WordPress-Led",
    badge: "Open Source",
    isDark: true,
    surface: BLUE_ACTIVE_SURFACE,
    spineHover: "",
    accentText: "text-sky-200",
    dotColor: "bg-sky-300",
    ctaClass: "bg-white text-blue-950 hover:bg-sky-100",
    spotColor: "rgba(96, 165, 250, 0.24)",
    watermarkClass: "text-white/[0.07]",
  },
  custom: {
    Icon: SiMedusa,
    shortName: "Custom / Headless",
    kicker: "Bespoke Stack",
    badge: "API-First",
    isDark: true,
    surface: BLUE_ACTIVE_SURFACE,
    spineHover: "",
    accentText: "text-sky-200",
    dotColor: "bg-sky-300",
    ctaClass: "bg-white text-blue-950 hover:bg-sky-100",
    spotColor: "rgba(96, 165, 250, 0.24)",
    watermarkClass: "text-white/[0.07]",
  },
};

const FALLBACK_THEME: ThemeConfig = {
  Icon: Code2,
  shortName: "Platform",
  kicker: "Ecommerce",
  badge: "Storefront",
  isDark: true,
  surface: BLUE_ACTIVE_SURFACE,
  spineHover: "",
  accentText: "text-sky-200",
  dotColor: "bg-sky-300",
  ctaClass: "bg-white text-blue-950 hover:bg-sky-100",
  spotColor: "rgba(96, 165, 250, 0.24)",
  watermarkClass: "text-white/[0.07]",
};

/* ───────── Sculptural minimal visuals (one clean focal piece per poster) ───────── */

function ShopifySculpture() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/25 sm:h-48 lg:h-full lg:min-h-[190px]">
      {/* concentric light arcs */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-emerald-400/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute h-40 w-40 rounded-full border border-emerald-300/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl"
      />

      {/* single floating glass storefront card */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-2.5, -1, -2.5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-[82%] max-w-[230px] rounded-2xl border border-white/20 bg-white/10 p-4 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md"
      >
        <div className="flex items-center justify-between">
          <SiShopify className="h-6 w-6 text-emerald-300" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Cloud
          </span>
        </div>
        <div className="mt-5 space-y-2">
          <div className="h-2 w-3/4 rounded-full bg-white/30" />
          <div className="h-2 w-1/2 rounded-full bg-white/15" />
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-emerald-100/90">
          <span>Managed Ops</span>
          <span>24/7</span>
        </div>
      </motion.div>
    </div>
  );
}

function WooCommerceSculpture() {
  return (
    <div className="group/woo relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#670EF7]/15 bg-white/70 sm:h-48 lg:h-full lg:min-h-[190px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(103,14,247,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(103,14,247,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* two overlapping paper planes that gently separate */}
      <div className="relative h-32 w-52">
        <motion.div
          animate={{ x: [-12, -18, -12], y: [-10, -14, -10], rotate: [-8, -10, -8] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#670EF7]/25 bg-[#670EF7]/10 p-3.5 shadow-sm backdrop-blur-sm"
        >
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#670EF7]">
            Layer 01
          </span>
          <span className="font-inter text-lg font-extrabold tracking-tight text-[#670EF7]/75">
            WordPress
          </span>
        </motion.div>

        <motion.div
          animate={{ x: [14, 20, 14], y: [12, 16, 12], rotate: [5, 7, 5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#0F0C1D]/15 bg-white p-3.5 shadow-[0_24px_48px_-20px_rgba(103,14,247,0.35)]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#0F0C1D]/50">
              Layer 02
            </span>
            <SiWoo className="h-5 w-9 text-[#670EF7]" />
          </div>
          <span className="font-inter text-sm font-bold text-[#0F0C1D]">
            Storefront &amp; Plugins
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function CustomSculpture() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:h-48 lg:h-full lg:min-h-[190px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 h-36 w-56 rounded-full bg-[#670EF7]/35 blur-3xl"
      />

      {/* precision SVG signal lines flowing into one core node */}
      <svg
        viewBox="0 0 280 160"
        className="h-full w-full max-w-[280px]"
        fill="none"
        aria-hidden
      >
        {/* base hairlines */}
        <path
          d="M28 36 C95 36, 95 80, 140 80 M28 80 L140 80 M28 124 C95 124, 95 80, 140 80 M140 80 L248 80"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />

        {/* animated signal pulses */}
        <motion.path
          d="M28 36 C95 36, 95 80, 140 80 L248 80"
          stroke="#F48CC8"
          strokeWidth="1.5"
          strokeDasharray="10 28"
          animate={{ strokeDashoffset: [76, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
        />
        <motion.path
          d="M28 124 C95 124, 95 80, 140 80 L248 80"
          stroke="#A78BFA"
          strokeWidth="1.5"
          strokeDasharray="12 30"
          animate={{ strokeDashoffset: [84, 0] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "linear" }}
        />

        {/* left input nodes */}
        <circle cx="28" cy="36" r="5" fill="#090812" stroke="#F48CC8" strokeWidth="2" />
        <circle cx="28" cy="80" r="5" fill="#090812" stroke="#C4B5FD" strokeWidth="2" />
        <circle cx="28" cy="124" r="5" fill="#090812" stroke="#A78BFA" strokeWidth="2" />

        {/* center API core */}
        <motion.circle
          cx="140"
          cy="80"
          r="20"
          stroke="#670EF7"
          strokeWidth="1.5"
          animate={{ r: [18, 25, 18], opacity: [0.9, 0.2, 0.9] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="140" cy="80" r="14" fill="#670EF7" />
        <circle cx="140" cy="80" r="4" fill="#FFFFFF" />

        {/* right output node */}
        <rect
          x="232"
          y="64"
          width="32"
          height="32"
          rx="10"
          fill="rgba(255,255,255,0.08)"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />
        <circle cx="248" cy="80" r="4" fill="#34D399" />

        {/* tiny mono labels */}
        <text x="20" y="22" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="monospace">
          ERP
        </text>
        <text x="16" y="148" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="monospace">
          LOGIC
        </text>
        <text x="122" y="122" fill="rgba(196,181,253,0.9)" fontSize="9" fontFamily="monospace">
          API CORE
        </text>
        <text x="226" y="114" fill="rgba(255,255,255,0.65)" fontSize="9" fontFamily="monospace">
          UI
        </text>
      </svg>
    </div>
  );
}

function PosterVisual({ id, name }: { id: string; name: string }) {
  const realImage = PLATFORM_IMAGES[id];
  if (realImage) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-xl sm:h-48 lg:h-full lg:min-h-[190px]">
        <Image
          src={realImage}
          alt={`${name} storefront example`}
          fill
          sizes="(max-width: 1024px) 100vw, 340px"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (id === "shopify") return <ShopifySculpture />;
  if (id === "woocommerce") return <WooCommerceSculpture />;
  return <CustomSculpture />;
}

/* ───────── Main Component ───────── */

export default function PlatformSwitcher({ data }: { data: PlatformData }) {
  const [active, setActive] = useState(0);
  const total = data.platforms.length;

  // smooth pointer spotlight shared on active poster
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const activeTheme =
    PLATFORM_THEME[data.platforms[active]?.id] ?? FALLBACK_THEME;
  const spotBg = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, ${activeTheme.spotColor}, transparent 68%)`;

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  function step(dir: 1 | -1) {
    setActive((prev) => (prev + dir + total) % total);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>, idx: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActive((idx + 1) % total);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActive((idx - 1 + total) % total);
    }
  }

  return (
    <section className="relative overflow-hidden bg-white py-20 font-poppins md:py-28 max-w-6xl mx-auto">
      {/* subtle architectural hairline rules */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bx-line to-transparent"
      />

      <div className="mx-auto w-full px-4 md:px-6 lg:max-w-[90%]">
        {/* ───── Centered Editorial Header ───── */}
        <Reveal>
          <div className="flex flex-col items-center gap-6 border-b border-bx-line pb-10 text-center lg:pb-12">
            <div className="flex flex-col items-center text-center">
              <Eyebrow>{data.eyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-5xl font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
                {data.h2}
              </h2>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="max-w-4xl text-sm leading-relaxed text-bx-muted sm:text-base">
                {data.intro}
              </p>
            </div>
          </div>
        </Reveal>

        {/* ───── Kinetic Expanding Poster Deck (Desktop lg+) ───── */}
        <div
          className="mt-10 hidden h-[520px] gap-4 lg:flex xl:h-[540px]"
          role="tablist"
          aria-label="Ecommerce platforms"
        >
          {data.platforms.map((p, i) => {
            const theme = PLATFORM_THEME[p.id] ?? FALLBACK_THEME;
            const on = i === active;
            const num = String(i + 1).padStart(2, "0");
            const divider = on ? "border-white/15" : "border-blue-200/80";
            const mutedText = on ? "text-blue-100/75" : "text-slate-600";
            const bodyText = on ? "text-blue-50/95" : "text-slate-700";

            return (
              <div
                key={p.id}
                onMouseMove={on ? handleMove : undefined}
                className={cx(
                  "group relative min-w-0 overflow-hidden rounded-[30px] border transition-[flex-grow,box-shadow,background-color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  on
                    ? cx(theme.surface, "flex-[9_1_0%] shadow-[0_40px_90px_-38px_rgba(37,99,235,0.48)]")
                    : cx(BLUE_INACTIVE_SURFACE, "flex-[1_1_0%] cursor-pointer")
                )}
              >
                {/* radial ambient light leak */}
                <div
                  aria-hidden
                  className={cx(
                    "pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-300/20 blur-[95px] transition-opacity duration-700",
                    on ? "opacity-100" : "opacity-0"
                  )}
                />

                {/* pointer spotlight */}
                {on && (
                  <motion.div
                    aria-hidden
                    style={{ background: spotBg }}
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                {/* oversized architectural watermark */}
                <theme.Icon
                  aria-hidden
                  className={cx(
                    "pointer-events-none absolute -bottom-10 -right-8 transition-all duration-700",
                    theme.iconWide ? "h-48 w-64" : "h-56 w-56",
                    theme.watermarkClass,
                    on ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  )}
                />

                {/* ── Collapsed vertical spine button ── */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`desk-panel-${p.id}`}
                  tabIndex={on ? -1 : 0}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={cx(
                    "absolute inset-0 z-20 flex flex-col items-center justify-between py-8 transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#670EF7]",
                    on
                      ? "pointer-events-none opacity-0"
                      : "opacity-100 delay-150"
                  )}
                >
                  <span
                    className={cx(
                      "font-mono text-xs font-semibold tracking-widest",
                      on ? theme.accentText : "text-blue-600"
                    )}
                  >
                    {num}
                  </span>

                  <span className="font-inter text-lg font-bold tracking-tight whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                    {theme.shortName}
                  </span>

                  <span
                    className={cx(
                      "grid h-10 w-10 place-items-center rounded-xl border",
                      on ? "border-white/20 bg-white/10 text-white" : "border-blue-200 bg-blue-50 text-blue-600"
                    )}
                  >
                    <theme.Icon
                      className={cx("h-5", theme.iconWide ? "w-7" : "w-5")}
                    />
                  </span>
                </button>

                {/* ── Expanded poster body (locked min-width prevents text jitter) ── */}
                <div
                  id={`desk-panel-${p.id}`}
                  role="tabpanel"
                  aria-hidden={!on}
                  className={cx(
                    "relative z-10 flex h-full w-full flex-col justify-between p-8 transition-all duration-500 lg:min-w-[660px] xl:min-w-[780px] xl:p-10",
                    on
                      ? "translate-y-0 opacity-100 delay-200"
                      : "pointer-events-none translate-y-4 opacity-0"
                  )}
                >
                  {/* top metadata bar */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cx(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border",
                          theme.isDark
                            ? "border-white/15 bg-white/10"
                            : "border-[#670EF7]/20 bg-white shadow-sm"
                        )}
                      >
                        <theme.Icon
                          className={cx(
                            "h-5",
                            theme.iconWide ? "w-8" : "w-5",
                            theme.isDark ? "text-white" : "text-[#670EF7]"
                          )}
                        />
                      </span>
                      <div>
                        <span
                          className={cx(
                            "font-mono text-[11px] font-semibold uppercase tracking-[0.16em]",
                            theme.accentText
                          )}
                        >
                          {num} · {theme.kicker}
                        </span>
                      </div>
                    </div>

                    <span
                      className={cx(
                        "rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
                        divider,
                        mutedText
                      )}
                    >
                      {theme.badge}
                    </span>
                  </div>

                  {/* hero middle: typography left + visual sculpture right */}
                  <div className="my-6 grid flex-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="flex flex-col justify-center">
                      <h3 className="font-inter text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] xl:text-[2.65rem]">
                        {p.name}
                      </h3>
                      <p
                        className={cx(
                          "mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]",
                          mutedText
                        )}
                      >
                        Best for
                      </p>
                      <p
                        className={cx(
                          "mt-2 max-w-lg text-[15px] leading-relaxed xl:text-base",
                          bodyText
                        )}
                      >
                        {p.bestFor}
                      </p>
                    </div>

                    <PosterVisual id={p.id} name={p.name} />
                  </div>

                  {/* Swiss hairline specification row */}
                  <div
                    className={cx(
                      "grid grid-cols-2 gap-8 border-t pt-5",
                      divider
                    )}
                  >
                    <div>
                      <p
                        className={cx(
                          "flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                          mutedText
                        )}
                      >
                        <span
                          className={cx(
                            "h-1.5 w-1.5 rounded-full",
                            theme.dotColor
                          )}
                        />
                        Strengths
                      </p>
                      <p
                        className={cx(
                          "mt-2 text-[13px] leading-relaxed xl:text-sm",
                          bodyText
                        )}
                      >
                        {p.strengths}
                      </p>
                    </div>

                    <div>
                      <p
                        className={cx(
                          "flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                          mutedText
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        Watch out
                      </p>
                      <p
                        className={cx(
                          "mt-2 text-[13px] leading-relaxed xl:text-sm",
                          bodyText
                        )}
                      >
                        {p.watchOut}
                      </p>
                    </div>
                  </div>

                  {/* footer controls */}
                  <div className="mt-6 flex items-center justify-between gap-4 pt-1">
                    {p.link ? (
                      <Link
                        href={p.link.href}
                        tabIndex={on ? undefined : -1}
                        className={cx(
                          "group/cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-300",
                          theme.ctaClass
                        )}
                      >
                        {p.link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </Link>
                    ) : (
                      <span
                        className={cx(
                          "font-mono text-[11px] uppercase tracking-[0.14em]",
                          mutedText
                        )}
                      >
                        Scoped around your workflow &amp; integrations
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        tabIndex={on ? undefined : -1}
                        aria-label="Previous platform"
                        className={cx(
                          "grid h-9 w-9 place-items-center rounded-full border transition hover:scale-105",
                          divider
                        )}
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        tabIndex={on ? undefined : -1}
                        aria-label="Next platform"
                        className={cx(
                          "grid h-9 w-9 place-items-center rounded-full border transition hover:scale-105",
                          divider
                        )}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ───── Mobile & Tablet Accordion Posters (<lg) ───── */}
        <div className="mt-8 space-y-3 lg:hidden">
          {data.platforms.map((p, i) => {
            const theme = PLATFORM_THEME[p.id] ?? FALLBACK_THEME;
            const on = i === active;
            const num = String(i + 1).padStart(2, "0");
            const divider = on ? "border-white/15" : "border-blue-200/80";
            const mutedText = on ? "text-blue-100/75" : "text-slate-600";
            const bodyText = on ? "text-blue-50/95" : "text-slate-700";

            return (
              <div
                key={`mob-${p.id}`}
                className={cx(
                  "overflow-hidden rounded-[24px] border transition-all duration-300",
                  on ? cx(theme.surface, "shadow-xl") : BLUE_INACTIVE_SURFACE
                )}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cx(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-xl border",
                        on
                          ? "border-white/15 bg-white/10"
                          : "border-blue-200 bg-blue-50"
                      )}
                    >
                      <theme.Icon
                        className={cx(
                          "h-5",
                          theme.iconWide ? "w-8" : "w-5",
                          on ? "text-white" : "text-blue-600"
                        )}
                      />
                    </span>
                    <div>
                      <span
                        className={cx(
                          "block font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                          on ? theme.accentText : "text-blue-600"
                        )}
                      >
                        {num} · {theme.kicker}
                      </span>
                      <span className="mt-0.5 block font-inter text-lg font-bold tracking-tight">
                        {p.name}
                      </span>
                    </div>
                  </div>

                  <span
                    className={cx(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-300",
                      divider,
                      on && "rotate-45"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                {/* smooth zero-jank grid-rows accordion */}
                <div
                  className={cx(
                    "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div
                      className={cx(
                        "space-y-5 border-t px-5 pb-6 pt-5",
                        divider
                      )}
                    >
                      <PosterVisual id={p.id} name={p.name} />

                      <div>
                        <p
                          className={cx(
                            "font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                            mutedText
                          )}
                        >
                          Best for
                        </p>
                        <p
                          className={cx(
                            "mt-1.5 text-sm leading-relaxed",
                            bodyText
                          )}
                        >
                          {p.bestFor}
                        </p>
                      </div>

                      <div
                        className={cx(
                          "grid gap-4 border-t pt-4 sm:grid-cols-2",
                          divider
                        )}
                      >
                        <div>
                          <p
                            className={cx(
                              "flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                              mutedText
                            )}
                          >
                            <span
                              className={cx(
                                "h-1.5 w-1.5 rounded-full",
                                theme.dotColor
                              )}
                            />
                            Strengths
                          </p>
                          <p
                            className={cx(
                              "mt-1.5 text-sm leading-relaxed",
                              bodyText
                            )}
                          >
                            {p.strengths}
                          </p>
                        </div>

                        <div>
                          <p
                            className={cx(
                              "flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                              mutedText
                            )}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                            Watch out
                          </p>
                          <p
                            className={cx(
                              "mt-1.5 text-sm leading-relaxed",
                              bodyText
                            )}
                          >
                            {p.watchOut}
                          </p>
                        </div>
                      </div>

                      {p.link && (
                        <Link
                          href={p.link.href}
                          className={cx(
                            "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold",
                            theme.ctaClass
                          )}
                        >
                          {p.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ───── Minimal Editorial Pull-Quote (Guerr Field Note) ───── */}
        <Reveal delay={0.1} className="mt-8">
          <figure className="relative flex flex-col gap-6 overflow-hidden rounded-[26px] border border-bx-line bg-[#FAFAFC] p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-6 right-8 select-none font-inter text-[130px] font-black leading-none text-[#670EF7]/[0.07]"
            >
              &ldquo;
            </span>

            <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-start md:gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#670EF7]">
                <Sparkles className="h-3.5 w-3.5" />
                Field note
              </span>
              <span className="rounded-xl border border-black/10 bg-white px-3.5 py-2 shadow-sm">
                <Image
                  src={guerrLogo}
                  alt="Guerr"
                  className="h-7 w-auto object-contain"
                />
              </span>
            </div>

            <blockquote className="relative z-10 flex-1 border-l-2 border-[#670EF7] pl-5 font-inter text-base font-medium leading-relaxed text-bx-ink md:pl-7 md:text-lg">
              {data.guerrNote}
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}