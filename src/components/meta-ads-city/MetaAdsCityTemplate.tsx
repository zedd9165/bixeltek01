"use client";

import React, { useEffect, useState } from "react";
import type {
  ExternalSection,
  MetaAdsCityPageData,
  SectionKey,
} from "@/data/meta-ads-city/types";
import { BOOKING_EVENT } from "./booking";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import MetaCityStyles from "./MetaCityStyles";
import MetaCityHero from "./MetaCityHero";
import MetaCityTrust from "./MetaCityTrust";
import MetaCityJourney from "./MetaCityJourney";
import MetaCityScope from "./MetaCityScope";
import MetaCityUseCases from "./MetaCityUseCases";
import MetaCityProcess from "./MetaCityProcess";
import MetaCityMeasurement from "./MetaCityMeasurement";
import MetaCityWhy from "./MetaCityWhy";
import MetaCityTestimonials from "./MetaCityTestimonials";

const EXTERNAL: ExternalSection[] = ["logoStrip", "related", "faq", "finalCta"];

export interface MetaAdsCityTemplateProps {
  data: MetaAdsCityPageData;
  country?: string;
  /**
   * Your existing sections from /services/meta-ads, keyed by slot name.
   * Each is rendered where `layout` places it. Header/footer stay in your layout.
   */
  external?: Partial<Record<ExternalSection, React.ReactNode>>;
}

const COUNTRY_ACCENT: Record<string, "blue" | "sa-green" | "ca-red"> = {
  "saudi-arabia": "sa-green",
  canada: "ca-red",
};

export default function MetaAdsCityTemplate({ data, country, external = {} }: MetaAdsCityTemplateProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const accent = (country && COUNTRY_ACCENT[country.toLowerCase()]) || "blue";

  useEffect(() => {
    const handleOpen = () => setIsBookingOpen(true);
    window.addEventListener(BOOKING_EVENT, handleOpen);
    return () => window.removeEventListener(BOOKING_EVENT, handleOpen);
  }, []);

  const render = (key: SectionKey, variant?: string) => {
    switch (key) {
      case "hero":
        return <MetaCityHero data={data.hero} />;
      case "trust":
        return <MetaCityTrust data={data.trust} />;
      case "journey":
        return <MetaCityJourney data={data.journey} />;
      case "scope":
        return <MetaCityScope data={data.scope} variant={variant} />;
      case "useCases":
        return <MetaCityUseCases data={data.useCases} accent={accent} />;
      case "process":
        return <MetaCityProcess data={data.process} variant={variant} />;
      case "measurement":
        return <MetaCityMeasurement data={data.measurement} accent={accent} />;
      case "why":
        return <MetaCityWhy data={data.why} accent={accent} />;
      case "testimonials":
        return <MetaCityTestimonials data={data.testimonials} />;
      default:
        break;
    }

    if (EXTERNAL.includes(key as ExternalSection)) {
      const node = external[key as ExternalSection];
      if (node) return node;
    }
    return null;
  };

  return (
    <>
      <MetaCityStyles />
      <main className="bg-white">
        {data.layout.map((entry, i) => (
          <React.Fragment key={`${entry.section}-${i}`}>{render(entry.section, entry.variant)}</React.Fragment>
        ))}
      </main>
      <GrowthAuditModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
