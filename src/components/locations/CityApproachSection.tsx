"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

type PillarId = "build" | "grow" | "automate";

interface Pillar {
  id: PillarId;
  label: string;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
}

interface MatrixRow {
  problem: string;
  whatChanges: string;
  capabilities: string[];
}

export interface ApproachData {
  eyebrow: string;
  heading: string;
  supportingStatement: string;
  pillars: Pillar[];
  matrixHeading: string;
  matrixIntro: string;
  matrixRows: MatrixRow[];
  closingLine: string;
  bridgeLine: string;
}

const PILLAR_HIGHLIGHTS: Record<PillarId, string[]> = {
  build: [
    "High-converting websites & landing pages",
    "Shopify, WooCommerce & headless stores",
    "Custom web & mobile applications",
  ],
  grow: [
    "Intent-driven Google & Meta Ads",
    "Technical & local SEO",
    "Conversion tracking & call attribution",
  ],
  automate: [
    "Instant CRM & WhatsApp lead routing",
    "Automated follow-up & reminders",
    "Closed-loop ROI reporting",
  ],
};

export default function CityApproachSection({
  approach,
  accentTone = "violet",
}: {
  approach: ApproachData;
  accentTone?: "violet" | "indigo" | "green";
}) {
  const [activeProblem, setActiveProblem] = useState(0);
  const reduceMotion = useReducedMotion();
  const currentRow = approach.matrixRows[activeProblem] ?? approach.matrixRows[0];
  const isGreen = accentTone === "green";

  return (
    <section className="relative w-full overflow-hidden border-b border-neutral-200 bg-white py-20 text-[#08080C] sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        {/* Centered Header (matching Home2/Solutions.tsx) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-12 max-w-4xl text-center sm:mb-16"
        >
          <span
            className={`mb-3 block font-poppins text-xs font-bold uppercase tracking-[0.2em] ${
              isGreen ? "text-green-700" : "text-[#670EF7]"
            }`}
          >
            {approach.eyebrow}
          </span>
          <h2 className="font-inter text-3xl font-extrabold leading-[1.06] tracking-tight text-[#08080C] sm:text-4xl md:text-5xl">
            {approach.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg">
            {approach.supportingStatement}
          </p>
        </motion.div>

        {/* 3 Signature Bixeltek Cards (BUILD, GROW featured, AUTOMATE) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {approach.pillars.map((pillar, idx) => {
            const isFeatured = pillar.id === "grow";
            const number = String(idx + 1).padStart(2, "0");
            const highlights = PILLAR_HIGHLIGHTS[pillar.id];
            const isMatchedByProblem = currentRow?.capabilities.some(
              (c) => c.toLowerCase() === pillar.id
            );

            return (
              <motion.div
                key={pillar.id}
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition-shadow duration-300 sm:p-9 ${
                  isFeatured
                    ? isGreen
                      ? "border border-green-700 bg-gradient-to-br from-green-600 via-green-700 to-green-950 text-white shadow-[0_20px_50px_rgba(21,128,61,0.25)]"
                      : "border border-[#670EF7] bg-[#670EF7] text-white shadow-[0_20px_50px_rgba(103,14,247,0.22)]"
                    : `border bg-white text-[#08080C] hover:shadow-xl ${
                        isMatchedByProblem
                          ? isGreen
                            ? "border-green-600/45 shadow-sm"
                            : "border-[#670EF7]/45 shadow-sm"
                          : isGreen
                            ? "border-neutral-200 hover:border-green-600/40"
                            : "border-neutral-200 hover:border-[#670EF7]/40"
                      }`
                }`}
              >
                {/* Top */}
                <div>
                  <div
                    className={`mb-7 flex items-center justify-between border-b pb-6 ${
                      isFeatured ? "border-white/15" : "border-neutral-200"
                    }`}
                  >
                    <span
                      className={`rounded-full border px-3 py-1 font-poppins text-[11px] font-bold uppercase tracking-[0.18em] ${
                        isFeatured
                          ? "border-white/20 bg-white/10 text-white"
                          : "border-neutral-200 bg-neutral-50 text-neutral-600"
                      }`}
                    >
                      {pillar.label}
                    </span>

                    <span
                      className={`font-inter text-4xl font-black tracking-tight ${
                        isFeatured ? "text-white/25" : "text-neutral-200"
                      }`}
                    >
                      {number}
                    </span>
                  </div>

                  <h3
                    className={`mb-3 font-inter text-2xl font-extrabold tracking-tight ${
                      isFeatured ? "text-white" : "text-[#08080C]"
                    }`}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    className={`mb-7 font-poppins text-sm leading-relaxed sm:text-base ${
                      isFeatured ? "text-white/85" : "text-neutral-600"
                    }`}
                  >
                    {pillar.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 font-poppins text-xs sm:text-sm ${
                          isFeatured ? "text-white/90" : "text-neutral-700"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-white/20 text-white"
                              : isGreen
                                ? "bg-green-50 text-green-700"
                                : "bg-[#F3EEFF] text-[#670EF7]"
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div
                  className={`mt-8 border-t pt-5 ${
                    isFeatured ? "border-white/15" : "border-neutral-100"
                  }`}
                >
                  <Link
                    href={pillar.href}
                    className={`inline-flex items-center gap-2 font-poppins text-sm font-semibold transition-colors ${
                      isFeatured
                        ? isGreen
                          ? "text-white hover:text-green-200"
                          : "text-white hover:text-violet-200"
                        : isGreen
                          ? "text-green-700 hover:text-[#08080C]"
                          : "text-[#670EF7] hover:text-[#08080C]"
                    }`}
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Bottleneck-to-Fix Bar */}
        {currentRow && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-10 rounded-3xl border border-neutral-200 bg-[#F6F7FA] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-3 border-b border-neutral-200/80 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-inter text-lg font-bold text-[#08080C] sm:text-xl">
                  {approach.matrixHeading}
                </h3>
                <p className="mt-1 font-poppins text-xs text-neutral-500 sm:text-sm">
                  {approach.matrixIntro}
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist">
                {approach.matrixRows.map((row, i) => {
                  const active = activeProblem === i;
                  return (
                    <button
                      key={row.problem}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveProblem(i)}
                      className={`relative rounded-full px-4 py-2 font-poppins text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : isGreen
                            ? "bg-white text-neutral-600 border border-neutral-200 hover:border-green-600/40 hover:text-[#08080C]"
                            : "bg-white text-neutral-600 border border-neutral-200 hover:border-[#670EF7]/40 hover:text-[#08080C]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="approach-problem-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className={`absolute inset-0 rounded-full ${
                            isGreen ? "bg-green-700" : "bg-[#670EF7]"
                          }`}
                        />
                      )}
                      <span className="relative z-10">
                        0{i + 1} · {row.problem.split(" ").slice(0, 3).join(" ")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 min-h-[84px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRow.problem}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="max-w-3xl">
                    <h4 className="font-inter text-base font-bold text-[#08080C] sm:text-lg">
                      {currentRow.problem}
                    </h4>
                    <p className="mt-1.5 font-poppins text-sm leading-relaxed text-neutral-600">
                      {currentRow.whatChanges}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {currentRow.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className={`rounded-full border bg-white px-3.5 py-1 font-poppins text-xs font-semibold ${
                          isGreen
                            ? "border-green-700/25 text-green-700"
                            : "border-[#670EF7]/25 text-[#670EF7]"
                        }`}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
