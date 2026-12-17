"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  HeartPulse,
  ShoppingBag,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import type { CityPageData } from "@/types/cityPage";
import PurpleRadianceBackdrop from "./PurpleRadianceBackdrop";

interface CityIndustriesSectionProps {
  industries: CityPageData["industries"];
}

const SECTOR_ICONS = [
  HeartPulse,
  ShoppingBag,
  Building2,
  Briefcase,
  Wrench,
  Sparkles,
];

const SECTOR_THEMES = [
  {
    stroke: "#8B5CF6",
    fill: "#A78BFA",
    badge: "border-violet-400/35 bg-violet-500/15 text-violet-200",
    glow: "shadow-[0_12px_32px_-6px_rgba(139,92,246,0.45)]",
  },
  {
    stroke: "#22D3EE",
    fill: "#67E8F9",
    badge: "border-cyan-400/35 bg-cyan-500/15 text-cyan-200",
    glow: "shadow-[0_12px_32px_-6px_rgba(34,211,238,0.35)]",
  },
  {
    stroke: "#F472B6",
    fill: "#F9A8D4",
    badge: "border-pink-400/35 bg-pink-500/15 text-pink-200",
    glow: "shadow-[0_12px_32px_-6px_rgba(244,114,182,0.35)]",
  },
  {
    stroke: "#34D399",
    fill: "#6EE7B7",
    badge: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
    glow: "shadow-[0_12px_32px_-6px_rgba(52,211,153,0.35)]",
  },
  {
    stroke: "#FBBF24",
    fill: "#FCD34D",
    badge: "border-amber-400/35 bg-amber-500/15 text-amber-200",
    glow: "shadow-[0_12px_32px_-6px_rgba(251,191,36,0.35)]",
  },
];

const AUTOPLAY_MS = 5000;

function getOrbitPosition(index: number, total: number) {
  if (total === 4) {
    const cardinal = [
      { x: 50, y: 16 },
      { x: 86, y: 50 },
      { x: 50, y: 84 },
      { x: 14, y: 50 },
    ];
    return cardinal[index];
  }
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / Math.max(total, 1);
  const rx = 38;
  const ry = 36;
  return {
    x: 50 + rx * Math.cos(angle),
    y: 50 + ry * Math.sin(angle),
  };
}

