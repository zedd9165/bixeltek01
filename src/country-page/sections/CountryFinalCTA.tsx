"use client";
// sections/CountryFinalCTA.tsx
// Modeled after innovwayz FinalCTA: #0093fe background with concentric white radial
// circles on the right, country finalCta copy, and a CTA button that opens the
// contact form modal instead of rendering an inline form.

import { ArrowRight } from "lucide-react";
import type { FinalCtaData } from "../types";

export default function CountryFinalCTA({
  data,
  onOpenModal,
}: {
  data: FinalCtaData;
  onOpenModal: () => void;
}) {
  return (
    <section
      id="start"
      className="relative scroll-mt-24 overflow-hidden bg-[#0093fe] px-6 py-20 font-poppins lg:px-16 lg:py-32"
    >
      {/* Radial circles */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-140%] top-1/2 h-[800px] w-[800px] -translate-y-1/2 sm:right-[-50%] lg:right-[-20%] 2xl:h-[1000px] 2xl:w-[1000px]"
      >
        <div className="absolute inset-0 rounded-full bg-white/10" />
        <div className="absolute inset-12 rounded-full bg-white/15" />
        <div className="absolute inset-28 rounded-full bg-white/20" />
        <div className="absolute inset-44 rounded-full bg-white/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto md:max-w-[90%]">
        <h2 className="mb-6 max-w-4xl font-inter text-3xl font-bold leading-tight text-white md:text-5xl md:leading-[1.15] lg:text-6xl">
          {data.h2}
        </h2>

        <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
          {data.body}
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={onOpenModal}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-medium text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg md:mt-4"
          >
            <span>{data.submit || "Get In Touch"}</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
