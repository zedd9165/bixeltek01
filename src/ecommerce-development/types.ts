// types.ts
// Shared schema for every city × ecommerce page. Create a new city by copying
// the data file and changing strings only; sections never need to be touched.

import type { PersonasData } from "@/country-page/types";

export type IconName =
  | "message" | "store" | "gauge" | "layers" | "megaphone"
  | "database" | "smartphone" | "package" | "plug" | "search"
  | "route" | "shield" | "wallet" | "truck" | "receipt" | "bell"
  | "gem" | "shirt" | "utensils" | "boxes" | "rocket"
  | "car" | "cpu" | "factory" | "activity" | "ship" | "refresh-cw"
  | "file-text" | "message-square" | "messages-square" | "users" | "shopping-cart" | "monitor" | "shopping-bag"
  | "image" | "code";

/** Anything flagged placeholder renders normally but is listed in `flags`. */
export interface Flagged { placeholder?: boolean }

export interface Cta { label: string; source: string } // source = analytics tag passed to the booking modal

export interface SeoMeta {
  title: string; description: string; url: string;
  breadcrumb: { label: string; href: string }[];
  parentHref: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  supportingTerms?: string[];
  schema?: { service: boolean; faq: boolean; breadcrumb: boolean; localBusiness: boolean };
}

export interface HeroData {
  eyebrow: string; h1: string; highlight: string; // highlight = word(s) rendered with gradient
  body: string[]; cta: Cta; secondaryCta?: Cta; supportingLine: string[]; trustLine: string;
  floating?: {
    product: { name: string; price: string; tag: string };
    checkout: { title: string; methods: string[]; total: string };
    order: { label: string; status: string };
    stat?: { value: string; label: string };
  } & Flagged;
}

export interface UnderperformData {
  eyebrow: string; h2: string; body: string[]; cta: Cta;
  stat?: { value: number; suffix: string; label: string; source: string; sourceNote: string };
  globalReasons?: string[]; indiaFrictions: { title: string; text: string }[];
  globalNote?: string;
}

export interface SignalItem { icon: IconName; title: string; text: string }
export interface SignalsData { eyebrow: string; h2: string; intro: string; items: SignalItem[]; outro: string; cta?: Cta }

export interface PlatformItem {
  id: string; name: string; bestFor: string; strengths: string; watchOut: string;
  link?: { label: string; href: string; id: string };
}
export interface PlatformData {
  eyebrow: string; h2: string; intro: string; platforms: PlatformItem[];
  guerrNote: string; confirm: string; // confirm = internal flag, never rendered
}

export interface ScopeItem { icon: IconName; title: string; text: string; link?: { label: string; href: string } }
export interface ScopeData { eyebrow: string; h2: string; intro: string; items: ScopeItem[]; note: string; cta: Cta }

export interface IndiaItem { icon: IconName; title: string; text: string }
export interface IndiaData { eyebrow: string; h2: string; intro: string; items: IndiaItem[]; confirm: string }

export interface CategoryItem { icon: IconName; title: string; text: string }
export interface LocalData {
  eyebrow: string; h2: string; intro: string; categories: CategoryItem[];
  areasIntro: string; areas: string[]; confirm: string;
}

export interface ProcessStep { n: string; title: string; text: string; icon?: IconName }
export interface ProcessData { eyebrow: string; h2: string; intro?: string; steps: ProcessStep[]; cta: Cta }

export interface MeasureData {
  eyebrow: string; h2: string; intro: string;
  items: { title: string; text: string }[]; note: string;
}

export interface CostData {
  eyebrow: string; h2: string; intro: string;
  buildTitle: string; buildFactors: { title: string; text: string }[];
  runTitle: string; runText: string; runItems: string[];
  noPromise: string; sendTitle: string; sendList: string[]; cta: Cta;
}

export interface WhyRoofData {
  eyebrow: string; h2: string; intro: string;
  pillars: { title: string; text: string }[];
  trustStats: ({ value: string; label: string } & Flagged)[];
  badges: { label: string; sub: string }[]; toAdd: string;
}

export type Source = {
  id: string;
  label: string;
  href: string;
  /** What the source measured, so a number is never quoted out of context. */
  context?: string;
  asOf?: string;
};