export default function CityIndustriesSection({
  industries,
}: CityIndustriesSectionProps) {
  const rows = industries.rows;
  const total = rows.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const next = useCallback(() => {
    setActive((current) => (current + 1) % total);
  }, [total]);

  useEffect(() => {
    if (reduceMotion || paused || total <= 1) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [next, paused, reduceMotion, total]);

  const activeRow = rows[active] ?? rows[0];
  const theme = SECTOR_THEMES[active % SECTOR_THEMES.length];
  const ActiveIcon = SECTOR_ICONS[active % SECTOR_ICONS.length];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#0D051B] py-16 text-white sm:py-20 lg:py-24 border-b border-white/[0.08]"
    >
      <PurpleRadianceBackdrop />

      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-10 max-w-5xl text-center sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#670EF7]/15 px-3.5 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            <span className="font-poppins text-xs font-semibold uppercase tracking-wider text-violet-200">
              {industries.eyebrow}
            </span>
          </div>

          <h2 className="mb-4 font-inter text-2xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {industries.heading}
          </h2>

          <p className="font-poppins text-sm leading-relaxed text-neutral-300 sm:text-base md:text-lg">
            {industries.supportingStatement}
          </p>
        </div>

        {/* Hub Architecture Display */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Diagram */}
          <div className="flex w-full flex-col items-center justify-center lg:col-span-6">
            {/* Mobile-friendly interactive layout (< md) */}
            <div className="flex w-full flex-col items-center gap-4 md:hidden">
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#120A24] px-5 py-2.5 text-white shadow-lg">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#670EF7]/25 text-violet-300">
                  <Globe className="h-4 w-4" />
                </div>
                <span className="font-poppins text-xs font-bold uppercase tracking-wider text-neutral-200">
                  Sector Architecture
                </span>
              </div>

              <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
                {rows.map((r, i) => {
                  const ItemIcon = SECTOR_ICONS[i % SECTOR_ICONS.length];
                  const isActive = i === active;

                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={isActive}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? "border-[#8B5CF6] bg-[#670EF7]/20 text-white shadow-sm"
                          : "border-white/10 bg-[#120A24]/80 text-neutral-300 hover:border-white/25"
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-[#670EF7] text-white"
                            : "bg-white/10 text-violet-300"
                        }`}
                      >
                        <ItemIcon className="h-4 w-4" />
                      </div>
                      <span className="line-clamp-1 font-poppins text-xs font-semibold">
                        {r.sector}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Circular Hub (>= md) */}
            <div className="relative hidden aspect-square w-full max-w-[520px] p-2 md:block">
              {/* Dotted Radial Texture */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(167,139,250,0.45) 1.25px, transparent 1.25px)",
                  backgroundSize: "20px 20px",
                  WebkitMaskImage:
                    "radial-gradient(circle at center, black 40%, transparent 75%)",
                  maskImage:
                    "radial-gradient(circle at center, black 40%, transparent 75%)",
                }}
              />

              {/* Concentric Orbit Rings */}
              <div className="pointer-events-none absolute inset-6 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute inset-16 rounded-full border border-dashed border-white/15" />

              {/* Dynamic SVG Vector Connectors */}
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden
              >
                {rows.map((r, i) => {
                  const pos = getOrbitPosition(i, total);
                  const isActive = i === active;
                  const itemTheme = SECTOR_THEMES[i % SECTOR_THEMES.length];

                  return (
                    <g key={r.id}>
                      <line
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isActive ? itemTheme.stroke : "rgba(255,255,255,0.14)"}
                        strokeWidth={isActive ? "1" : "0.5"}
                        strokeDasharray={isActive ? "none" : "2 2"}
                        className="transition-colors duration-500"
                      />

                      {isActive && !reduceMotion && (
                        <motion.circle
                          r="1.8"
                          fill={itemTheme.fill}
                          initial={{ cx: 50, cy: 50 }}
                          animate={{ cx: [50, pos.x], cy: [50, pos.y] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.4,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Centre Hub Core */}
              <div className="absolute left-1/2 top-1/2 aspect-square w-28 -translate-x-1/2 -translate-y-1/2 sm:w-32">
                {!reduceMotion && (
                  <>
                    <motion.div
                      aria-hidden
                      className="absolute -inset-3 rounded-full bg-[#670EF7]/20 blur-md"
                      animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.2, 0.5] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    />
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-[#8B5CF6]/45"
                      animate={{ scale: [1, 1.55], opacity: [0.6, 0] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeOut" }}
                    />
                  </>
                )}

                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-[#1A0D36] to-[#0B0518] p-2 text-white shadow-2xl">
                  <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#670EF7]/25 sm:h-9 sm:w-9">
                    <Globe className="h-4 w-4 text-violet-300 sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-center font-poppins text-[9px] font-bold uppercase leading-tight tracking-wider text-neutral-200 sm:text-[10px]">
                    Sector
                    <br />
                    <span className="text-violet-300">Evidence</span>
                  </span>
                </div>
              </div>

              {/* Floating Orbit Nodes */}
              {rows.map((r, i) => {
                const pos = getOrbitPosition(i, total);
                const itemTheme = SECTOR_THEMES[i % SECTOR_THEMES.length];
                const NodeIcon = SECTOR_ICONS[i % SECTOR_ICONS.length];
                const isActive = i === active;

                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View sector: ${r.sector}`}
                    aria-current={isActive}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`group absolute flex w-[148px] min-h-[52px] -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? `scale-105 border-[#8B5CF6] bg-[#180E30] text-white ${itemTheme.glow} z-20`
                        : "border-white/15 bg-[#110824]/90 text-neutral-300 hover:border-white/35 hover:bg-[#170D2E] z-10"
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border transition-all ${
                        isActive
                          ? "border-[#8B5CF6]/50 bg-[#670EF7] text-white"
                          : "border-white/10 bg-white/5 text-violet-300"
                      }`}
                    >
                      <NodeIcon className="h-4 w-4" />
                    </div>
                    <span className="line-clamp-2 font-poppins text-[11px] font-semibold leading-tight">
                      {r.sector}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Featured Showcase & Detail */}
          {activeRow && (
            <div className="flex w-full flex-col justify-center lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#120A24]/95 p-6 shadow-2xl sm:p-8">
                <div className="relative z-10 min-h-[260px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRow.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      {/* Sector Tag Badge & Icon */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#670EF7]/20 text-violet-300">
                            <ActiveIcon className="h-5 w-5" />
                          </div>
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 font-poppins text-[10px] font-bold uppercase tracking-wider sm:text-[11px] ${theme.badge}`}
                          >
                            Sector {String(active + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-[11px] font-medium text-neutral-400">
                          <Zap className="h-3 w-3 text-violet-300" />
                          <span>Interactive Node</span>
                        </div>
                      </div>

                      <h3 className="mb-4 font-inter text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
                        {activeRow.sector}
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <span className="block font-poppins text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                            Challenge
                          </span>
                          <p className="mt-1 font-poppins text-sm leading-relaxed text-neutral-200 sm:text-base">
                            {activeRow.challenge}
                          </p>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                          <span className="block font-poppins text-[11px] font-bold uppercase tracking-wider text-violet-300">
                            Approach
                          </span>
                          <p className="mt-1 font-poppins text-sm leading-relaxed text-neutral-200 sm:text-base">
                            {activeRow.approach}
                          </p>
                        </div>
                      </div>

                      {/* Evidence Link or Capability Pill */}
                      <div className="mt-6 border-t border-white/10 pt-4">
                        {activeRow.evidenceHref ? (
                          <Link
                            href={activeRow.evidenceHref}
                            className="group inline-flex items-center gap-2 font-poppins text-xs font-semibold text-violet-300 transition-colors hover:text-white sm:text-sm"
                          >
                            <span>{activeRow.evidenceLabel}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-poppins text-xs font-medium text-neutral-200">
                            {activeRow.evidenceLabel}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Support Banner */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-[#120A24]/90 p-5 sm:mt-14 md:p-6">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#670EF7]/25 text-violet-300">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div className="space-y-1">
            <p className="font-poppins text-xs font-medium text-neutral-200 md:text-sm">
              {industries.bridgeLine}
            </p>
            {industries.contextLine && (
              <p className="font-poppins text-xs text-neutral-400">
                {industries.contextLine}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
