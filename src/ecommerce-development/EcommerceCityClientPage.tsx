"use client";

import React, { useEffect, useState } from "react";
import { SiShopify, SiWoo, SiMedusa, SiRazorpay, SiWhatsapp, SiGoogleanalytics } from "react-icons/si";
//@ts-ignore
import "@/mobile-app-development/theme.css";
import type { EcommerceCityPage } from "./types";
import HeroStoreGlow from "./sections/HeroStoreGlow";
import AbandonmentStat from "./sections/AbandonmentStat";
import ScopeBlueprint from "./sections/ScopeBlueprint";
import IndiaCheckoutSim from "./sections/IndiaCheckoutSim";
import LocalCollections from "./sections/LocalCollections";
import PersonaBoard from "@/country-page/sections/PersonaBoard";
import ProcessPath from "./sections/ProcessPath";
import MeasureDashboard from "./sections/MeasureDashboard";
import WhyRoof from "./sections/WhyRoof";
import ProofCaseStudy from "./sections/ProofCaseStudy";
import GrowthAuditModal from "@/components/Home2/GrowthAuditModal";
import { ServiceFAQ, ServiceFinalCTA, ServiceWhyChooseUs } from "@/components/services/common";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import ClientPartners from "@/country-page/sections/ClientPartners";
import whyEcomImg from "@/assets/bixeltek-team.jpeg";

const ecommerceStack: TechStackItem[] = [
  { name: "Shopify", category: "Managed commerce", description: "Fast-to-launch stores on a managed platform, with themes and apps chosen for your catalogue.", icon: <SiShopify className="h-5 w-5 text-white" /> },
  { name: "WooCommerce", category: "WordPress commerce", description: "Content-led stores you fully own, kept fast by disciplined hosting and plugin choices.", icon: <SiWoo className="h-5 w-5 text-white" /> },
  { name: "Custom & headless", category: "Medusa and APIs", description: "One commerce backend serving web, app and admin when the rules outgrow a theme.", icon: <SiMedusa className="h-5 w-5 text-white" /> },
  { name: "Payments", category: "UPI, cards, COD", description: "Gateways such as Razorpay with retry paths and COD controls built into checkout.", icon: <SiRazorpay className="h-5 w-5 text-white" /> },
  { name: "Order updates", category: "Email, SMS, WhatsApp", description: "Confirmation and tracking messages on the channels your buyers already use.", icon: <SiWhatsapp className="h-5 w-5 text-white" /> },
  { name: "Analytics & feeds", category: "Measurement", description: "Funnel tracking, Search Console and product feeds set up and tested before launch.", icon: <SiGoogleanalytics className="h-5 w-5 text-white" /> },
];

interface EcommerceCityClientPageProps {
  data: EcommerceCityPage;
}

export default function EcommerceCityClientPage({ data }: EcommerceCityClientPageProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const handleBook = (_source: string) => setIsBookingOpen(true);

  // Everything a human must verify before publishing (see data `flags`).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" && data.flags.length) {
      console.groupCollapsed(`[ecommerce:${data.city}] ${data.flags.length} content flags`);
      console.table(data.flags);
      console.groupEnd();
    }
  }, [data]);

  return (
    <>
      <main className="bg-white font-poppins antialiased">
        <HeroStoreGlow data={data.hero} breadcrumb={data.seo.breadcrumb} onBook={handleBook} />
        {data.why && !("trustStats" in data.why) && data.why.pillars.length > 0 && (
          <ServiceWhyChooseUs
            id="why-us"
            direction="left"
            defaultImage={whyEcomImg}
            data={{
              eyebrow: data.why.eyebrow,
              h2: data.why.h2,
              intro: data.why.intro,
              points: data.why.pillars.map((p) => ({
                title: p.title,
                description: p.text,
              })),
              closingCopy: data.why.closingNote,
            }}
          />
        )}
        <AbandonmentStat data={data.underperform} onBook={handleBook} />
        {data.local && <LocalCollections data={data.local} />}
        {data.personas && data.personas.items.length > 0 && (
          <PersonaBoard data={data.personas} ctaHref="#plan-store" />
        )}
        <IndiaCheckoutSim data={data.india} />
        <ScopeBlueprint data={data.scope} onBook={handleBook} />
        <ProcessPath data={data.process} onBook={handleBook} />
        {data.measure && <MeasureDashboard data={data.measure} />}
        {data.why && "trustStats" in data.why && <WhyRoof data={data.why} />}
        <ClientPartners/>
        <ProofCaseStudy data={data.proof} />
        <ServiceFAQ
          id="faqs"
          eyebrow={data.faq.eyebrow}
          h2={data.faq.h2}
          faqs={data.faq.items.map((f) => ({ question: f.q, answer: f.a }))}
        />
        <ServiceFinalCTA
          id="plan-store"
          eyebrow={data.finalCta.eyebrow}
          h2={data.finalCta.h2}
          intro={data.finalCta.body}
          supportingCopy={data.finalCta.footerLine}
          sectionSubtitle="Commerce & Growth Stack"
          tools={ecommerceStack}
        />
      </main>
      <GrowthAuditModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
