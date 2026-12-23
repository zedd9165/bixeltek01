import React from "react";
import { Metadata } from "next";

import {
  erpCrmMetadata,
  erpCrmHeroData,
  erpCrmOverview,
  erpCrmScope,
  erpCrmSystems,
  erpCrmDataFlowPanels,
  erpCrmProcess,
  erpCrmWhyChoose,
  erpCrmPostLaunch,
  erpCrmRelatedServices,
  erpCrmFaqs,
  erpCrmFinalCta,
} from "@/data/service/erp-crm-integrations";

import {
  ServiceHero,
  ServiceOverviewSection,
  ServiceScopeSection,
  ServiceContentPanels,
  ServiceProcess,
  ServiceWhyChooseUs,
  ServicePostLaunchSection,
  ServiceRelatedServices,
  ServiceFAQ,
  ServiceFinalCTA,
} from "@/components/services/common";
import AutomationSystemsSection from "@/components/services/automation/AutomationSystemsSection";

import { BookingModalProvider } from "@/components/Common/BookingModalContext";
import { Header } from "@/components/navbar/Header";
import ClientTrustMarquee from "@/components/Home2/ClientLogo";
import { Footer } from "@/sections/Footer";

import heroImg from "@/assets/automation-hero.jpg";
import overviewImg from "@/assets/automation-overview.jpg";
import dashboardImg from "@/assets/dashboard-image.png";
import postLaunchImg from "@/assets/post-launch-automation.jpg";

import {
  Database,
  Layers,
  RefreshCw,
  ShieldCheck,
  Code2,
  Workflow,
} from "lucide-react";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

