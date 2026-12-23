// types.ts
// Schema for every country page (/[country]). A new country = a new data file
// typed by CountryPageData + one line in data/registry.ts. Sections never change.

import type { StaticImageData } from "next/image";

export type Tone = "violet" | "peach" | "mint" | "blue" | "rose";

export type IconName =
  | "map-pin" | "message" | "megaphone" | "gauge" | "languages" | "sheet"
  | "wallet" | "truck" | "shield" | "smartphone" | "receipt" | "calendar"
  | "store" | "bag" | "stethoscope" | "school" | "building" | "factory"
  | "utensils" | "rocket" | "scale" | "hammer" | "trending" | "workflow"
  | "search" | "sparkles" | "users" | "lock" | "file" | "bell"
  | "credit-card" | "plane" | "briefcase-business"
  | "shopping-bag" | "graduation-cap" | "building-2"
  | "car" | "cpu" | "activity" | "gem" | "shirt" | "ship" | "monitor" | "package" | "boxes" | "home"
  | "settings" | "globe" | "laptop";

/** Analytics tag passed to the booking modal / form. */
export interface Cta { label: string; source: string; href?: string }

/** Every figure on the page carries its source. */
export interface SourceRef { label: string; url: string }

/** Content a human must confirm before launch (doc: [VERIFY]). Logged in dev only. */
export interface Flag { where: string; note: string }

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  locale: string; // e.g. en_IN
  hreflang: string; // e.g. en-IN
  keywords: string[];
  breadcrumb: { label: string; href: string }[];
  schema: { name: string; areaServed: string; slogan: string };
  /** Only switch on once every FAQ answer is verified (doc instruction). */
  faqSchema: boolean;
}

export interface HeroData {
  eyebrow: string;
  h1: string;
  highlight: string;
  lead: string;
  body: string[];
  tagline: string[]; // ["Build.", "Grow.", "Automate."]
  cta: Cta;
  secondary?: { label: string; href: string };
  /** Decorative illustrative cards on the right. Never claims. */
  visual: {
    payment: { label: string; amount: string; from: string };
    chat: { name: string; greetings: string[]; reply: string };
    search: { query: string; result: string; meta: string };
    reminder: { title: string; text: string };
    note: string;
  };
}

export interface StatItem {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  unit?: string; // e.g. "million", "crore+"
  caption: string;
  source: SourceRef;
}
export interface NowData { eyebrow: string; h2: string; highlight: string; stats: StatItem[]; body: string }

export interface ProblemItem {
  quote: string;
  icon: IconName;
  tone: Tone;
  solution?: string;
  happening?: string;
  cost?: string;
  fix?: string;
  expect?: string;
}
export interface ProblemsData { eyebrow: string; h2: string; intro: string; items: ProblemItem[]; outro: string; cta: Cta }

export interface StageItem { name: string; tone: Tone; icon: IconName; kicker: string; purpose: string; items: string[]; connectLabel: string; connect: string }
export interface PillarsData {
  eyebrow: string; h2: string; intro: string[];
  stages: StageItem[];
  example: { label: string; steps: { stage: string; text: string }[] };
}

export interface PhaseItem { date: string; iso: string; title: string; text: string }
export interface DpdpData {
  eyebrow: string; h2: string; body: string[];
  phasesIntro: string;
  phases: PhaseItem[];
  penaltiesIntro: string;
  penalties: { amount: string; text: string }[];
  penaltyNote: string;
  helpTitle: string; help: string[];
  disclaimer: string;
  cta: Cta;
}

export interface AiSearchData {
  eyebrow: string; h2: string; body: string[];
  stat?: { text: string; source: SourceRef };
  testTitle: string; steps: string[];
  whatWeDo: string;
  mock: { prompt: string; answers: string[] };
  disclaimer?: string;
  cta: Cta;
}

export interface WhyChooseUsItem { title: string; description: string }
export interface WhyChooseUsData {
  eyebrow: string;
  h2: string;
  intro: string;
  items: WhyChooseUsItem[];
}

export interface RealProjectItem {
  name: string;
  industry: string;
  image: StaticImageData;
  imageAlt: string;
  challenge: string;
  approach: string;
  services: string[];
  outcomes?: string[];
  caseStudyHref?: string;
}
export interface RealProjectsData {
  eyebrow: string;
  h2: string;
  intro: string;
  projects: RealProjectItem[];
}

/** One figure from the report, paired with what it means for the business. */
export interface SeasonInsight {
  value: number;
  suffix: string;
  label: string; // what the number is
  visual: "growth" | "basket";
  meaningTitle: string;
  meaning: string; // the practical lesson, from the doc
}

export interface CalendarData {
  eyebrow: string;
  h2: string;
  intro: string;
  /** What the report covers, stated next to the numbers. */
  scope: { label: string; text: string; source: SourceRef };
  insights: SeasonInsight[];
  caveat: string;
  planTitle: string;
  plan: { phase: "Before" | "During" | "After"; title: string; text: string }[];
  note: string;
  cta: Cta;
}

export interface MetrosData {
  eyebrow: string; h2: string;
  tiers: { label: string; value: number; tone: Tone }[];
  tierBody?: string; tierSource?: SourceRef;
  cod: { value: number; label: string; body: string; source: SourceRef };
  approach: string;
  cta: Cta;
}

export interface LocalRow { icon: IconName; inCountry: string; soWe: string }
export interface LocalData { eyebrow: string; h2: string; intro: string; leftLabel: string; rightLabel: string; rows: LocalRow[] }

export interface PersonaItem { icon: IconName; who: string; thinking?: string; start: string; image?: StaticImageData }
export interface PersonasData {
  eyebrow: string; h2: string; intro: string; items: PersonaItem[];
  footnote?: { stat: string; text: string; source: SourceRef; close: string };
}

export interface ProcessData { eyebrow: string; h2: string; steps: { title: string; text: string; get: string }[] }

export interface StandardData { eyebrow: string; h2: string; intro?: string; points: { title: string; description: string }[] }

export interface ProofData { enabled: boolean } // doc: hidden until real, permissioned case studies exist

export interface ClusterItem { cities: string[]; region: string; languages: string[]; text: string; href?: string }
export interface CitiesData { eyebrow: string; h2: string; intro: string; clusters: ClusterItem[]; note: string }

export interface FaqData { eyebrow?: string; h2: string; items: { q: string; a: string }[] }

export interface FinalCtaData {
  eyebrow: string; h2: string; body: string;
  returns: string[];
  fields: {
    name: string; whatsapp: string; whatsappHint: string; business: string; city: string;
    helpLabel: string; helpOptions: string[];
  };
  consent: string;
  marketingConsent?: string; // only if the business sends marketing messages
  privacyHref: string;
  submit: string;
  success: string;
  privacyLine: string;
}

export interface CountryPageData {
  slug: string; // URL segment, e.g. "india"
  country: string; // display name
  seo: SeoData;
  hero: HeroData;
  now: NowData;
  problems: ProblemsData;
  pillars: PillarsData;
  dpdp: DpdpData;
  aiSearch: AiSearchData;
  calendar: CalendarData;
  metros: MetrosData;
  local: LocalData;
  personas: PersonasData;
  process: ProcessData;
  whyChooseUs: WhyChooseUsData;
  projects: RealProjectsData;
  standard: StandardData;
  proof: ProofData;
  cities: CitiesData;
  faq: FaqData;
  finalCta: FinalCtaData;
  flags: Flag[];
}
