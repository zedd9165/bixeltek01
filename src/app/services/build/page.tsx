import React from "react";
import type { Metadata } from "next";

import {
  buildMetadata,
  buildJumpLinks,
  buildHero,
  buildOverview,
  buildCapabilities,
  buildIntegrationSection,
  buildDeliveryData,
  buildStartingPoints,
  buildProcess,
  buildWhyChoose,
  buildRelatedServices,
  buildFAQs,
  buildFinalCTA,
  // from data-additions.ts
  buildImages,
  buildCapabilityBestFor,
  buildStartingPointSteps,
  buildStats,
  buildEngagement,
  buildPlatformComparison,
} from "@/data/service/pillars/build";

import {
  PillarHero,
  PillarJumpNav,
  PillarOverview,
  PillarStats,
  PillarCapabilities,
  PillarConnected,
  BuildDeliveryAndInclusions,
  PillarStartingPoints,
  PillarProcess,
  PillarPlatformComparison,
  PillarEngagement,
  PillarWhy,
  PillarRelated,
  PillarFinalCTA,
  PillarModalProvider,
} from "@/components/pillar";

// Your existing components
import { ServiceFAQ, ServiceSelectedWork } from "@/components/services/common";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";
import { Header } from "@/components/navbar/Header";
import ProofPointsBar from "@/components/Home2/ProofPointsBar";

export const metadata: Metadata = {
  title: buildMetadata.title,
  description: buildMetadata.description,
  keywords: buildMetadata.keywords,
  alternates: { canonical: buildMetadata.canonical },
  openGraph: {
    title: buildMetadata.title,
    description: buildMetadata.description,
    url: buildMetadata.canonical,
    images: [
      {
        url: "https://bixeltek.com/BIXELTEKLOGO.png",
        width: 1200,
        height: 630,
        alt: "Bixeltek - Build Systems & Digital Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: buildMetadata.title,
    description: buildMetadata.description,
    images: ["https://bixeltek.com/BIXELTEKLOGO.png"],
  },
};

export default function BuildPillarPage() {
  const capabilities = buildCapabilities.map((c, i) => ({
    ...c,
    bestFor: buildCapabilityBestFor[i] ?? "",
  }));

  return (
    <PillarModalProvider>
      <main className="min-h-screen bg-white">
        <Header />

        {/* dark image hero, centered */}
        <PillarHero
          {...buildHero}
          backgroundImage={buildImages.heroBackground}
          layers={buildCapabilities.map((c) => ({ label: c.label, title: c.title }))}
        />
        <ClientTrustMarquee />

        {/* gray, image on the left */}
        <PillarOverview
          {...buildOverview}
          image={buildImages.overviewImage}
          imageAlt={buildImages.overviewAlt}
          imageBadge={buildImages.overviewBadge}
        />

        {/* Build-specific proof (same visual structure as ProofPointsBar) */}
        <ProofPointsBar
          eyebrow="BUILD TRACK RECORD"
          heading={
            <>
              Build-specific <br /> proof since 2021
            </>
          }
          description="230+ websites and online stores engineered with clear milestone delivery times and full asset ownership."
          items={[
            {
              iconName: "layers",
              num: "b1",
              value: "230+",
              label: "Websites Built",
              badgeText: "ESTABLISHED • SINCE 2021 • ",
              detail: "Websites, stores, and custom portals built since 2021.",
              phase: "SINCE 2021",
              accent: false,
            },
            {
              iconName: "target",
              num: "b2",
              value: "14d",
              label: "Custom-Coded",
              badgeText: "FIVE-PAGE • NEXT.JS BUILD • ",
              detail: "14 days for a five-page custom-coded website.",
              phase: "DELIVERY",
              accent: true,
            },
            {
              iconName: "award",
              num: "b3",
              value: "21+d",
              label: "WordPress Sites",
              badgeText: "EDITORIAL • CMS DELIVERY • ",
              detail: "21+ days for a custom WordPress business website.",
              phase: "DELIVERY",
              accent: false,
            },
            {
              iconName: "trending",
              num: "b4",
              value: "45d",
              label: "Ecommerce Stores",
              badgeText: "SHOPIFY • WOOCOMMERCE • ",
              detail: "45 days for a full ecommerce store launch.",
              phase: "DELIVERY",
              accent: false,
            },
          ]}
        />

        {/* white, expanding colour panels (all text/links present in DOM on load) */}
        <PillarCapabilities
          eyebrow="WHAT WE BUILD"
          h2="Our Build Services"
          capabilities={capabilities}
          intro="Open an area to see what is included, typical timelines, and when it is the right choice."
        />

        {/* black, hub diagram (focused on ERP, CRM, payment & API integrations) */}
        <PillarConnected {...buildIntegrationSection} />

        {/* Which Platform Fits Your Project comparison (with linked rows) */}
        <PillarPlatformComparison {...buildPlatformComparison} />

        {/* Delivery timelines & what every build includes */}
        <BuildDeliveryAndInclusions {...buildDeliveryData} />

        {/* gray + black answer panel */}
        {/* <PillarStartingPoints points={startingPoints} /> */}

        {/* white */}
        <PillarProcess
          h2="How a Build Project Works"
          stages={buildProcess}
          footerNote="What we need from you: your goals, brand assets, content (or we can help write it), access to existing tools and your domain, and one person who can approve each stage."
        />

        {/* gray */}
        <PillarEngagement {...buildEngagement} h2="Ways to Work With Us" />

        {/* black, colourful bento */}
        <PillarWhy points={buildWhyChoose} />

        {/* white: your existing work section (hero links to #selected-work) */}
        {/* <ServiceSelectedWork id="selected-work" ... /> */}

        <PillarRelated items={buildRelatedServices} />

        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Questions About Building With Bixeltek"
          faqs={buildFAQs}
        />

        <PillarFinalCTA id="build-project" {...buildFinalCTA} />

        <Footer />
      </main>
    </PillarModalProvider>
  );
}