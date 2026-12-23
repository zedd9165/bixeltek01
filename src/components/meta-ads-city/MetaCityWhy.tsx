"use client";

import React, { useState } from "react";
import { Info, ShieldCheck } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { type Accent, CONTAINER, Icon, SectionHeading } from "./primitives";

type Why = MetaAdsCityPageData["why"];
type Proof = NonNullable<Why["proof"]>;

/** where each card sits relative to the front one (0 = front) */
const SLOTS = [
  { t: "translate(0%,0%) rotate(0deg) scale(1)", z: 30, o: 1 },
  { t: "translate(15%,-3%) rotate(5deg) scale(.92)", z: 20, o: 0.95 },
  { t: "translate(-15%,4%) rotate(-5deg) scale(.92)", z: 10, o: 0.9 },
  { t: "translate(0%,-7%) rotate(0deg) scale(.84)", z: 5, o: 0.55 },
];

const WHY_THEMES: Record<
  Accent,
  {
    shotGlow: string;
    shotRing: string;
    dotActive: string;
    dotInactive: string;
    glowLeft: string;
    glowRight: string;
    pill: string;
    bar: string;
    rowHover: string;
    iconBox: string;
    numHover: string;
    noteGlow: string;
    noteBadge: string;
  }
> = {
  blue: {
    shotGlow: "bg-blue-500/20",
    shotRing: "focus-visible:ring-blue-500",
    dotActive: "w-8 bg-blue-600",
    dotInactive: "w-2 bg-gray-300 hover:bg-blue-300",
    glowLeft: "bg-blue-100/70",
    glowRight: "bg-indigo-100/60",
    pill: "border-blue-200 bg-blue-50 text-blue-700",
    bar: "from-blue-600 to-sky-400",
    rowHover: "group-hover:bg-blue-50/50",
    iconBox: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
    numHover: "group-hover:text-blue-400",
    noteGlow: "bg-blue-600/40",
    noteBadge: "bg-blue-600",
  },
  "sa-green": {
    shotGlow: "bg-[#007A3D]/20",
    shotRing: "focus-visible:ring-[#007A3D]",
    dotActive: "w-8 bg-[#007A3D]",
    dotInactive: "w-2 bg-gray-300 hover:bg-emerald-300",
    glowLeft: "bg-[#E8F8EF]",
    glowRight: "bg-emerald-100/60",
    pill: "border-[#D6EEE0] bg-[#E8F8EF] text-[#007A3D]",
    bar: "from-[#007A3D] to-emerald-400",
    rowHover: "group-hover:bg-[#F7FCF9]",
    iconBox: "bg-[#E8F8EF] text-[#007A3D] group-hover:bg-[#007A3D]",
    numHover: "group-hover:text-emerald-500",
    noteGlow: "bg-[#007A3D]/40",
    noteBadge: "bg-[#007A3D]",
  },
  "ca-red": {
    shotGlow: "bg-[#D80621]/20",
    shotRing: "focus-visible:ring-[#D80621]",
    dotActive: "w-8 bg-[#D80621]",
    dotInactive: "w-2 bg-gray-300 hover:bg-red-300",
    glowLeft: "bg-[#FEECEE]",
    glowRight: "bg-red-100/60",
    pill: "border-[#F9D6DA] bg-[#FEECEE] text-[#D80621]",
    bar: "from-[#D80621] to-red-400",
    rowHover: "group-hover:bg-[#FFF7F8]",
    iconBox: "bg-[#FEECEE] text-[#D80621] group-hover:bg-[#D80621]",
    numHover: "group-hover:text-red-400",
    noteGlow: "bg-[#D80621]/40",
    noteBadge: "bg-[#D80621]",
  },
};

