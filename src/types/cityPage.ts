import type { StaticImageData } from "next/image";

export type CityActionKind = "modal" | "scroll" | "link";

export interface CityCta {
  label: string;
  kind: CityActionKind;
  href?: string;
}

export interface CityClientLogo {
  id: string;
  name: string;
  src: StaticImageData;
  href?: string;
}

export interface CityProblemBreakpoint {
  step: string;
  stage: string;
  description: string;
}

export interface CityApproachPillar {
  id: "build" | "grow" | "automate";
  label: string;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
}

export interface CityProblemFixRow {
  problem: string;
  whatChanges: string;
  capabilities: ("Build" | "Grow" | "Automate")[];
}

export interface CityServiceShowcaseCard {
  id: string;
  title: string;
  description: string;
  image: StaticImageData | string;
  imageAlt: string;
  href: string;
  ctaLabel?: string;
  tag?: string;
  meta?: string;
}

export interface CityServiceShowcase {
  id?: string;
  eyebrow?: string;
  heading: string;
  headingAccent?: string;
  description?: string;
  theme?: "dark" | "light";
  columns?: 2 | 3 | 4;
  pinDurationVh?: number;
  revealMode?: "single" | "pinned-stagger";
  disablePin?: boolean;
  cta?: CityCta;
  cards: CityServiceShowcaseCard[];
}

export interface CityCapabilityItem {
  id: string;
  pillar: "GROW" | "BUILD" | "AUTOMATE";
  name: string;
  problemAddressed: string;
  whenYouNeedIt: string;
  whatWeDo: string;
  whatItShouldImprove: string;
  ctaLabel: string;
  href: string;
}

export interface CityIndustryRow {
  id: string;
  sector: string;
  challenge: string;
  approach: string;
  evidenceLabel: string;
  evidenceHref?: string;
  isCapabilityOnly?: boolean;
}

export interface CityProcessStage {
  number: string;
  title: string;
  whatHappens: string;
  whatToExpect: string;
  image?: StaticImageData | string;
}

export interface CityCaseStudy {
  id: string;
  title: string;
  client: string;
  locationLabel: string;
  isLocalCity?: boolean;
  headlineMetric: string;
  headlineMetricLabel: string;
  secondaryMetrics: { value: string; label: string }[];
  challenge: string;
  whatChanged: string;
  measuredOutcome: string;
  whyItMatters: string;
  ctaLabel: string;
  href: string;
  image?: StaticImageData | string;
  imageAlt: string;
}

export interface CityWhyPoint {
  lead: string;
  body: string;
}

export interface CityInsightItem {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  image: StaticImageData | string;
  imageAlt: string;
}

export interface CityInsightsData {
  eyebrow?: string;
  heading: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: CityInsightItem[];
}

export interface CityFaqItem {
  question: string;
  answer: string;
}

export interface CityPageData {
  slug: {
    country: string;
    city: string;
  };
  countryName: string;
  cityName: string;
  /** Optional layout variation hint for future cities so pages share foundations without looking identical */
  visualProfile?: {
    heroDiagnosticTitle: string;
    heroDiagnosticSubtitle: string;
    accentTone?: "violet" | "indigo" | "green";
  };
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    breadcrumbLabel: string;
    organizationAddress?: {
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  hero: {
    eyebrow: string;
    h1: string;
    supportingStatement: string;
    body: string;
    slides?: {
      eyebrow: string;
      h1: string;
      body: string;
    }[];
    primaryCta: CityCta;
    secondaryCta: CityCta;
    recognitionLines: string[];
    visualAlt: string;
    backgroundImage?: StaticImageData | string;
  };
  trustStrip: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: CityCta;
    googlePartnerUrl: string;
    googlePartnerBadgeAlt: string;
    goodFirmsUrl: string;
    goodFirmsBadgeAlt: string;
    clientLogos: CityClientLogo[];
  };
  problem: {
    eyebrow: string;
    heading: string;
    intro: string;
    listIntro: string;
    situations: CityProblemBreakpoint[];
    consequenceBody: string;
    diagnosticQuestion: string;
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    pillars: CityApproachPillar[];
    matrixHeading: string;
    matrixIntro: string;
    matrixRows: CityProblemFixRow[];
    closingLine: string;
    bridgeLine: string;
  };
  services: {
    anchorId: string;
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    items: CityCapabilityItem[];
    ctaPrompt: string;
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  serviceShowcase?: CityServiceShowcase;
  industries: {
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    rows: CityIndustryRow[];
    contextLine?: string;
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  process: {
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    stages: CityProcessStage[];
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  proof: {
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    caseStudies: CityCaseStudy[];
    pullQuote?: {
      quote: string;
      attribution: string;
    };
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  whyBixeltek: {
    eyebrow: string;
    heading: string;
    supportingStatement: string;
    points: CityWhyPoint[];
    cta: CityCta;
  };
  insights?: CityInsightsData;
  thinking: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    mission?: {
      label: string;
      text: string;
    };
    vision?: {
      label: string;
      text: string;
    };
    image?: StaticImageData | string;
    cta: CityCta;
  };
  localRelevance: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    office?: {
      label: string;
      address: string;
    };
    cta: CityCta;
    bridgeLine: string;
    image?: StaticImageData | string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: CityFaqItem[];
    cta: CityCta;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: CityCta;
  };
}