export type ProblemFix = {
  icon?: string;
  title: string;
  problem: string; // write it in the reader's voice
  fix: string; // start with a verb
};

export type EcommerceCityPageAdditions = {
  seo?: {
    primaryKeyword?: string;
    secondaryKeywords?: string[];
    supportingTerms?: string[];
    schema?: { service: boolean; faq: boolean; breadcrumb: boolean; localBusiness: boolean };
  };

  underperform?: {
    globalNote?: string;
  };

  /** How this city buys online, plus its selling calendar. */
  localMarket?: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: ProblemFix[];
    calendar: {
      title: string;
      intro: string;
      moments: {
        moment: string;
        timing: string; // season or month; lunar dates move, so avoid exact dates
        buyersDo: string;
        weSetUp: string;
      }[];
      note?: string;
    };
    cta: { label: string; source: string };
  };

  /** Rules for online sellers: what it means / what we build / what you confirm. */
  compliance?: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: {
      icon: string;
      title: string;
      whatItMeans: string;
      weBuild: string;
      youConfirm: string;
      sourceId?: string;
    }[];
    disclaimer: string;
  };

  /** Ecommerce SEO and product discovery (the old "Section 08"). */
  growth?: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: ProblemFix[];
    note: string;
    cta: { label: string; source: string; href: string };
  };

  /** Why choose us. */
  why?: {
    eyebrow: string;
    h2: string;
    intro: string;
    pillars: { icon: string; title: string; text: string }[];
    askTitle: string;
    askList: string[];
    closingNote: string;
    cta: { label: string; source: string };
  };

  related?: {
    eyebrow: string;
    h2: string;
    items: { title: string; description: string; href: string; verified: boolean }[];
  };

  sources?: Source[];

  /** Section order for the page component. */
  layout?: string[];
};

export interface ProofCaseStudyItem {
  client: string; challenge: string; delivered: string; chips: string[];
  link: { label: string; href: string };
  imageKey?: "guerr" | "oma";
}

export interface Testimonial extends Flagged { quote: string; name: string; role: string; company: string; metric?: string }
export interface ProofData {
  eyebrow: string; h2: string;
  caseStudy: ProofCaseStudyItem;
  additionalCaseStudies?: ProofCaseStudyItem[];
  testimonialsTitle: string; testimonials: Testimonial[]; toAdd?: string;
}

export interface FaqItem { q: string; a: string; link?: { label: string; href: string } }
export interface FaqData { eyebrow: string; h2: string; items: FaqItem[] }

export interface FinalCtaData {
  eyebrow: string; h2: string; body: string; cta: Cta;
  contacts: { label: string; href: string }[]; footerLine: string;
}

export type LocalMarketData = NonNullable<EcommerceCityPageAdditions["localMarket"]>;
export type ComplianceData = NonNullable<EcommerceCityPageAdditions["compliance"]>;
export type GrowthData = NonNullable<EcommerceCityPageAdditions["growth"]>;
export type WhyData = NonNullable<EcommerceCityPageAdditions["why"]>;

export interface EcommerceCityPage {
  city: string; slug: string;
  seo: SeoMeta;
  hero: HeroData;
  underperform: UnderperformData;
  signals?: SignalsData;
  platform?: PlatformData;
  scope: ScopeData;
  india: IndiaData;
  local?: LocalData;
  personas?: PersonasData;
  process: ProcessData;
  measure?: MeasureData;
  cost?: CostData;
  why?: WhyRoofData | WhyData;
  localMarket?: EcommerceCityPageAdditions["localMarket"];
  compliance?: EcommerceCityPageAdditions["compliance"];
  growth?: EcommerceCityPageAdditions["growth"];
  related?: EcommerceCityPageAdditions["related"];
  sources?: Source[];
  layout?: string[];
  proof: ProofData;
  faq: FaqData;
  finalCta: FinalCtaData;
  /** Everything a human must verify before publishing. Printed to console in dev. */
  flags: { id: string; where: string; note: string; kind: "CONFIRM" | "TO ADD" | "PLACEHOLDER" }[];
}