/** Stack of dashboard screens – click a screen behind to bring it forward */
function ShotStack({ proof, accent = "blue" }: { proof: Proof; accent?: Accent }) {
  const shots = proof.shots;
  const n = shots.length;
  const [front, setFront] = useState(0);
  const current = shots[front];
  const t = WHY_THEMES[accent];

  return (
    <div>
      <div className="relative">
        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] ${t.shotGlow}`}
          aria-hidden="true"
        />

        {/* all frames share one grid cell, so the box is as tall as the tallest screen */}
        <div className="relative mx-auto grid w-[76%] max-w-[440px] place-items-center py-6 sm:w-[80%]">
          {shots.map((s, i) => {
            const d = (i - front + n) % n;
            const slot = SLOTS[Math.min(d, SLOTS.length - 1)];
            const isFront = d === 0;
            const frame = (
              <div className="rounded-[26px] bg-[#0E1018] p-2 shadow-[0_40px_70px_-28px_rgba(8,8,12,0.75)] ring-1 ring-black/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} className="block h-auto w-full rounded-[20px]" draggable={false} />
              </div>
            );
            const style: React.CSSProperties = {
              gridArea: "1 / 1",
              transform: slot.t,
              zIndex: slot.z,
              opacity: slot.o,
            };
            return isFront ? (
              <div key={s.src} className="w-full transition-all duration-700 ease-[cubic-bezier(.22,.8,.2,1)]" style={style}>
                {frame}
              </div>
            ) : (
              <button
                key={s.src}
                type="button"
                onClick={() => setFront(i)}
                aria-label={`Show ${s.label}`}
                className={`w-full cursor-pointer text-left transition-all duration-700 ease-[cubic-bezier(.22,.8,.2,1)] hover:brightness-110 focus:outline-none focus-visible:ring-2 ${t.shotRing}`}
                style={style}
              >
                {frame}
              </button>
            );
          })}
        </div>
      </div>

      {/* caption + dots */}
      <div key={front} className="mc-rise mt-6 text-center">
        <p className="font-inter text-base font-semibold">{current.label}</p>
        <p className="mx-auto mt-1 max-w-sm font-poppins text-sm leading-snug text-gray-600">{current.caption}</p>
      </div>
      {n > 1 && (
        <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Dashboard screens">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === front}
              aria-label={s.label}
              onClick={() => setFront(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === front ? t.dotActive : t.dotInactive}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MetaCityWhy({ data, accent = "blue" }: { data: Why; accent?: Accent }) {
  const hasProof = !!data.proof && data.proof.shots.length > 0;
  const t = WHY_THEMES[accent];

  return (
    <section id="why-bixeltek" className="relative overflow-hidden border-t border-gray-200 bg-white py-20 text-[#08080C] md:py-28">
      <div className={`pointer-events-none absolute -left-40 top-20 h-[380px] w-[380px] rounded-full blur-[110px] ${t.glowLeft}`} />
      <div className={`pointer-events-none absolute -right-40 top-[40%] h-[360px] w-[360px] rounded-full blur-[110px] ${t.glowRight}`} />

      <div className={`${CONTAINER} relative`}>
        {/* one two-column body: left = heading + points, right = screens spanning the full height */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className={hasProof ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="max-w-3xl">
              <SectionHeading eyebrow={data.eyebrow} title={data.h2} accent={accent} />
              <p className="mt-5 font-poppins text-base leading-relaxed text-gray-600 md:text-[17px]">{data.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {data.capabilities.map((c) => (
                  <li key={c} className={`rounded-full border px-3.5 py-1.5 font-poppins text-xs font-semibold ${t.pill}`}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
              {data.principles.map((p, i) => (
                <li key={p.title} className="group relative">
                  <span
                    className={`pointer-events-none absolute inset-y-0 left-0 w-1 origin-top scale-y-0 rounded-full bg-gradient-to-b transition-transform duration-500 group-hover:scale-y-100 ${t.bar}`}
                  />
                  <div className={`flex gap-5 px-1 py-7 transition-colors duration-300 sm:px-5 ${t.rowHover}`}>
                    <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors group-hover:text-white ${t.iconBox}`}>
                      {p.icon && <Icon name={p.icon} className="h-6 w-6" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-inter text-lg font-semibold leading-snug md:text-xl">{p.title}</h3>
                        <span className={`font-inter text-sm font-bold tabular-nums text-gray-300 transition-colors ${t.numHover}`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600 md:text-[15px]">{p.description}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* screens: column stretches to the full left-side height, stack sits centred in it */}
          {hasProof && (
            <div className="lg:col-span-5 lg:flex lg:items-center">
              <div className="w-full">
                <ShotStack proof={data.proof!} accent={accent} />
              </div>
            </div>
          )}
        </div>

        {/* closing note */}
        <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#08080C] p-6 text-white sm:p-8 md:mt-16">
          <div className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl ${t.noteGlow}`} />
          <div className="relative flex items-start gap-4 sm:items-center">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.noteBadge}`}>
              <ShieldCheck className="h-5 w-5" />
            </span>
            <p className="max-w-4xl font-poppins text-sm leading-relaxed text-gray-300 md:text-[15px]">{data.closingNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}