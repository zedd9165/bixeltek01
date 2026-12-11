"use client";

import React from "react";
import PillarModalProvider, {
  usePillarModal,
} from "@/components/pillar/PillarModalProvider";
import { Whiteheader } from "@/components/Whiteheader";
import { Footer } from "@/sections/Footer";
import type { CityPageData } from "@/types/cityPage";

import CityHero from "./CityHero";
import CityTrustStrip from "./CityTrustStrip";
import CityProblemSection from "./CityProblemSection";
import CityApproachSection from "./CityApproachSection";
import CityServicesSection from "./CityServicesSection";
import ScrollPinnedServiceShowcase from "./ScrollPinnedServiceShowcase";
import CityIndustriesSection from "./CityIndustriesSection";
import CityProcessSection from "./CityProcessSection";
import CityProofSection from "./CityProofSection";
import CityWhySection from "./CityWhySection";
import CityThinkingSection from "./CityThinkingSection";
import CityLocalSection from "./CityLocalSection";
import CityFaqSection from "./CityFaqSection";
import CityFinalCtaSection from "./CityFinalCtaSection";

interface CityPageTemplateProps {
  data: CityPageData;
  /** Temporary preview routes can disable indexable schema if desired, though BreadcrumbList/FAQPage are harmless */
  includeStructuredData?: boolean;
}

function CityPageInner({
  data,
  includeStructuredData = true,
}: CityPageTemplateProps) {
  const { openContactModal } = usePillarModal();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://bixeltek.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: data.seo.breadcrumbLabel,
        item: data.seo.canonicalUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0D051B] flex flex-col">
      {includeStructuredData && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </>
      )}

      {/* Whiteheader with modal trigger so zero tel: links appear on this page */}
      <Whiteheader onTalkClick={openContactModal} />

      <main className="flex-1 w-full overflow-x-clip">
        <CityHero
          hero={data.hero}
          diagnosticTitle={data.visualProfile?.heroDiagnosticTitle}
          diagnosticSubtitle={data.visualProfile?.heroDiagnosticSubtitle}
          accentTone={data.visualProfile?.accentTone}
        />
        <CityTrustStrip trustStrip={data.trustStrip} />
        <CityProblemSection
          problem={data.problem}
          accentTone={data.visualProfile?.accentTone}
        />
        <CityApproachSection
          approach={data.approach}
          accentTone={data.visualProfile?.accentTone}
        />
        {data.serviceShowcase ? (
          <ScrollPinnedServiceShowcase {...data.serviceShowcase} />
        ) : (
          <CityServicesSection services={data.services} />
        )}
        <CityProcessSection process={data.process} />
        <CityProofSection proof={data.proof} />
        <CityIndustriesSection industries={data.industries} />
        <CityWhySection
          whyBixeltek={data.whyBixeltek}
          accentTone={data.visualProfile?.accentTone}
        />
        <CityThinkingSection thinking={data.thinking} />
        <CityLocalSection localRelevance={data.localRelevance} />
        <CityFaqSection faq={data.faq} />
        <CityFinalCtaSection finalCta={data.finalCta} />
      </main>

      <Footer hidePhoneNumbers />
    </div>
  );
}

export default function CityPageTemplate({
  data,
  includeStructuredData = true,
}: CityPageTemplateProps) {
  return (
    <PillarModalProvider>
      <CityPageInner
        data={data}
        includeStructuredData={includeStructuredData}
      />
    </PillarModalProvider>
  );
}
