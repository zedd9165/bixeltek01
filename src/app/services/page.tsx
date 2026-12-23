import React from 'react';
import type { Metadata } from 'next';
//@ts-ignore
import '@/mobile-app-development/theme.css';
import { Header } from '@/components/navbar/Header';
import { Footer } from '@/sections/Footer';
import { BookingModalProvider } from '@/components/Common/BookingModalContext';
import { ServicesPillarHero } from '@/components/services/pillar/ServicesPillarHero';
import { ServicesPillarDirectory } from '@/components/services/pillar/ServicesPillarDirectory';
import { ServicesPillarProcess } from '@/components/services/pillar/ServicesPillarProcess';
import ClientPartners from '@/country-page/sections/ClientPartners';
import ProofPointsBar from '@/components/Home2/ProofPointsBar';
import ServiceFAQ from '@/components/services/common/ServiceFAQ';
import ServiceFinalCTA, { TechStackItem } from '@/components/services/common/ServiceFinalCTA';
import { Target, Code2, ShoppingBag, LineChart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Web, App, ERP Integrations & Growth Services | Bixeltek',
  description:
    'Full-stack digital transformation services: custom web and app development, SAP/NetSuite/ERPNext integrations, security, Google Ads, and SEO.',
  alternates: {
    canonical: 'https://bixeltek.com/services',
  },
  openGraph: {
    title: 'Web, App, ERP Integrations & Growth Services | Bixeltek',
    description:
      'One team for web development, ecommerce, mobile apps, ERP/CRM integrations, security, Google Ads, Meta Ads, and SEO.',
    url: 'https://bixeltek.com/services',
    siteName: 'Bixeltek',
    type: 'website',
    images: [
      {
        url: 'https://bixeltek.com/BIXELTEKLOGO.png',
        width: 1200,
        height: 630,
        alt: 'Bixeltek Services',
      },
    ],
  },
};

const servicesFaqs = [
  {
    question: 'Do we need to use all of Bixeltek’s services together?',
    answer:
      'No. Many clients start with one priority—such as Google Ads management, SEO, or a website rebuild—and connect additional services later. Because our web, marketing, and automation teams work together, you can expand without switching vendors.',
  },
  {
    question: 'Why combine web development and digital marketing under one team?',
    answer:
      'Most leads are lost in the gap between the ad click, the landing page, and the CRM follow-up. When one team owns the website, the campaigns, and the tracking, every change is tied to enquiry quality rather than hand-offs between separate agencies.',
  },
  {
    question: 'Who owns the website code, ad accounts, analytics, and data?',
    answer:
      'You do. You retain full administrator ownership of your Google Ads, Meta Business Manager, Google Analytics 4, Search Console, domain, hosting, and source code.',
  },
  {
    question: 'How do you scope and price a project?',
    answer:
      'Website, ecommerce, and application builds are scoped and priced by milestone based on written requirements. Ongoing Google Ads, Meta Ads, SEO, and optimization retainers are structured monthly around clear deliverables and reporting.',
  },
  {
    question: 'Which regions do you serve?',
    answer:
      'Bixeltek is based in Hyderabad, India, and works with businesses across India, Saudi Arabia, the UAE, Canada, the USA, the UK, and Ireland.',
  },
];

const serviceStackTools: TechStackItem[] = [
  {
    name: 'Paid Acquisition & Search',
    category: 'Demand Capture',
    description:
      'Google Partner-managed Search, Performance Max, Meta Ads, and technical/local SEO aligned with buyer intent.',
    icon: <Target className="w-5 h-5 text-white" />,
  },
  {
    name: 'Custom Web & App Engineering',
    category: 'Build & UX',
    description:
      'Next.js, React, WordPress, Flutter, and React Native builds engineered for speed, clarity, and conversion.',
    icon: <Code2 className="w-5 h-5 text-white" />,
  },
  {
    name: 'Ecommerce & Payment Systems',
    category: 'Storefronts',
    description:
      'Shopify, WooCommerce, headless Strapi CMS, and regional payment gateway integrations built for checkout conversion.',
    icon: <ShoppingBag className="w-5 h-5 text-white" />,
  },
  {
    name: 'Analytics, CRM & Automation',
    category: 'Capture & Attribution',
    description:
      'GA4, GTM, server-side CAPI, WhatsApp Business API, and CRM lead routing tied to verified pipeline outcomes.',
    icon: <LineChart className="w-5 h-5 text-white" />,
  },
];

export default function ServicesPage() {
  return (
    <BookingModalProvider>
      <Header />
      <main className="bg-white dark:bg-slate-950 font-sans antialiased text-slate-900 dark:text-slate-100">
        <ServicesPillarHero />
        <ServicesPillarDirectory />
        <ServicesPillarProcess />
        <ProofPointsBar />
        <ClientPartners />
        <ServiceFAQ
          id="faqs"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          h2="Common Questions About Our Services"
          faqs={servicesFaqs}
        />
        <ServiceFinalCTA
          id="lead-form"
          eyebrow="READY TO BUILD YOUR GROWTH SYSTEM?"
          h2="Let’s Scope the Right Services for Your Business"
          intro="Schedule a consultation or request an audit of your website, campaigns, and lead capture setup."
          sectionSubtitle="Full-Stack Digital Marketing & Engineering"
          tools={serviceStackTools}
          supportingCopy="No pressure or generic packages. We review where enquiries currently drop off and recommend only what moves the needle."
        />
      </main>
      <Footer />
    </BookingModalProvider>
  );
}
