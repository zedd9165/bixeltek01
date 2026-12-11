"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Layers,
  MousePointerClick,
  Rocket,
  Search,
} from "lucide-react";
import type { CityPageData } from "@/types/cityPage";

interface CityProcessSectionProps {
  process: CityPageData["process"];
}

const STAGE_ICONS = [Search, Compass, Layers, MousePointerClick, Rocket];

const ICON_COLORS = [
  "text-[#670EF7]",
  "text-indigo-600",
  "text-purple-600",
  "text-cyan-600",
  "text-emerald-600",
];

export default function CityProcessSection({ process }: CityProcessSectionProps) {
  const [activeTab, setActiveTab] = useState(0);
  const current = process.stages[activeTab] ?? process.stages[0];

  return (
    <section className="scroll-mt-24 py-24 bg-white text-[#08080C] relative border-b border-neutral-200">
      <div className="w-full lg:max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEFF] border border-[#670EF7]/20 text-[#670EF7] text-xs font-poppins font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#670EF7]" />
            <span>{process.eyebrow}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-inter text-[#08080C] tracking-tight leading-[1.15] mb-5">
            {process.heading}
          </h2>
          <p className="text-base md:text-lg text-neutral-600 font-poppins leading-relaxed">
            {process.supportingStatement}
          </p>
        </div>

        {/* Tabbed Interactive Layout (matching WebDesignWebsiteTypesPreview) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Stage Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-2.5 justify-between">
            {process.stages.map((stage, idx) => {
              const isActive = activeTab === idx;
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];

              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#670EF7] ${
                    isActive
                      ? "bg-[#F3EEFF] border-[#670EF7] text-[#08080C] shadow-sm"
                      : "bg-[#F6F7FA] border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:border-neutral-300"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-[#670EF7] text-white shadow-md shadow-[#670EF7]/25"
                          : `bg-white border border-neutral-200 group-hover:bg-[#670EF7] group-hover:text-white group-hover:border-[#670EF7] ${
                              ICON_COLORS[idx % ICON_COLORS.length]
                            }`
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-inter font-bold text-base sm:text-lg text-[#08080C] truncate">
                        {stage.title}
                      </div>
                      <div className="text-xs text-neutral-500 font-poppins truncate">
                        Stage {stage.number}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive
                        ? "translate-x-0 text-[#670EF7] opacity-100"
                        : "-translate-x-2 opacity-0 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Visual Card with Persistent Image Layers */}
          {current && (
            <div className="lg:col-span-7">
              <div className="relative w-full h-[520px] rounded-3xl overflow-hidden border border-neutral-200/80 shadow-[0_16px_45px_rgba(0,0,0,0.08)] bg-[#0D051B] isolate">
                {/* Stacked Persistent Image Layers */}
                <div className="absolute inset-0 z-0">
                  {process.stages.map((stage, idx) => {
                    const isSelected = activeTab === idx;
                    if (!stage.image) return null;

                    return (
                      <div
                        key={stage.number}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          isSelected
                            ? "opacity-100 z-10"
                            : "opacity-0 z-0 pointer-events-none"
                        }`}
                      >
                        <Image
                          src={stage.image}
                          alt={stage.title}
                          fill
                          priority={idx === 0}
                          placeholder={
                            typeof stage.image !== "string" ? "blur" : undefined
                          }
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover scale-105"
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Persistent Dark-Purple Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D051B] via-[#0D051B]/75 to-[#0D051B]/25 z-20 pointer-events-none" />

                {/* Dynamic Content Overlay */}
                <div className="relative z-30 h-full flex flex-col justify-between p-8 md:p-12 overflow-hidden pointer-events-auto">
                  {/* Top Badge + Counter */}
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#670EF7]/90 text-white text-xs font-semibold font-poppins shadow-md">
                      Stage {current.number}
                    </span>
                    <span className="text-xs font-mono font-medium text-neutral-200 bg-black/45 px-3 py-1 rounded-full border border-white/15">
                      {current.number} /{" "}
                      {String(process.stages.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom Description with Smooth Text Transition */}
                  <div className="relative space-y-4 max-w-xl">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.number}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="space-y-3"
                      >
                        <h3 className="text-2xl sm:text-3xl font-bold font-inter text-white leading-tight">
                          {current.title}
                        </h3>
                        <p className="text-sm sm:text-base text-neutral-200 font-poppins leading-relaxed">
                          {current.whatHappens}
                        </p>
                        <div className="pt-2 border-t border-white/15">
                          <p className="text-xs sm:text-sm text-violet-200 font-poppins font-medium leading-relaxed">
                            {current.whatToExpect}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bridge Line */}
        <p className="mt-8 font-poppins text-sm text-neutral-500">
          {process.bridgeLine}
        </p>
      </div>
    </section>
  );
}
