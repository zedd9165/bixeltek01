"use client";

import React from "react";
import ServiceIndustryCarousel, {
  type IndustryCarouselCard,
} from "@/components/services/common/ServiceIndustryCarousel";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";

interface CityProofSectionProps {
  proof: CityPageData["proof"];
}

export default function CityProofSection({ proof }: CityProofSectionProps) {
  const cards: IndustryCarouselCard[] = proof.caseStudies.map((study) => ({
    title: study.title,
    description: `${study.challenge} ${study.whatChanged}`,
    visitorQuestion: `${study.locationLabel} · ${study.client}`,
    focus: [
      `${study.headlineMetric} — ${study.headlineMetricLabel}`,
      ...study.secondaryMetrics.map((m) => `${m.value} — ${m.label}`),
      study.measuredOutcome,
    ],
    image: study.image,
    imageAlt: study.imageAlt,
    badge: study.locationLabel,
    link: study.href,
    linkText: `${study.ctaLabel} →`,
  }));

  return (
    <div className="bg-white text-[#08080C]">
      <ServiceIndustryCarousel
        id="case-studies"
        eyebrow={proof.eyebrow}
        h2={proof.heading}
        intro={proof.supportingStatement}
        cards={cards}
        cardColors={["#670EF7", "#0A0A10", "#4C1D95", "#1F2BD9"]}
        className="!border-b-0 !pb-12"
      />

      {/* Pull Quote + Footer CTA */}
      <div className="mx-auto w-full px-6 pb-20 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="flex flex-col gap-6 rounded-2xl border border-neutral-200 bg-[#F6F7FA] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          {proof.pullQuote && (
            <blockquote className="max-w-2xl">
              <p className="font-inter text-lg font-semibold leading-snug text-[#08080C] sm:text-xl">
                &ldquo;{proof.pullQuote.quote}&rdquo;
              </p>
              <footer className="mt-2 font-poppins text-xs text-neutral-600 sm:text-sm">
                — {proof.pullQuote.attribution}
              </footer>
            </blockquote>
          )}
          <div className="shrink-0">
            <CityActionButton cta={proof.cta} variant="primary-light" />
          </div>
        </div>

        <p className="mt-6 font-poppins text-sm text-neutral-600">
          {proof.bridgeLine}
        </p>
      </div>
    </div>
  );
}
