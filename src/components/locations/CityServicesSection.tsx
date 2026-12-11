"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityCapabilityItem, CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";

interface CityServicesSectionProps {
  services: CityPageData["services"];
}

type Pillar = CityCapabilityItem["pillar"];

const PILLAR_ORDER: Pillar[] = ["GROW", "BUILD", "AUTOMATE"];

// dot = readable on white, glow = bright version used on the dark stage
const PILLAR_META: Record<Pillar, { subtitle: string; dot: string; glow: string }> = {
  GROW: { subtitle: "Attract demand & measure return", dot: "#0891B2", glow: "#22D3EE" },
  BUILD: { subtitle: "Websites, stores & applications", dot: "#7C3AED", glow: "#8B5CF6" },
  AUTOMATE: { subtitle: "Follow-up, CRM & attribution", dot: "#E11D48", glow: "#FB7185" },
};

const pretty = (p: Pillar) => p.charAt(0) + p.slice(1).toLowerCase();

/** Text blocks + link for one capability. Reused in the desktop stage and the mobile accordion. */
function Detail({ cap, onDark }: { cap: CityCapabilityItem; onDark: boolean }) {
  const label = onDark ? "text-white/50" : "text-neutral-500";
  const body = onDark ? "text-white/75" : "text-neutral-700";
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <p className={`font-poppins text-sm font-semibold ${label}`}>When you might need it</p>
          <p className={`mt-2 font-poppins text-[15px] leading-relaxed ${body}`}>{cap.whenYouNeedIt}</p>
        </div>
        <div>
          <p className={`font-poppins text-sm font-semibold ${label}`}>What we do</p>
          <p className={`mt-2 font-poppins text-[15px] leading-relaxed ${body}`}>{cap.whatWeDo}</p>
        </div>
      </div>

      <div className={`mt-6 flex items-start gap-3 rounded-2xl p-4 ${onDark ? "bg-white/10" : "bg-[#670EF7]/10"}`}>
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#670EF7] text-white">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className={`font-poppins text-sm font-semibold ${onDark ? "text-violet-300" : "text-[#670EF7]"}`}>
            What it should improve
          </p>
          <p className={`mt-1 font-poppins text-[15px] font-medium leading-relaxed ${onDark ? "text-white" : "text-[#08080C]"}`}>
            {cap.whatItShouldImprove}
          </p>
        </div>
      </div>

      <Link
        href={cap.href}
        className={`group mt-6 inline-flex items-center gap-2 font-poppins text-sm font-semibold transition-colors ${
          onDark ? "text-white hover:text-violet-300" : "text-[#670EF7] hover:text-[#08080C]"
        }`}
      >
        {cap.ctaLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export default function CityServicesSection({ services }: CityServicesSectionProps) {
  const [tab, setTab] = useState<"ALL" | Pillar>("ALL");
  const [selectedId, setSelectedId] = useState<string | undefined>(services.items[0]?.id);

  const visible = PILLAR_ORDER.flatMap((p) =>
    services.items.filter((i) => i.pillar === p && (tab === "ALL" || tab === p))
  );
  const selected = visible.find((i) => i.id === selectedId) ?? visible[0];

  return (
    <section
      id={services.anchorId}
      className="w-full scroll-mt-24 border-b border-neutral-200 bg-white py-20 text-[#08080C] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="max-w-3xl">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            {services.heading}
          </h2>
          <p className="mt-4 font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg">
            {services.supportingStatement}
          </p>
        </div>

        {/* Filter doubles as the colour legend */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter capabilities by pillar">
          {(["ALL", ...PILLAR_ORDER] as const).map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-poppins text-sm font-semibold transition-colors ${
                  active ? "bg-[#08080C] text-white" : "bg-[#F6F7FA] text-neutral-600 hover:bg-neutral-200/70"
                }`}
              >
                {t !== "ALL" && <span className="h-2.5 w-2.5 rounded-full" style={{ background: PILLAR_META[t].glow }} />}
                {t === "ALL" ? `All ${services.items.length}` : pretty(t)}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Index */}
          <ul className="border-t border-neutral-200 lg:col-span-5">
            {visible.map((cap) => {
              const active = cap.id === selected?.id;
              return (
                <li key={cap.id} className="border-b border-neutral-200">
                  <button
                    type="button"
                    aria-current={active}
                    onClick={() => setSelectedId(cap.id)}
                    className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#670EF7]"
                  >
                    <span
                      className={`h-3 shrink-0 rounded-full transition-all ${active ? "w-8" : "w-3"}`}
                      style={{ background: PILLAR_META[cap.pillar].dot }}
                    />
                    <span
                      className={`font-inter text-xl font-bold leading-snug transition-colors sm:text-2xl ${
                        active ? "text-[#08080C]" : "text-neutral-400 group-hover:text-neutral-700"
                      }`}
                    >
                      {cap.name}
                    </span>
                    <ArrowRight
                      className={`ml-auto hidden h-5 w-5 shrink-0 text-[#670EF7] transition-opacity lg:block ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>

                  {/* Mobile: detail opens inline */}
                  {active && (
                    <div className="pb-6 pl-7 lg:hidden">
                      <p className="mb-4 font-inter text-lg font-bold leading-snug">{cap.problemAddressed}</p>
                      <Detail cap={cap} onDark={false} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop: sticky stage */}
          <div className="hidden lg:col-span-7 lg:block">
            {selected && (
              <div className="sticky top-28 overflow-hidden rounded-[32px] bg-[#08080C] p-10 text-white xl:p-12">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-[110px] transition-colors duration-500"
                  style={{ background: PILLAR_META[selected.pillar].glow }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3 font-poppins text-sm text-white/60">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: PILLAR_META[selected.pillar].glow }} />
                    <span className="font-semibold text-white">{pretty(selected.pillar)}</span>
                    <span>{PILLAR_META[selected.pillar].subtitle}</span>
                  </div>
                  <p className="mt-6 font-poppins text-sm text-white/50">The problem</p>
                  <h3 className="mt-2 max-w-2xl font-inter text-2xl font-bold leading-tight tracking-tight xl:text-[32px]">
                    {selected.problemAddressed}
                  </h3>
                  <div className="mt-8 border-t border-white/10 pt-8">
                    <Detail cap={selected} onDark />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA + bridge */}
        <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-neutral-200 bg-[#F6F7FA] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-inter text-base font-semibold sm:text-lg">{services.ctaPrompt}</p>
            <p className="mt-2 font-poppins text-sm text-neutral-600">{services.bridgeLine}</p>
          </div>
          <div className="shrink-0">
            <CityActionButton cta={services.cta} variant="primary-light" />
          </div>
        </div>
      </div>
    </section>
  );
}
