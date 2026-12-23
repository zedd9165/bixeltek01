"use client";
// CountryClientPage.tsx
// Renders a country page from data. Section order lives in COUNTRY_TEMPLATE so a
// new country can reorder or drop sections without touching components.

import React, { useEffect, useState } from "react";
//@ts-ignore
import "@/mobile-app-development/theme.css"; // shared bx-* brand tokens
import type { CountryPageData } from "./types";
import CountryStyles from "./sections/CountryStyles";
import CountryHero from "./sections/CountryHero";
import SaudiHero from "./sections/SaudiHero";
import SaudiCertification from "./sections/SaudiCertification";
import NowStats from "./sections/NowStats";
import LeakFinder from "./sections/LeakFinder";
import StagePipeline from "./sections/StagePipeline";
import DataLawTrack from "./sections/DataLawTrack";
import AiAnswerTest from "./sections/AiAnswerTest";
import SeasonInsight from "./sections/SeasonInsight";
import BeyondMetros from "./sections/BeyondMetros";
import BuiltForCountry from "./sections/BuiltForCountry";
import PersonaBoard from "./sections/PersonaBoard";
import ProcessTrack from "./sections/ProcessTrack";
import ServicesMarquee from "./sections/ServicesMarquee";
import SaudiInsights from "./sections/SaudiInsights";
import ClientPartners from "./sections/ClientPartners";
import RealProjects from "./sections/RealProjects";
import WhyChooseUs from "./sections/WhyChooseUs";
import AreasWeServe from "./sections/AreasWeServe";
import CountryFinalCTA from "./sections/CountryFinalCTA";
import { ServiceFAQ } from "@/components/services/common";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";

export type CountrySectionKey =
  | "hero" | "certification" | "clients" | "now" | "problems" | "pillars" | "services" | "insights" | "projects" | "local" | "personas"
  | "aiSearch" | "why" | "process" | "cities" | "calendar" | "faq" | "finalCta";

/** Ordered customer journey: Hero -> Stats -> Problems -> Why -> Solutions -> Services -> Projects -> Market fit -> Personas -> AI -> Process -> Clients -> Cities -> Seasonal -> FAQ -> Final CTA. */
export const COUNTRY_TEMPLATE: CountrySectionKey[] = [
  "hero", "now", "problems", "why", "pillars", "services", "projects", "local", "personas",
  "aiSearch", "process", "clients", "cities", "calendar", "faq", "finalCta",
];

/** Saudi Arabia customer journey: Hero -> Certification -> Services -> Clients -> Cities -> Insights -> Industries We Serve -> remaining sections. */
export const SAUDI_TEMPLATE: CountrySectionKey[] = [
  "hero", "certification", "services", "clients", "cities", "insights", "personas",
  "now", "problems", "why", "pillars", "projects", "local", "aiSearch", "process", "calendar", "faq", "finalCta",
];

export default function CountryClientPage({
  data,
  order,
}: {
  data: CountryPageData;
  order?: CountrySectionKey[];
}) {
  const activeOrder = order ?? (data.slug === "saudi-arabia" ? SAUDI_TEMPLATE : COUNTRY_TEMPLATE);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && data.flags.length) {
      console.groupCollapsed(`[country:${data.slug}] ${data.flags.length} items to verify before launch`);
      console.table(data.flags);
      console.groupEnd();
    }
  }, [data]);

  const handleCtaClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (href === "#start" || href === "#cta") {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const accent: "purple" | "green" | "red" | "gold" | "blue" | "cyan" | "orange" =
    data.slug === "saudi-arabia"
      ? "green"
      : data.slug === "canada"
        ? "red"
        : data.slug === "uae"
          ? "gold"
          : data.slug === "usa"
            ? "blue"
            : data.slug === "uk"
              ? "cyan"
              : data.slug === "ireland"
                ? "orange"
                : "purple";

  const render = (key: CountrySectionKey): React.ReactNode => {
    switch (key) {
      case "hero":
        return data.slug === "saudi-arabia" ? (
          <SaudiHero data={data.hero} />
        ) : (
          <CountryHero data={data.hero} breadcrumb={data.seo.breadcrumb} accent={accent} />
        );
      case "certification":
        return data.slug === "saudi-arabia" ? <SaudiCertification /> : null;
      case "clients": return <ClientPartners />;
      case "now": return <NowStats data={data.now} showBadges={data.slug === "india"} />;
      case "problems": return <LeakFinder data={data.problems} />;
      case "pillars": return <StagePipeline data={data.pillars} />;
      case "services": return <ServicesMarquee />;
      case "insights": return data.slug === "saudi-arabia" ? <SaudiInsights /> : null;
      case "projects": return <RealProjects data={data.projects} />;
      case "personas": return <PersonaBoard data={data.personas} />;
      case "aiSearch": return <AiAnswerTest data={data.aiSearch} />;
      case "why": return <WhyChooseUs data={data.whyChooseUs} accent={accent} />;
      case "process": return <ProcessTrack data={data.process} accent={accent} />;
      case "cities": return <AreasWeServe data={data.cities} accent={accent} />;
      case "calendar": return <SeasonInsight data={data.calendar} />;
      case "faq":
        return <ServiceFAQ id="faqs" eyebrow={data.faq.eyebrow ?? ""} h2={data.faq.h2} faqs={data.faq.items.map((f) => ({ question: f.q, answer: f.a }))} />;
      case "finalCta":
        return <CountryFinalCTA data={data.finalCta} onOpenModal={() => setIsModalOpen(true)} />;
      default: return null;
    }
  };

  return (
    <>
      <main onClick={handleCtaClick} className="bx-city-page overflow-x-clip bg-white font-poppins antialiased">
        <CountryStyles />
        {activeOrder.map((key) => (
          <React.Fragment key={key}>{render(key)}</React.Fragment>
        ))}
      </main>
      <GrowthAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eyebrow={`Bixeltek | ${data.country}`}
        title={data.finalCta.h2}
        description={data.finalCta.body}
        submitLabel={data.finalCta.submit || "Send my details"}
        formType={`Country Page Enquiry (${data.country})`}
      />
    </>
  );
}
