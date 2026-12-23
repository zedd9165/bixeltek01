"use client";

import React from "react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
//@ts-ignore
import "@/mobile-app-development/theme.css";
import { MetaAdsCityTemplate } from "@/components/meta-ads-city";
import ClientPartners from "@/country-page/sections/ClientPartners";
import {
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";
import { SiMeta, SiGoogletagmanager, SiShopify } from "react-icons/si";
import { Code2, Workflow, BarChart3 } from "lucide-react";

const hyderabadFinalCtaTools: TechStackItem[] = [
  {
    name: "Meta Ads Manager (Facebook & Instagram)",
    category: "Paid Social Execution",
    description:
      "Structured Facebook and Instagram ad campaigns built for Hyderabad service businesses, dental clinics, and D2C brands.",
    icon: <SiMeta className="w-5 h-5 text-white" />,
  },
  {
    name: "Meta Conversions API (CAPI)",
    category: "Server-Side Attribution",
    description:
      "Direct server-side event tracking scoped to your website, consent rules, and existing integrations.",
    icon: <Code2 className="w-5 h-5 text-white" />,
  },
  {
    name: "Google Tag Manager & Meta Pixel",
    category: "Event Telemetry",
    description:
      "Audited Pixel events for enquiries, booked appointments, and ecommerce purchases without duplicate signals.",
    icon: <SiGoogletagmanager className="w-5 h-5 text-white" />,
  },
  {
    name: "Shopify & WooCommerce Catalogs",
    category: "Ecommerce & D2C",
    description:
      "Product-feed alignment and post-click landing clarity to support unit economics on every Meta Ads sale.",
    icon: <SiShopify className="w-5 h-5 text-white" />,
  },
  {
    name: "CRM & Lead Quality Feedback",
    category: "Sales Alignment",
    description:
      "Connecting instant forms and website enquiries to downstream sales feedback so relevance guides optimization.",
    icon: <Workflow className="w-5 h-5 text-white" />,
  },
  {
    name: "Full-Funnel Performance Reporting",
    category: "Measurement & Review",
    description:
      "Transparent reporting across spend, delivery, conversion signals, and next-step creative or landing-page priorities.",
    icon: <BarChart3 className="w-5 h-5 text-white" />,
  },
];

export interface MetaAdsCityClientPageProps {
  data: MetaAdsCityPageData;
  country?: string;
}

export default function MetaAdsCityClientPage({
  data,
  country,
}: MetaAdsCityClientPageProps) {
  return (
    <MetaAdsCityTemplate
      data={data}
      country={country}
      external={{
        logoStrip: <ClientPartners />,
        related: (
          <ServiceRelatedServices
            eyebrow={data.related.eyebrow}
            h2={data.related.h2}
            intro={data.related.intro}
            cards={data.related.items.map((item) => ({
              title: item.title,
              description: item.description,
              linkText: `Explore ${item.title}`,
              destination: item.href,
            }))}
            gridCols={3}
          />
        ),
        faq: (
          <ServiceFAQ
            eyebrow={data.faq.eyebrow}
            h2={data.faq.h2}
            faqs={data.faq.items}
          />
        ),
        finalCta: (
          <ServiceFinalCTA
            eyebrow={data.finalCta.eyebrow}
            h2={data.finalCta.h2}
            intro={data.finalCta.body}
            supportingCopy={data.finalCta.footerLine}
            sectionSubtitle="Meta Ads & Attribution Stack"
            tools={hyderabadFinalCtaTools}
          />
        ),
      }}
    />
  );
}
