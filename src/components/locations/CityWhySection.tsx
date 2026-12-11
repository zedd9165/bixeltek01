"use client";

import React, { useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Compass,
  Layers,
  Plus,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityPageData } from "@/types/cityPage";

interface CityWhySectionProps {
  whyBixeltek: CityPageData["whyBixeltek"];
  accentTone?: "violet" | "indigo" | "green";
}

const EASE = "ease-[cubic-bezier(.22,.8,.2,1)]";
const PURPLE_GRADIENT =
  "bg-gradient-to-br from-[#670EF7] via-[#5B0CE0] to-[#3B0794]";
const GREEN_GRADIENT =
  "bg-gradient-to-br from-green-600 via-green-700 to-green-950";
const pad = (n: number) => String(n).padStart(2, "0");

const WHY_ICONS = [Layers, Compass, BarChart3, Zap, ShieldCheck, CheckCircle2];

export default function CityWhySection({
  whyBixeltek,
  accentTone = "violet",
}: CityWhySectionProps) {
  const items = whyBixeltek.points;
  const [active, setActive] = useState(0);
  const [mOpen, setMOpen] = useState<number | null>(0);
  const isGreen = accentTone === "green";
  const openGradient = isGreen ? GREEN_GRADIENT : PURPLE_GRADIENT;

  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-white py-20 text-[#08080C] md:py-28">
      {/* Subtle ambient wash */}
      <div
        className={`pointer-events-none absolute -right-40 top-10 h-[380px] w-[480px] rounded-full blur-[130px] ${
          isGreen ? "bg-green-100/60" : "bg-violet-100/60"
        }`}
      />
      <div
        className={`pointer-events-none absolute -left-40 bottom-0 h-[320px] w-[420px] rounded-full blur-[130px] ${
          isGreen ? "bg-emerald-100/50" : "bg-purple-100/50"
        }`}
      />

      <div className="relative mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        {/* Split Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow accentTone={accentTone}>{whyBixeltek.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-extrabold leading-[1.12] tracking-tight text-[#08080C] sm:text-4xl lg:text-5xl">
              {whyBixeltek.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-poppins text-base leading-relaxed text-neutral-600 md:text-lg">
              {whyBixeltek.supportingStatement}
            </p>
          </div>
        </div>

        {/* Desktop Expanding Card Rail */}
        <div className="mt-12 hidden gap-3.5 lg:flex">
          {items.map((point, i) => {
            const on = i === active;
            const Icon = WHY_ICONS[i % WHY_ICONS.length];

            return (
              <article
                key={point.lead}
                className={`group relative h-[480px] min-w-0 basis-0 overflow-hidden rounded-[28px] border transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} ${
                  on
                    ? isGreen
                      ? "flex-[3.4] border-green-700/30 shadow-[0_40px_80px_-32px_rgba(21,128,61,0.48)]"
                      : "flex-[3.4] border-[#670EF7]/30 shadow-[0_40px_80px_-32px_rgba(103,14,247,0.48)]"
                    : isGreen
                      ? "flex-1 border-green-100 bg-gradient-to-b from-green-50/70 via-white to-green-50/30 shadow-[0_18px_40px_-30px_rgba(21,128,61,0.3)] hover:-translate-y-1 hover:border-green-500/50 hover:shadow-[0_30px_60px_-28px_rgba(21,128,61,0.4)]"
                      : "flex-1 border-violet-100 bg-gradient-to-b from-[#F8F6FF] via-white to-[#F8F6FF]/40 shadow-[0_18px_40px_-30px_rgba(103,14,247,0.35)] hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:shadow-[0_30px_60px_-28px_rgba(103,14,247,0.42)]"
                }`}
              >
                {/* Active gradient background */}
                <div
                  className={`absolute inset-0 ${openGradient} transition-opacity duration-700 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span
                    className={`absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl ${
                      isGreen ? "bg-emerald-300/20" : "bg-violet-300/25"
                    }`}
                  />
                  {[260, 400, 540].map((s) => (
                    <span
                      key={s}
                      className="absolute rounded-full border border-white/[0.09]"
                      style={{
                        width: s,
                        height: s,
                        right: -s / 2.6,
                        top: -s / 2.6,
                      }}
                    />
                  ))}
                </div>

                {/* Closed Face */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-300 ${
                    on ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center">
                    <Icon
                      className={`h-24 w-24 stroke-[1.35] transition-all duration-500 group-hover:scale-105 ${
                        isGreen
                          ? "text-green-600/25 group-hover:text-green-600/40"
                          : "text-[#670EF7]/25 group-hover:text-[#670EF7]/40"
                      }`}
                    />
                  </div>
                  <span
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      isGreen
                        ? "bg-gradient-to-r from-green-600 to-green-400"
                        : "bg-gradient-to-r from-[#670EF7] to-[#8B5CF6]"
                    }`}
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className={`font-inter text-2xl font-bold tabular-nums ${
                        isGreen ? "text-green-300" : "text-violet-300"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors duration-300 ${
                        isGreen
                          ? "border-green-200 text-green-700 group-hover:border-green-600 group-hover:bg-green-600 group-hover:text-white"
                          : "border-violet-200 text-[#670EF7] group-hover:border-[#670EF7] group-hover:bg-[#670EF7] group-hover:text-white"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                        isGreen
                          ? "bg-gradient-to-br from-green-600 to-green-800 shadow-[0_10px_24px_-10px_rgba(21,128,61,0.7)]"
                          : "bg-gradient-to-br from-[#670EF7] to-[#5B0CE0] shadow-[0_10px_24px_-10px_rgba(103,14,247,0.7)]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 line-clamp-5 font-inter text-[16px] font-semibold leading-snug tracking-[-0.01em] text-[#08080C]">
                      {point.lead}
                    </h3>
                  </div>
                </div>

                {!on && (
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Open: ${point.lead}`}
                    aria-expanded={false}
                    className={`absolute inset-0 z-10 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 ${
                      isGreen
                        ? "focus-visible:ring-green-600"
                        : "focus-visible:ring-[#670EF7]"
                    }`}
                  />
                )}

                {/* Open Face */}
                <div
                  aria-hidden={!on}
                  className={`absolute inset-y-0 left-0 flex w-[min(560px,100%)] min-w-[420px] flex-col justify-between p-9 text-white transition-opacity duration-500 ${
                    on ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
                  }`}
                >
                  <span
                    className="pointer-events-none absolute -bottom-12 right-6 select-none font-inter text-[14rem] font-bold leading-none tracking-tighter text-white/[0.07]"
                    aria-hidden="true"
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="relative flex items-center gap-4">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_12px_30px_-10px_rgba(8,8,12,0.45)] ${
                        isGreen ? "text-green-700" : "text-[#670EF7]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`font-inter text-sm font-semibold uppercase tracking-[0.16em] ${
                        isGreen ? "text-green-200" : "text-violet-200"
                      }`}
                    >
                      Principle {pad(i + 1)}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="max-w-[460px] font-inter text-[30px] font-bold leading-[1.12] tracking-[-0.02em]">
                      {point.lead}
                    </h3>
                    <p
                      className={`mt-5 max-w-[480px] font-poppins text-[15px] leading-relaxed ${
                        isGreen ? "text-green-50/90" : "text-violet-50/90"
                      }`}
                    >
                      {point.body}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile / Tablet Accordion */}
        <div className="mt-10 space-y-3 lg:hidden">
          {items.map((point, i) => {
            const on = mOpen === i;
            const Icon = WHY_ICONS[i % WHY_ICONS.length];

            return (
              <div
                key={point.lead}
                className={`relative overflow-hidden rounded-3xl border transition-all duration-500 ${
                  on
                    ? isGreen
                      ? "border-green-700/30 shadow-[0_30px_60px_-30px_rgba(21,128,61,0.48)]"
                      : "border-[#670EF7]/30 shadow-[0_30px_60px_-30px_rgba(103,14,247,0.48)]"
                    : isGreen
                      ? "border-green-100 bg-gradient-to-b from-green-50/70 to-white"
                      : "border-violet-100 bg-gradient-to-b from-[#F8F6FF] to-white"
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 ${openGradient} transition-opacity duration-500 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setMOpen(on ? null : i)}
                  className={`relative flex w-full items-center gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isGreen
                      ? "focus-visible:ring-green-600"
                      : "focus-visible:ring-[#670EF7]"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      on
                        ? isGreen
                          ? "bg-white text-green-700"
                          : "bg-white text-[#670EF7]"
                        : isGreen
                          ? "bg-green-50 text-green-700"
                          : "bg-[#F3EEFF] text-[#670EF7]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-poppins text-[10px] font-bold uppercase tracking-wider ${
                        on
                          ? isGreen
                            ? "text-green-200"
                            : "text-violet-200"
                          : isGreen
                            ? "text-green-700"
                            : "text-[#670EF7]"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`mt-1 block font-inter text-base font-semibold leading-snug ${
                        on ? "text-white" : "text-[#08080C]"
                      }`}
                    >
                      {point.lead}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-500 ${
                      on ? "rotate-180 text-white" : "text-neutral-400"
                    }`}
                  />
                </button>

                <div
                  className={`relative grid transition-[grid-template-rows] duration-500 ${EASE} ${
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  aria-hidden={!on}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 text-white">
                      <p
                        className={`font-poppins text-sm leading-relaxed ${
                          isGreen ? "text-green-50/90" : "text-violet-50/90"
                        }`}
                      >
                        {point.body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
