export type ClusterStage = "Build" | "Advertise" | "Convert" | "Capture";

export interface ClusterHubServiceCard {
  stage: ClusterStage;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

export interface ClusterHubIndustryItem {
  industry: string;
  problem: string;
  solution: string;
  evidence: string;
  href?: string;
}

export interface ClusterHubAreaCluster {
  cluster: string;
  localities: string;
  businessTypes: string;
}

export interface ClusterHubProofItem {
  client: string;
  breakingPoint: string;
  whatWeDid: string;
  result: string;
  stages: ClusterStage[];
  isPlaceholder?: boolean;
}

export interface ClusterHubWorkStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ClusterHubPricingRow {
  model: string;
  range: string;
}

export interface ClusterHubEngagementModel {
  title: string;
  description: string;
}

export interface ClusterHubFaqItem {
  question: string;
  answer: string;
}

export interface ClusterHubData {
  slug: string;
  city: string;
  country: string;
  accentTone: "violet" | "green";
  seo: {
    title: string;
    description: string;
    ogTitle: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    tagline: string;
    supportingLine: string;
    primaryCtaLabel: string;
    trustItems: string[];
  };
  intro: {
    heading: string;
    lead: string;
    stages: {
      stage: ClusterStage;
      description: string;
    }[];
    localPressure: string;
    closingNote: string;
  };
  services: {
    heading: string;
    cards: ClusterHubServiceCard[];
    closingLine: string;
  };
  industries: {
    heading: string;
    rows: ClusterHubIndustryItem[];
    closingLine: string;
  };
  areas: {
    heading: string;
    intro: string;
    clusters: ClusterHubAreaCluster[];
    otherCitiesLabel: string;
    otherCities: { name: string; href: string }[];
  };
  proof: {
    heading: string;
    items: ClusterHubProofItem[];
    disclaimer: string;
    testimonialQuote: string;
    testimonialAuthor: string;
  };
  howWeWork: {
    heading: string;
    intro: string;
    stages: ClusterHubWorkStage[];
    closingLine: string;
  };
  pricing: {
    heading: string;
    costLinesIntro: string;
    costLines: { label: string; description: string }[];
    marketRangeHeading: string;
    marketRanges: ClusterHubPricingRow[];
    marketSourceNote: string;
    engagementHeading: string;
    engagements: ClusterHubEngagementModel[];
    closingLine: string;
  };
  faq: {
    heading: string;
    items: ClusterHubFaqItem[];
  };
  contact: {
    heading: string;
    body: string;
    primaryCtaLabel: string;
    includePreferredLanguage?: boolean;
    stuckOptions: string[];
    consentText: string;
    addressLines: string[];
    email: string;
    hoursNote: string;
    replyNote: string;
  };
}

