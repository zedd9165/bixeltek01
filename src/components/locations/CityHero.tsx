"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Globe,
  Megaphone,
  Search,
  Workflow,
} from "lucide-react";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";
import hyderabadCityBg from "@/assets/Hyderabad.jpg";

interface CityHeroProps {
  hero: CityPageData["hero"];
  diagnosticTitle?: string;
  diagnosticSubtitle?: string;
  accentTone?: "violet" | "indigo" | "green";
}

const ARC_CAPABILITIES = [
  { label: "Google Ads", Icon: Megaphone, tilt: "-rotate-6 translate-y-3" },
  { label: "Web Build", Icon: Globe, tilt: "-rotate-3 translate-y-1" },
  { label: "SEO", Icon: Search, tilt: "rotate-0 translate-y-0" },
  { label: "Automation", Icon: Workflow, tilt: "rotate-3 translate-y-1" },
  { label: "Analytics", Icon: BarChart3, tilt: "rotate-6 translate-y-3" },
];

export default function CityHero({
  hero,
  accentTone = "violet",
}: CityHeroProps) {
  const reduce = useReducedMotion();

  const anim = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  // Split exact H1 cleanly into white lead + #3B82F6 blue accent without altering a single character
  const splitPhrase = "Standing Between Your Business";
  const exactIdx = hero.h1.indexOf(splitPhrase);
  let h1Lead = hero.h1;
  let h1Accent = "";

  if (exactIdx > 0) {
    h1Lead = hero.h1.slice(0, exactIdx);
    h1Accent = hero.h1.slice(exactIdx);
  } else {
    const words = hero.h1.split(" ");
    if (words.length > 1) {
      const mid = Math.ceil(words.length / 2);
      h1Lead = words.slice(0, mid).join(" ") + " ";
      h1Accent = words.slice(mid).join(" ");
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#08080C] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-white/[0.08]">
      {/* Dynamic City Background Image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={hero.backgroundImage ?? hyderabadCityBg}
          alt={hero.visualAlt || ""}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.55]"
        />
        <div className="absolute inset-0 bg-[#08080C]/40" />
      </div>

      {/* CENTERED HERO STACK */}
      <div className="relative z-10 mx-auto w-full px-6 md:px-12 lg:max-w-6xl text-center">
        <motion.div {...anim(0)} className="flex flex-col items-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-violet-300 font-poppins uppercase">
            {hero.eyebrow}
          </p>
        </motion.div>

        {/* Exact Approved H1 */}
        <motion.h1
          {...anim(0.08)}
          className="mt-4 text-[36px] sm:text-[44px] md:text-[50px] lg:text-[58px] xl:text-[70px] font-extrabold font-inter tracking-[-0.035em] leading-[1.08] text-white"
        >
          <span>{h1Lead}</span>
          {h1Accent && (
            <span
              className={
                accentTone === "green" ? "text-[#22C55E]" : "text-[#3B82F6]"
              }
            >
              {h1Accent}
            </span>
          )}
        </motion.h1>

        {/* Single Concise Main Copy Block */}
        <motion.p
          {...anim(0.16)}
          className="mx-auto mt-5 max-w-3xl text-sm sm:text-base md:text-xl leading-relaxed text-neutral-200 font-poppins"
        >
          {hero.body}
        </motion.p>

        {/* Centered Single Primary CTA */}
        <motion.div
          {...anim(0.24)}
          className="mt-8 flex items-center justify-center"
        >
          <CityActionButton cta={hero.primaryCta} variant="primary-dark" />
        </motion.div>

        {/* Curved Capability Icon Arc */}
        <motion.div
          {...anim(0.32)}
          className="mt-12 pb-4 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
        >
          {ARC_CAPABILITIES.map(({ label, Icon, tilt }) => (
            <div
              key={label}
              className={`flex flex-col items-center justify-center h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-2xl border border-white/15 bg-[#11121A]/90 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${tilt}`}
            >
              <Icon className="h-5 w-5 text-[#9E6BFF]" />
              <span className="mt-1 text-[10px] font-semibold text-white font-poppins">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
