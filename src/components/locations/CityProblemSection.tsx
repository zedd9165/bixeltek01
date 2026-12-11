import React from "react";
import {
  AlertTriangle,
  BarChart3,
  GitCompareArrows,
  ListChecks,
  Smartphone,
  Target,
  TrendingUp,
} from "lucide-react";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";

interface CityProblemSectionProps {
  problem: CityPageData["problem"];
  accentTone?: "violet" | "indigo" | "green";
}

const BREAKPOINT_ICONS = [
  Target,
  Smartphone,
  GitCompareArrows,
  ListChecks,
  BarChart3,
];

export default function CityProblemSection({
  problem,
  accentTone = "violet",
}: CityProblemSectionProps) {
  const isGreen = accentTone === "green";
  // Highlight "to convert." if present in the approved heading without changing the text
  const accentPhrase = "to convert.";
  const splitIdx = problem.heading.indexOf(accentPhrase);
  const headingLead = splitIdx > 0 ? problem.heading.slice(0, splitIdx) : problem.heading;
  const headingAccent = splitIdx > 0 ? problem.heading.slice(splitIdx) : "";

  return (
    <section
      className={`relative overflow-hidden w-full bg-gradient-to-br ${
        isGreen
          ? "from-[#F7FBF8] via-[#FFFFFF] to-[#ECFDF5]"
          : "from-[#F8F9FE] via-[#FFFFFF] to-[#F3EEFF]"
      } text-[#08080C] py-20 sm:py-24 lg:py-28 border-b border-neutral-200`}
    >
      {/* Soft ambient corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full blur-[110px] ${
          isGreen ? "bg-green-600/[0.07]" : "bg-[#670EF7]/[0.07]"
        }`}
      />

      <div className="relative z-10 mx-auto w-full px-6 md:px-12 lg:max-w-[92%] lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT COLUMN: Narrative, Diagnostic Question & CTA */}
          <div className="lg:col-span-5">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold font-poppins ${
                isGreen
                  ? "bg-green-50 border-green-600/20 text-green-700"
                  : "bg-[#F1EEFF] border-[#670EF7]/15 text-[#670EF7]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isGreen ? "bg-green-700" : "bg-[#670EF7]"
                }`}
              />
              <span>{problem.eyebrow}</span>
            </div>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] font-inter text-[#08080C]">
              <span>{headingLead}</span>
              {headingAccent && (
                <span
                  className={`relative inline-block ${
                    isGreen ? "text-green-700" : "text-[#670EF7]"
                  }`}
                >
                  {headingAccent}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 12"
                    fill="none"
                    className={`absolute -bottom-1.5 left-0 w-full h-2.5 ${
                      isGreen ? "text-green-500" : "text-[#8B45FF]"
                    }`}
                  >
                    <path
                      d="M2 9.5C45 3 120 2 178 7.5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              )}
            </h2>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#475569] font-poppins">
              {problem.intro}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569] font-poppins">
              {problem.consequenceBody}
            </p>

            <p className="mt-5 text-sm sm:text-base font-bold text-[#08080C] font-inter">
              {problem.diagnosticQuestion}
            </p>

            <div className="mt-7">
              <CityActionButton cta={problem.cta} variant="primary-light" />
            </div>

            <p className="mt-5 text-xs sm:text-sm leading-relaxed text-neutral-500 font-poppins">
              {problem.bridgeLine}
            </p>
          </div>

          {/* CENTER COLUMN: Custom Bixeltek Conversion Warning Visual */}
          <div className="lg:col-span-2 hidden lg:flex items-center justify-center relative py-10">
            <div className="relative w-44 h-44 flex items-center justify-center">
              {/* Soft halo */}
              <div
                className={`absolute inset-0 rounded-full blur-xl ${
                  isGreen ? "bg-green-600/10" : "bg-[#670EF7]/10"
                }`}
              />

              {/* Mini Browser Window */}
              <div className="relative w-36 h-28 rounded-2xl border border-neutral-200/90 bg-white shadow-[0_20px_40px_-14px_rgba(11,18,32,0.16)] -rotate-6 p-3">
                <div className="flex items-center gap-1.5 pb-2 border-b border-neutral-100">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div className="mt-2.5 grid grid-cols-12 gap-2 items-center">
                  <div
                    className={`col-span-5 h-10 rounded-lg ${
                      isGreen ? "bg-green-50" : "bg-[#F1EEFF]"
                    }`}
                  />
                  <div className="col-span-7 space-y-1.5">
                    <div className="h-2 w-full rounded bg-neutral-200" />
                    <div className="h-2 w-4/5 rounded bg-neutral-100" />
                    <div className="h-2 w-3/5 rounded bg-neutral-100" />
                  </div>
                </div>
              </div>

              {/* Floating Chart Tile (Top Right) */}
              <div className="absolute -top-1 right-0 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-lg rotate-6">
                <TrendingUp
                  className={`h-6 w-6 ${
                    isGreen ? "text-green-700" : "text-[#670EF7]"
                  }`}
                />
              </div>

              {/* Floating Alert Badge (Bottom Right) */}
              <div
                className={`absolute -bottom-2 right-1 flex h-16 w-16 items-center justify-center rounded-2xl text-white -rotate-3 ${
                  isGreen
                    ? "bg-gradient-to-br from-green-500 to-green-700 shadow-[0_14px_30px_-8px_rgba(21,128,61,0.5)]"
                    : "bg-gradient-to-br from-[#8B45FF] to-[#670EF7] shadow-[0_14px_30px_-8px_rgba(103,14,247,0.55)]"
                }`}
              >
                <AlertTriangle className="h-8 w-8" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Connected Timeline + Elevated White Break-Point Cards */}
          <div className="lg:col-span-5">
            <div className="relative pl-12 sm:pl-14">
              {/* Vertical connector line */}
              <div
                aria-hidden="true"
                className={`absolute left-[19px] sm:left-[23px] top-6 bottom-6 w-[1.5px] bg-gradient-to-b ${
                  isGreen
                    ? "from-green-300 via-green-200 to-green-100"
                    : "from-[#C4B5FD] via-[#DDD6FE] to-[#EDE9FE]"
                }`}
              />

              <ol className="space-y-4">
                {problem.situations.map((item, idx) => {
                  const Icon = BREAKPOINT_ICONS[idx % BREAKPOINT_ICONS.length];
                  return (
                    <li key={item.step} className="relative">
                      {/* Circular Icon Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-12 sm:-left-14 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border bg-white shadow-sm ${
                          isGreen
                            ? "border-green-200 text-green-700"
                            : "border-[#DDD6FE] text-[#670EF7]"
                        }`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>

                      {/* White Card */}
                      <div
                        className={`rounded-2xl border border-neutral-200/80 bg-white/95 px-5 py-4 shadow-[0_8px_24px_-14px_rgba(11,18,32,0.12)] transition-colors ${
                          isGreen
                            ? "hover:border-green-600/40"
                            : "hover:border-[#670EF7]/40"
                        }`}
                      >
                        <div
                          className={`text-[11px] font-semibold uppercase tracking-[0.14em] font-poppins ${
                            isGreen ? "text-green-700" : "text-[#670EF7]"
                          }`}
                        >
                          Break point · {item.stage}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B] font-poppins">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
