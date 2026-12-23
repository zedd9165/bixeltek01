'use client';
import React from 'react';
import { IndustryPageData } from '@/types/industry';
import { DynamicHero } from './sections/DynamicHero';
import { ValueBento } from './sections/ValueBento';
import { ComparisonSection } from './sections/ComparisonSection';
import { ProcessAccordion } from './sections/ProcessAccordion';
import { MetricStats } from './sections/MetricStats';
import ClientTrustMarquee from '@/components/Home2/ClientLogo';
import { OverviewSection } from './sections/OverviewSection';
import ServiceFAQ from '@/components/services/common/ServiceFAQ';
import ServiceFinalCTA, { TechStackItem } from '@/components/services/common/ServiceFinalCTA';
import { MapPin, ShieldCheck, PhoneCall, Stethoscope, Layers } from 'lucide-react';
import { BookingModalProvider } from '@/components/Common/BookingModalContext';
import ProofPointsBar from '../Home2/ProofPointsBar';

const HEALTHCARE_INDUSTRY_SLUGS = new Set([
  'medical-clinics',
  'physiotherapy-clinics',
  'pharma-healthcare',
  'dental-practices',
]);

const clinicGrowthTools: TechStackItem[] = [
  {
    name: "Local Search & Map Pack",
    category: "High-Intent Discovery",
    description: "Targeted Google Business positioning and localized medical service pages tuned to high-intent patient queries.",
    icon: <MapPin className="w-5 h-5 text-white" />,
  },
  {
    name: "Specialty Service Pages",
    category: "CRO Architecture",
    description: "Dedicated treatment funnels presenting clinical credentials, location details, and frictionless enquiry paths.",
    icon: <Stethoscope className="w-5 h-5 text-white" />,
  },
  {
    name: "Call & Enquiry Attribution",
    category: "Measurement Stack",
    description: "HIPAA-ready call and form tracking connecting marketing investment directly to verified patient consultations.",
    icon: <PhoneCall className="w-5 h-5 text-white" />,
  },
  {
    name: "Protected Patient Routing",
    category: "Privacy & PMS Sync",
    description: "Encrypted enquiry delivery straight to your front-desk reception.",
    icon: <ShieldCheck className="w-5 h-5 text-white" />,
  },
];

const generalGrowthTools: TechStackItem[] = [
  {
    name: "Local Search & Map Pack",
    category: "High-Intent Discovery",
    description: "Targeted Google Business positioning and localized service pages tuned to high-intent buyer queries.",
    icon: <MapPin className="w-5 h-5 text-white" />,
  },
  {
    name: "Dedicated Service Pages",
    category: "CRO Architecture",
    description: "Conversion-focused landing pages presenting credentials, service scope, and frictionless enquiry paths.",
    icon: <Layers className="w-5 h-5 text-white" />,
  },
  {
    name: "Call & Enquiry Attribution",
    category: "Measurement Stack",
    description: "Server-side call and form tracking connecting marketing investment directly to qualified leads and pipeline.",
    icon: <PhoneCall className="w-5 h-5 text-white" />,
  },
  {
    name: "CRM & Lead Routing",
    category: "Pipeline Sync",
    description: "Direct enquiry delivery into your CRM and sales workflow with clean attribution and zero lead leakage.",
    icon: <ShieldCheck className="w-5 h-5 text-white" />,
  },
];

export function IndustryPage({ data }: { data: IndustryPageData }) {
  const isHealthcare = HEALTHCARE_INDUSTRY_SLUGS.has(data.slug);
  const defaultEyebrow = isHealthcare
    ? "FOR YOUR CLINIC"
    : `FOR ${data.industryName.toUpperCase()}`;
  const defaultSectionSubtitle = isHealthcare
    ? "Healthcare Acquisition & Measurement Stack"
    : `${data.industryName} Acquisition & Measurement Stack`;
  const defaultTools = isHealthcare ? clinicGrowthTools : generalGrowthTools;

  return (
    <BookingModalProvider>
      <main className="min-h-screen bg-white dark:bg-slate-950 font-sans antialiased text-slate-900 dark:text-slate-100">
        <DynamicHero data={data.hero} />
        <ClientTrustMarquee />
        {data.overviewData && <OverviewSection data={data.overviewData} />}
        <ValueBento data={data.bentoGrid} />
        <ComparisonSection data={data.comparison} />
        <ProcessAccordion data={data.process} />
        <ProofPointsBar/>
        {data.faqs && (
          <ServiceFAQ
            id="faqs"
            eyebrow={data.faqs.badge || "FREQUENTLY ASKED QUESTIONS"}
            h2={data.faqs.headline || "Frequently Asked Questions"}
            faqs={data.faqs.items}
          />
        )}
        {data.finalCta && (
          <ServiceFinalCTA
            id="lead-form"
            eyebrow={data.finalCta.eyebrow || defaultEyebrow}
            h2={data.finalCta.headline}
            intro={data.finalCta.subheadline}
            sectionSubtitle={data.finalCta.sectionSubtitle || defaultSectionSubtitle}
            tools={data.finalCta.tools && data.finalCta.tools.length > 0 ? data.finalCta.tools : defaultTools}
            supportingCopy={data.finalCta.supportingCopy}
          />
        )}
      </main>
    </BookingModalProvider>
  );
}

export const IndustryV2Page = IndustryPage;
