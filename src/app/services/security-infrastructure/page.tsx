import React from "react";
import { Metadata } from "next";

import {
  securityInfraMetadata,
  securityInfraHeroData,
  securityInfraOverview,
  securityInfraScope,
  securityInfraLayers,
  securityInfraPrinciples,
  securityInfraProcess,
  securityInfraWhyChoose,
  securityInfraPostLaunch,
  securityInfraRelatedServices,
  securityInfraFaqs,
  securityInfraFinalCta,
} from "@/data/service/security-infrastructure";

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
  Cloud,
  Activity,
  Lock,
  HardDriveDownload,
  Shield,
  Wrench,
} from "lucide-react";
import type { TechStackItem } from "@/components/services/common/ServiceFinalCTA";

const securityInfraFinalCtaTools: TechStackItem[] = [
  {
    name: "Managed Cloud Hosting",
    category: "Infrastructure",
    description: "AWS, DigitalOcean, Cloudflare, and Vercel with staging-to-production isolation.",
    icon: <Cloud className="w-5 h-5" />,
  },
  {
    name: "24/7 Uptime Monitoring",
    category: "Observability",
    description: "Continuous endpoint checks, resource alerts, and SSL expiry tracking.",
    icon: <Activity className="w-5 h-5" />,
  },
  {
    name: "OS & Server Hardening",
    category: "System Security",
    description: "SSH key-only auth, host firewalls, least-privilege access, and timely patching.",
    icon: <Lock className="w-5 h-5" />,
  },
  {
    name: "Backups & Recovery",
    category: "Resilience",
    description: "Automated encrypted snapshots with off-site retention and tested restores.",
    icon: <HardDriveDownload className="w-5 h-5" />,
  },
  {
    name: "WAF, SSL & Access Controls",
    category: "Edge Protection",
    description: "Web Application Firewall rules, TLS/SSL lifecycle, and MFA/RBAC policies.",
    icon: <Shield className="w-5 h-5" />,
  },
  {
    name: "Ongoing Maintenance",
    category: "Operations",
    description: "Scheduled runtime upgrades, database tuning, and dependency hygiene.",
    icon: <Wrench className="w-5 h-5" />,
  },
];

export const metadata: Metadata = {
  title: securityInfraMetadata.title,
  description: securityInfraMetadata.description,
  keywords: securityInfraMetadata.keywords,
  alternates: {
    canonical: securityInfraMetadata.canonical,
  },
  openGraph: {
    title: securityInfraMetadata.title,
    description: securityInfraMetadata.description,
    url: securityInfraMetadata.canonical,
  },
};

export default function SecurityInfrastructurePage() {
  return (
    <BookingModalProvider>
      <main className="bg-[#08080C] min-h-screen">
        <Header />

        <ServiceHero
          eyebrow={securityInfraHeroData.eyebrow}
          h1={securityInfraHeroData.h1}
          p1={securityInfraHeroData.p1}
          p2={securityInfraHeroData.p2}
          primaryButtonText={securityInfraHeroData.primaryButtonText}
          primaryButtonHref={securityInfraHeroData.primaryButtonHref}
          secondaryLinkText={securityInfraHeroData.secondaryLinkText}
          secondaryLinkHref={securityInfraHeroData.secondaryLinkHref}
          microcopy={securityInfraHeroData.microcopy}
          trustStrip={securityInfraHeroData.trustStrip}
          visualTagSubtitle="Cloud Operations"
          visualTagTitle="Hosting · Hardening · Monitoring"
          visualBadgeText="24/7 Uptime Care"
          visualImage={heroImg}
        />

        <ClientTrustMarquee />

        <ServiceOverviewSection
          id="overview"
          eyebrow={securityInfraOverview.eyebrow}
          h2={securityInfraOverview.h2}
          intro={securityInfraOverview.intro}
          body={securityInfraOverview.body}
          closingCopy={securityInfraOverview.closingCopy}
          imageSrc={overviewImg}
          imageAlt="Managed cloud hosting and infrastructure security"
          direction="left"
        />

        <ServiceScopeSection
          id="infrastructure-scope"
          eyebrow="WHAT WE MANAGE"
          h2="Managed Cloud Hosting, Hardening, Backups, and Ongoing Maintenance"
          intro="We handle the operational foundation behind your websites, ecommerce stores, and custom web applications—keeping environments patched, monitored, and recoverable."
          cards={securityInfraScope}
          scopeNote="Every engagement starts with an infrastructure audit so we stabilize immediate risks before moving into scheduled maintenance."
        />

        <ServiceRelatedServices
          id="related-services"
          eyebrow="CONNECTED CAPABILITIES"
          h2="Application & Integration Services Supported by Our Infrastructure"
          intro="Strong infrastructure supports every digital system we build—from custom web applications and ERP middleware to high-traffic storefronts."
          cards={securityInfraRelatedServices}
        />

        <AutomationSystemsSection
          id="infrastructure-layers"
          eyebrow="INFRASTRUCTURE LAYERS"
          h2="Defense in Depth Across Edge, Compute, Storage, and Access"
          intro="We structure security and reliability across every layer of your stack—without locking you out of your own cloud accounts."
          cards={securityInfraLayers}
          supportingNote="Your organization retains full ownership of cloud accounts, domains, DNS, and repositories."
        />

        <ServiceContentPanels
          id="principles"
          eyebrow="OPERATIONAL PRINCIPLES"
          h2="Infrastructure Built for Predictability and Clean Recovery"
          intro="Rather than relying on emergency firefighting, we standardize environment isolation, access hygiene, and verified backups."
          panels={securityInfraPrinciples}
          image={dashboardImg}
          imageAlt="Server monitoring, backup schedules, and access control architecture"
          direction="right"
          supportingNote="Engineered for practical resilience: least-privilege access, automated off-site backups, and continuous monitoring."
        />

        <ServiceProcess
          id="infrastructure-process"
          eyebrow="OUR OPERATIONS PROCESS"
          h2="From Initial Infrastructure Audit to Ongoing Patch & Uptime Management"
          intro="We onboard existing or new environments through a structured sequence—auditing gaps, hardening access, verifying backups, and enabling 24/7 monitoring."
          stages={securityInfraProcess.map((stage) => ({
            stageNumber: stage.number,
            title: stage.title,
            description: stage.description,
          }))}
          supportingParagraph="Clear runbooks and scheduled maintenance windows keep production predictable."
        />

        <ServiceWhyChooseUs id="why-bixeltek" data={securityInfraWhyChoose} />

        <ServicePostLaunchSection
          id="post-launch"
          eyebrow={securityInfraPostLaunch.eyebrow}
          h2={securityInfraPostLaunch.h2}
          intro={securityInfraPostLaunch.intro}
          items={securityInfraPostLaunch.points}
          image={postLaunchImg}
          ctaText="Review Your Infrastructure"
          ctaHref="#plan-project"
          browserUrl="ops.bixeltek.com/infrastructure-health"
          statusText="Monitoring Active"
          badgeSubtitle="Continuous Operations"
          badgeTitle="Patching · Backups · Uptime Probes"
        />

        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Common Questions About Security & Infrastructure"
          faqs={securityInfraFaqs}
        />

        <ServiceFinalCTA
          id="plan-project"
          eyebrow={securityInfraFinalCta.eyebrow}
          h2={securityInfraFinalCta.h2}
          intro={securityInfraFinalCta.description}
          sectionSubtitle="Infrastructure & Security Stack"
          tools={securityInfraFinalCtaTools}
        />

        <Footer />
      </main>
    </BookingModalProvider>
  );
}
