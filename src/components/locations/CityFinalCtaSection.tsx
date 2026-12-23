import React from "react";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";
import PurpleRadianceBackdrop from "./PurpleRadianceBackdrop";

interface CityFinalCtaSectionProps {
  finalCta: CityPageData["finalCta"];
}

export default function CityFinalCtaSection({
  finalCta,
}: CityFinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#0D051B] text-white py-24 sm:py-28 lg:py-32 border-t border-white/[0.08]">
      <PurpleRadianceBackdrop />
      {/* Echo hero coordinate grid & top violet radiance */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(103,14,247,0.35) 0%, rgba(103,14,247,0.08) 42%, transparent 72%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B45FF] to-transparent" />

      <div className="relative z-10 mx-auto w-full px-6 md:px-12 lg:max-w-4xl lg:px-16 text-center">
        <Eyebrow dark>{finalCta.eyebrow}</Eyebrow>
        <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.09] font-inter text-white">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-300 font-poppins">
          {finalCta.body}
        </p>

        <div className="mt-9 flex justify-center">
          <CityActionButton cta={finalCta.primaryCta} variant="primary-dark" />
        </div>
      </div>
    </section>
  );
}
