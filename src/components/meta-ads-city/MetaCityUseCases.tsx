"use client";

import React, { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { type Accent, CONTAINER, CtaButton, Icon, SectionHeading } from "./primitives";

const MAX_ITEMS = 5;
const EASE = "ease-[cubic-bezier(.22,.8,.2,1)]";
const pad = (n: number) => String(n).padStart(2, "0");

const USECASE_THEMES: Record<
  Accent,
  {
    gradient: string;
    washRight: string;
    washLeft: string;
    cardOpen: string;
    cardClosed: string;
    openOrb: string;
    watermark: string;
    bottomBar: string;
    closedNum: string;
    plusBtn: string;
    closedIcon: string;
    closedKicker: string;
    focusRing: string;
    openIcon: string;
    openKicker: string;
    openDesc: string;
    mobileOpen: string;
    mobileClosed: string;
    mobileFocus: string;
    mobileIconOpen: string;
    mobileIconClosed: string;
    mobileKickerOpen: string;
  }
> = {
  blue: {
    gradient: "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800",
    washRight: "bg-blue-100/60",
    washLeft: "bg-indigo-100/50",
    cardOpen: "border-blue-500/30 shadow-[0_40px_80px_-32px_rgba(37,99,235,0.55)]",
    cardClosed:
      "border-blue-100 bg-gradient-to-b from-blue-50 via-white to-blue-50/40 shadow-[0_18px_40px_-30px_rgba(37,99,235,0.45)] hover:border-blue-300 hover:shadow-[0_30px_60px_-28px_rgba(37,99,235,0.5)]",
    openOrb: "bg-sky-300/30",
    watermark: "text-blue-200/60 group-hover:text-blue-300/70",
    bottomBar: "from-blue-600 to-sky-400",
    closedNum: "text-blue-300",
    plusBtn: "border-blue-200 text-blue-600 group-hover:border-blue-600 group-hover:bg-blue-600",
    closedIcon: "from-blue-600 to-blue-700 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.8)]",
    closedKicker: "text-blue-600",
    focusRing: "focus-visible:ring-blue-500",
    openIcon: "text-blue-700",
    openKicker: "text-blue-100/80",
    openDesc: "text-blue-50/90",
    mobileOpen: "border-blue-500/30 shadow-[0_30px_60px_-30px_rgba(37,99,235,0.55)]",
    mobileClosed: "border-blue-100 bg-gradient-to-b from-blue-50 to-white",
    mobileFocus: "focus-visible:ring-blue-500",
    mobileIconOpen: "bg-white text-blue-700",
    mobileIconClosed: "bg-blue-50 text-blue-600",
    mobileKickerOpen: "text-blue-100",
  },
  "sa-green": {
    gradient: "bg-gradient-to-br from-[#007A3D] via-[#006633] to-[#004D26]",
    washRight: "bg-[#E8F8EF]",
    washLeft: "bg-emerald-100/50",
    cardOpen: "border-emerald-500/30 shadow-[0_40px_80px_-32px_rgba(0,122,61,0.5)]",
    cardClosed:
      "border-[#D6EEE0] bg-gradient-to-b from-[#E8F8EF]/80 via-white to-[#F7FCF9] shadow-[0_18px_40px_-30px_rgba(0,122,61,0.4)] hover:border-[#007A3D]/50 hover:shadow-[0_30px_60px_-28px_rgba(0,122,61,0.45)]",
    openOrb: "bg-emerald-300/30",
    watermark: "text-emerald-200/70 group-hover:text-emerald-300/80",
    bottomBar: "from-[#007A3D] to-emerald-400",
    closedNum: "text-emerald-300",
    plusBtn: "border-[#D6EEE0] text-[#007A3D] group-hover:border-[#007A3D] group-hover:bg-[#007A3D]",
    closedIcon: "from-[#007A3D] to-[#005C2E] shadow-[0_10px_24px_-10px_rgba(0,122,61,0.75)]",
    closedKicker: "text-[#007A3D]",
    focusRing: "focus-visible:ring-[#007A3D]",
    openIcon: "text-[#005C2E]",
    openKicker: "text-emerald-100/85",
    openDesc: "text-emerald-50/90",
    mobileOpen: "border-emerald-500/30 shadow-[0_30px_60px_-30px_rgba(0,122,61,0.5)]",
    mobileClosed: "border-[#D6EEE0] bg-gradient-to-b from-[#E8F8EF]/80 to-white",
    mobileFocus: "focus-visible:ring-[#007A3D]",
    mobileIconOpen: "bg-white text-[#005C2E]",
    mobileIconClosed: "bg-[#E8F8EF] text-[#007A3D]",
    mobileKickerOpen: "text-emerald-100",
  },
  "ca-red": {
    gradient: "bg-gradient-to-br from-[#D80621] via-[#B8051C] to-[#8C0315]",
    washRight: "bg-[#FEECEE]",
    washLeft: "bg-red-100/50",
    cardOpen: "border-red-500/30 shadow-[0_40px_80px_-32px_rgba(216,6,33,0.5)]",
    cardClosed:
      "border-[#F9D6DA] bg-gradient-to-b from-[#FEECEE]/80 via-white to-[#FFF7F8] shadow-[0_18px_40px_-30px_rgba(216,6,33,0.4)] hover:border-[#D80621]/50 hover:shadow-[0_30px_60px_-28px_rgba(216,6,33,0.45)]",
    openOrb: "bg-red-300/30",
    watermark: "text-red-200/70 group-hover:text-red-300/80",
    bottomBar: "from-[#D80621] to-red-400",
    closedNum: "text-red-300",
    plusBtn: "border-[#F9D6DA] text-[#D80621] group-hover:border-[#D80621] group-hover:bg-[#D80621]",
    closedIcon: "from-[#D80621] to-[#A80419] shadow-[0_10px_24px_-10px_rgba(216,6,33,0.75)]",
    closedKicker: "text-[#D80621]",
    focusRing: "focus-visible:ring-[#D80621]",
    openIcon: "text-[#A80419]",
    openKicker: "text-red-100/85",
    openDesc: "text-red-50/90",
    mobileOpen: "border-red-500/30 shadow-[0_30px_60px_-30px_rgba(216,6,33,0.5)]",
    mobileClosed: "border-[#F9D6DA] bg-gradient-to-b from-[#FEECEE]/80 to-white",
    mobileFocus: "focus-visible:ring-[#D80621]",
    mobileIconOpen: "bg-white text-[#A80419]",
    mobileIconClosed: "bg-[#FEECEE] text-[#D80621]",
    mobileKickerOpen: "text-red-100",
  },
};

/**
 * "When Meta Ads may be the right move" – expanding cards, white theme.
 *
 * Closed cards are white and quiet; the open one is the brand gradient, so it is the only
 * thing competing for attention. Click (or use the arrows) to switch – no hover-jumping.
 * Content-agnostic: 3–5 items, any number of tags, any wording.
 * lg+ = card rail · below lg = accordion.
 */
export default function MetaCityUseCases({
  data,
  accent = "blue",
}: {
  data: MetaAdsCityPageData["useCases"];
  accent?: Accent;
}) {
  const items = data.items.slice(0, MAX_ITEMS);
  const t = USECASE_THEMES[accent];

  const [active, setActive] = useState(0); // desktop rail (always one open)
  const [mOpen, setMOpen] = useState<number | null>(0); // mobile accordion (can fully close)

  return (
    <section id="use-cases" className="relative overflow-hidden border-t border-gray-200 bg-white py-20 text-[#08080C] md:py-28">
      {/* faint brand wash so the white doesn't feel flat */}
      <div className={`pointer-events-none absolute -right-40 top-10 h-[380px] w-[480px] rounded-full blur-[130px] ${t.washRight}`} />
      <div className={`pointer-events-none absolute -left-40 bottom-0 h-[320px] w-[420px] rounded-full blur-[130px] ${t.washLeft}`} />

      <div className={`${CONTAINER} relative`}>
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <SectionHeading eyebrow={data.eyebrow} title={data.h2} accent={accent} className="lg:col-span-7" />
          <div className="lg:col-span-5">
            <p className="font-poppins text-base leading-relaxed text-gray-600 md:text-lg">{data.intro}</p>
          </div>
        </div>

        {/* ───────── desktop rail ───────── */}
        <div className="mt-12 hidden gap-4 lg:flex">
          {items.map((it, i) => {
            const on = i === active;
            return (
              <article
                key={it.title}
                className={`group relative h-[540px] min-w-0 basis-0 overflow-hidden rounded-[28px] border transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} ${
                  on ? `flex-[3.6] ${t.cardOpen}` : `flex-1 hover:-translate-y-1 ${t.cardClosed}`
                }`}
              >
                {/* gradient layer fades in on the open card */}
                <div className={`absolute inset-0 ${t.gradient} transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} />
                <div className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}>
                  <span className={`absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl ${t.openOrb}`} />
                  {[260, 400, 540].map((s) => (
                    <span
                      key={s}
                      className="absolute rounded-full border border-white/[0.09]"
                      style={{ width: s, height: s, right: -s / 2.6, top: -s / 2.6 }}
                    />
                  ))}
                </div>

                {/* closed face – the whole card is the button */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-300 ${
                    on ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  {/* faint line-art watermark + hover accent bar */}
                  <Icon
                    name={it.icon}
                    className={`pointer-events-none absolute -right-8 top-20 h-44 w-44 -rotate-6 stroke-[1] transition-all duration-500 group-hover:-rotate-3 ${t.watermark}`}
                  />
                  <span
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 ${t.bottomBar}`}
                  />

                  <div className="relative flex items-start justify-between">
                    <span className={`font-inter text-2xl font-bold tabular-nums ${t.closedNum}`}>{pad(i + 1)}</span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors duration-300 group-hover:text-white ${t.plusBtn}`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="relative">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white ${t.closedIcon}`}>
                      <Icon name={it.icon} className="h-5 w-5" />
                    </span>
                    <p className={`mt-5 font-poppins text-[11px] font-bold uppercase leading-snug tracking-wider ${t.closedKicker}`}>
                      {it.kicker}
                    </p>
                    <h3 className="mt-2 line-clamp-5 font-inter text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#08080C]">
                      {it.title}
                    </h3>
                  </div>
                </div>
                {!on && (
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Open: ${it.title}`}
                    aria-expanded={false}
                    className={`absolute inset-0 z-10 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 ${t.focusRing}`}
                  />
                )}

                {/* open face – fixed width so text never reflows while the card animates */}
                <div
                  aria-hidden={!on}
                  className={`absolute inset-y-0 left-0 flex w-[min(620px,100%)] min-w-[500px] flex-col justify-between p-10 text-white transition-opacity duration-500 ${
                    on ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
                  }`}
                >
                  <span
                    className="pointer-events-none absolute -bottom-12 right-6 select-none font-inter text-[15rem] font-bold leading-none tracking-tighter text-white/[0.07]"
                    aria-hidden="true"
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="relative flex items-center gap-5">
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_12px_30px_-10px_rgba(8,8,12,0.5)] ${t.openIcon}`}>
                      <Icon name={it.icon} className="h-6 w-6" />
                    </span>
                    {/* same size as the title below, softened so the title still leads */}
                    <span className={`font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${t.openKicker}`}>
                      {it.kicker}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="max-w-[480px] font-inter text-[34px] font-bold leading-[1.1] tracking-[-0.02em]">{it.title}</h3>
                    <p className={`mt-5 max-w-[520px] font-poppins text-[15px] leading-relaxed ${t.openDesc}`}>
                      {it.description}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/20 pt-5">
                      {it.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 font-poppins text-xs font-medium"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ───────── mobile / tablet accordion ───────── */}
        <div className="mt-10 space-y-3 lg:hidden">
          {items.map((it, i) => {
            const on = mOpen === i;
            return (
              <div
                key={it.title}
                className={`relative overflow-hidden rounded-3xl border transition-all duration-500 ${on ? t.mobileOpen : t.mobileClosed}`}
              >
                <div className={`pointer-events-none absolute inset-0 ${t.gradient} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setMOpen(on ? null : i)}
                  className={`relative flex w-full items-center gap-4 p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${t.mobileFocus}`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                      on ? t.mobileIconOpen : t.mobileIconClosed
                    }`}
                  >
                    <Icon name={it.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-poppins text-[10px] font-bold uppercase tracking-wider ${on ? t.mobileKickerOpen : t.closedKicker}`}>
                      {pad(i + 1)} · {it.kicker}
                    </span>
                    <span className={`mt-1 block font-inter text-base font-semibold leading-snug ${on ? "text-white" : "text-[#08080C]"}`}>
                      {it.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-500 ${on ? "rotate-180 text-white" : "text-gray-400"}`}
                  />
                </button>

                <div
                  className={`relative grid transition-[grid-template-rows] duration-500 ${EASE} ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  aria-hidden={!on}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 text-white">
                      <p className={`font-poppins text-sm leading-relaxed ${t.openDesc}`}>
                        {it.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {it.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/25 bg-white/15 px-3 py-1 font-poppins text-xs font-medium"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center md:mt-14">
          <CtaButton label={data.cta.label} accent={accent} source="use-cases" />
        </div>
      </div>
    </section>
  );
}