const erpCrmFinalCtaTools: TechStackItem[] = [
  {
    name: "SAP Business One & S/4HANA",
    category: "Enterprise ERP",
    description: "Service Layer and OData/REST integrations for orders, inventory, and master data.",
    icon: <Database className="w-5 h-5" />,
  },
  {
    name: "Oracle NetSuite",
    category: "Cloud ERP",
    description: "SuiteTalk REST/SOAP and custom RESTlets for order-to-cash synchronization.",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: "ERPNext (Frappe)",
    category: "Modular ERP",
    description: "Frappe REST APIs and webhooks linking sales, stock, and accounting ledgers.",
    icon: <Workflow className="w-5 h-5" />,
  },
  {
    name: "CRM & Ecommerce Sync",
    category: "Front-Office",
    description: "HubSpot, Salesforce, Zoho, Shopify, and WooCommerce connected cleanly.",
    icon: <RefreshCw className="w-5 h-5" />,
  },
  {
    name: "Custom API Middleware",
    category: "Orchestration",
    description: "Schema validation, rate-limit handling, and token management in one layer.",
    icon: <Code2 className="w-5 h-5" />,
  },
  {
    name: "Monitoring & Retries",
    category: "Reliability",
    description: "Idempotency keys, dead-letter queues, and structured audit logs.",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
];

export const metadata: Metadata = {
  title: erpCrmMetadata.title,
  description: erpCrmMetadata.description,
  keywords: erpCrmMetadata.keywords,
  alternates: {
    canonical: erpCrmMetadata.canonical,
  },
  openGraph: {
    title: erpCrmMetadata.title,
    description: erpCrmMetadata.description,
    url: erpCrmMetadata.canonical,
  },
};

export default function ErpCrmIntegrationsPage() {
  return (
    <BookingModalProvider>
      <main className="bg-[#08080C] min-h-screen">
        <Header />

        <ServiceHero
          eyebrow={erpCrmHeroData.eyebrow}
          h1={erpCrmHeroData.h1}
          p1={erpCrmHeroData.p1}
          p2={erpCrmHeroData.p2}
          primaryButtonText={erpCrmHeroData.primaryButtonText}
          primaryButtonHref={erpCrmHeroData.primaryButtonHref}
          secondaryLinkText={erpCrmHeroData.secondaryLinkText}
          secondaryLinkHref={erpCrmHeroData.secondaryLinkHref}
          microcopy={erpCrmHeroData.microcopy}
          trustStrip={erpCrmHeroData.trustStrip}
          visualTagSubtitle="Enterprise Systems"
          visualTagTitle="SAP · NetSuite · ERPNext"
          visualBadgeText="API Middleware"
          visualImage={heroImg}
        />

        <ClientTrustMarquee />

        <ServiceOverviewSection
          id="overview"
          eyebrow={erpCrmOverview.eyebrow}
          h2={erpCrmOverview.h2}
          intro={erpCrmOverview.intro}
          body={erpCrmOverview.body}
          closingCopy={erpCrmOverview.closingCopy}
          imageSrc={overviewImg}
          imageAlt="ERP and CRM integration architecture"
          direction="left"
        />

        <ServiceScopeSection
          id="integration-scope"
          eyebrow="INTEGRATION CAPABILITIES"
          h2="End-to-End ERP, CRM, Ecommerce, and Finance Synchronization"
          intro="We engineer integrations around your exact data ownership rules—connecting front-office customer touchpoints with back-office inventory, fulfillment, and accounting."
          cards={erpCrmScope}
          scopeNote="Every integration starts with schema mapping and source-of-truth rules before a single connector is written."
        />

        <ServiceRelatedServices
          id="related-services"
          eyebrow="CONNECTED CAPABILITIES"
          h2="Services That Complement Your ERP & CRM Stack"
          intro="Your ERP integrations work alongside your web applications, storefronts, automation workflows, and cloud infrastructure."
          cards={erpCrmRelatedServices}
        />

        <AutomationSystemsSection
          id="supported-platforms"
          eyebrow="PLATFORMS & MIDDLEWARE"
          h2="Systems We Connect Into a Single Coordinated Architecture"
          intro="Whether you run SAP, Oracle NetSuite, or ERPNext, we bridge your ERP with CRM pipelines, ecommerce storefronts, payment gateways, and internal tools."
          cards={erpCrmSystems}
          supportingNote="Clean boundaries between platforms prevent brittle point-to-point dependencies and simplify future upgrades."
        />

        <ServiceContentPanels
          id="data-flow"
          eyebrow="DATA-FLOW ARCHITECTURE"
          h2="How Every Record Moves: Extract, Validate, Sync, and Monitor"
          intro="Reliable integrations treat every sync event as an auditable transaction—from initial trigger through transformation, ERP commit, and retry handling."
          panels={erpCrmDataFlowPanels}
          image={dashboardImg}
          imageAlt="ERP and CRM data flow pipeline and monitoring"
          direction="right"
          supportingNote="Trigger / Extract -> Transform / Validate -> ERP / CRM Sync -> Monitoring / Retries."
        />

        <ServiceProcess
          id="integration-process"
          eyebrow="OUR INTEGRATION PROCESS"
          h2="A Methodical Lifecycle from Schema Discovery to Live Reconciliation"
          intro="We validate every mapping in sandbox environments before production cutover, protecting your live financial and customer records."
          stages={erpCrmProcess.map((stage) => ({
            stageNumber: stage.number,
            title: stage.title,
            description: stage.description,
          }))}
          supportingParagraph="Clear documentation, sandbox validation, and structured logging ensure your operations team stays in control."
        />

        <ServiceWhyChooseUs id="why-bixeltek" data={erpCrmWhyChoose} />

        <ServicePostLaunchSection
          id="post-launch"
          eyebrow={erpCrmPostLaunch.eyebrow}
          h2={erpCrmPostLaunch.h2}
          intro={erpCrmPostLaunch.intro}
          items={erpCrmPostLaunch.points}
          image={postLaunchImg}
          ctaText="Plan Your Integration"
          ctaHref="#plan-project"
          browserUrl="ops.bixeltek.com/erp-sync-telemetry"
          statusText="Sync Health Active"
          badgeSubtitle="Observability & Retries"
          badgeTitle="Idempotent Payloads · Audit Logs"
        />

        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Common Questions About ERP & CRM Integrations"
          faqs={erpCrmFaqs}
        />

        <ServiceFinalCTA
          id="plan-project"
          eyebrow={erpCrmFinalCta.eyebrow}
          h2={erpCrmFinalCta.h2}
          intro={erpCrmFinalCta.description}
          sectionSubtitle="ERP & Middleware Stack"
          tools={erpCrmFinalCtaTools}
        />

        <Footer />
      </main>
    </BookingModalProvider>
  );
}
