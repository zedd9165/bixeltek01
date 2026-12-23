import type { CityPageData } from "@/types/cityPage";
import chennaiHeroImg from "@/assets/chennai-city-hero.jpg";
import chennaiThinkingImg from "@/assets/analytics-overview.webp";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import guerrImg from "@/assets/guerr-case-study.jpeg";
import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
import dentalImg from "@/assets/google-ads-dentists-reporting-dashboard.webp";
import googleAdsImg from "@/assets/grow.jpg";
import seoImg from "@/assets/why-choose-bixeltek-for-seo.jpg";
import webDesignImg from "@/assets/why-choose-bixeltek-for-webdesign.jpg";
import ecomImg from "@/assets/ecom-overview.webp";
import mobileAppImg from "@/assets/why-choose-bixeltek-for-app-development.png";
import metaAdsImg from "@/assets/meta-ads-overview.png";
import automationImg from "@/assets/ai-automation-overview.jpg";
import processTeamImg from "@/assets/bixeltek-team-3.jpeg";
import processAuditImg from "@/assets/why-choose-bixeltek-for-growth-audit.webp";
import processAnalyticsImg from "@/assets/analytics-overview.webp";
import processWebImg from "@/assets/webdev-overview.webp";
import processDashboardImg from "@/assets/benefits-all-in-one-marketing-analytics-dashboard.webp";

export const chennaiCityData: CityPageData = {
  slug: {
    country: "india",
    city: "chennai",
  },
  countryName: "India",
  cityName: "Chennai",
  visualProfile: {
    heroDiagnosticTitle: "Buyer Visibility Diagnostic",
    heroDiagnosticSubtitle: "What a new buyer sees before they call",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Chennai | Bixeltek",
    description:
      "Digital marketing agency in Chennai that helps buyers see what you can do: SEO, ads, websites, apps and automation built around your business.",
    canonicalUrl: "https://bixeltek.com/chennai",
    breadcrumbLabel: "Chennai",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · CHENNAI",
    h1: "Digital Marketing for Manufacturers and Technology Companies in Chennai",
    supportingStatement:
      "Buyers check you online before they call. Show them what you can do.",
    body: "If you're choosing a digital marketing agency in Chennai for a technical business, start with a product your sales team often has to explain. We build searchable pages around its materials, specifications and uses, then carry the product reference into the enquiry so your team can discuss the job.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#chennai-services",
    },
    recognitionLines: [
      "Real capability that buyers cannot see online?",
      "A thin or outdated presence removing you from shortlists?",
      "Enquiries that get a slow reply?",
    ],
    visualAlt:
      "Chennai city skyline and coastal business corridor at twilight",
    backgroundImage: chennaiHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Google Partner, with work you can check.",
    body: "Working with businesses across India, Canada, the US and Saudi Arabia.",
    cta: {
      label: "Explore Our Work",
      kind: "link",
      href: "/case-studies",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Digital Marketing Company on GoodFirms",
    clientLogos: [
      {
        id: "tumblewash",
        name: "TumbleWash",
        src: tumblewashLogo,
        href: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "daddyshark",
        name: "Daddy Shark",
        src: daddysharkLogo,
      },
      {
        id: "revita",
        name: "Revita",
        src: revitaLogo,
      },
      {
        id: "markham",
        name: "Markham Gateway Dentistry",
        src: markhamLogo,
      },
      {
        id: "durrat",
        name: "Durrat",
        src: durratLogo,
      },
      {
        id: "oma",
        name: "OMA Computer System",
        src: omaLogo,
        href: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
    ],
  },
  problem: {
    eyebrow: "THE GAP",
    heading: "Your work may be strong. Can a new buyer tell?",
    intro:
      "A purchasing manager may have your brochure and still need one answer before calling. Can you work with the material, specification or order size their project requires?",
    listIntro: "What you have compared with what the buyer sees:",
    situations: [
      {
        step: "01",
        stage: "Real technical capability",
        description:
          "What the buyer sees: a page that only says \"quality products\".",
      },
      {
        step: "02",
        stage: "Years of experience",
        description: "What the buyer sees: no recent work or proof.",
      },
      {
        step: "03",
        stage: "A wide range",
        description:
          "What the buyer sees: no easy way to find the right item.",
      },
      {
        step: "04",
        stage: "A willing sales team",
        description: "What the buyer sees: a form that gets a slow reply.",
      },
    ],
    consequenceBody:
      "When a buyer cannot see your real capability, experience or product range online, they move on before your sales team ever gets a chance to speak with them.",
    diagnosticQuestion:
      "Can a new buyer tell what you do before they call?",
    cta: {
      label: "Show Us Your Current Setup",
      kind: "modal",
    },
    bridgeLine:
      "We help you close that gap by connecting what buyers see with how they find you and what happens after they enquire.",
  },
  approach: {
    eyebrow: "OUR APPROACH",
    heading: "Show it. Get found. Follow through.",
    supportingStatement:
      "We connect Build, Grow and Automate so buyers can see what you do, find you in search and get a prompt response.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Show it",
        summary:
          "Show products, applications and evidence of work in a form buyers can check.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Get found",
        summary:
          "Match buyers' search terms to the product or service page that answers them.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Follow through",
        summary:
          "Send the product reference and buyer's question to the person preparing the quote.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "What you have vs. what changes",
    matrixIntro:
      "See how Build, Grow and Automate address the gaps buyers notice first.",
    matrixRows: [
      {
        problem: "Real technical capability hidden behind generic copy",
        whatChanges:
          "Clear product, service and proof pages that show what you can actually deliver.",
        capabilities: ["Build"],
      },
      {
        problem: "Buyers cannot find you when they search",
        whatChanges:
          "SEO and Google or Meta Ads aimed directly at the buyers searching for what you offer.",
        capabilities: ["Grow"],
      },
      {
        problem: "Wide range with no easy way to find the right item",
        whatChanges:
          "Structured catalogue pages and navigation that guide buyers to the right solution.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Forms that get a slow reply",
        whatChanges:
          "Connected forms, CRM routing and automated follow-up so enquiries are not lost.",
        capabilities: ["Automate", "Build"],
      },
    ],
    closingLine: "One team for what buyers see and what happens next.",
    bridgeLine: "Choose the capabilities that fix what your buyer is missing.",
  },
  services: {
    anchorId: "chennai-services",
    eyebrow: "CAPABILITIES",
    heading: "Choose what your buyer is missing.",
    supportingStatement:
      "You do not need every capability at once. We focus on what your buyer is missing first.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed:
          "Buyers land on your site and cannot see your real capability, range or proof.",
        whenYouNeedIt:
          "Your current website is thin, outdated or makes it hard to find products, services and proof.",
        whatWeDo:
          "Build product and capability pages around applications, specifications and a clear quote request.",
        whatItShouldImprove:
          "Buyer clarity, product discovery and enquiry conversion.",
        ctaLabel: "Explore Web Design & Development",
        href: "/services/web-design",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "Buyers searching for what you make or do find competitors instead.",
        whenYouNeedIt:
          "You rely on referrals or paid clicks and want steady search visibility.",
        whatWeDo:
          "Organise product families and use the terms buyers search for, so they can reach the right specification page.",
        whatItShouldImprove:
          "Organic search visibility for your core products and services.",
        ctaLabel: "Explore SEO Services",
        href: "/services/seo-services",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads",
        problemAddressed:
          "Active buyers are searching now, but you are not reaching them or tracking calls and forms.",
        whenYouNeedIt:
          "You want immediate visibility for high-intent searches with clear call and form tracking.",
        whatWeDo:
          "Match buying searches to the relevant product page and track which calls or forms become quote requests.",
        whatItShouldImprove:
          "Qualified calls, tracked form enquiries and clearer ad spend efficiency.",
        ctaLabel: "Explore Google Ads",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads",
        problemAddressed:
          "Prospective buyers do not know your offer yet or leave without coming back.",
        whenYouNeedIt:
          "You want to introduce a new offer or bring interested visitors back to enquire or order.",
        whatWeDo:
          "Introduce your offer and bring interested visitors back.",
        whatItShouldImprove:
          "Brand discovery, return visits and social-driven enquiries.",
        ctaLabel: "Explore Meta Ads",
        href: "/india/chennai/meta-ads",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "Customers or field teams need a faster, dedicated workflow than a standard website offers.",
        whenYouNeedIt:
          "Repeat customers or field staff need mobile access to complete tasks reliably.",
        whatWeDo:
          "Give customers or field teams an easier way to get tasks done.",
        whatItShouldImprove:
          "Task completion, customer retention and field team efficiency.",
        ctaLabel: "Explore Mobile App Development",
        href: "/india/chennai/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "Enquiries sit in inboxes or spreadsheets and get a slow reply.",
        whenYouNeedIt:
          "Leads wait too long for a response or your team moves data between tools by hand.",
        whatWeDo:
          "Pass the product reference from the form to your CRM, assign the enquiry and flag quotes awaiting a reply.",
        whatItShouldImprove:
          "Response speed, lead routing and follow-up reliability.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automate",
      },
    ],
    ctaPrompt:
      "Not sure what your buyer is missing? Tell us what you sell and we will show you where we would start.",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "What a buyer checks first depends on your sector and what you sell.",
  },
  serviceShowcase: {
    id: "chennai-services",
    eyebrow: "CORE SERVICES",
    heading: "Show it. Get found. Follow through.",
    headingAccent: "Get found",
    description:
      "Seven core capabilities we connect so buyers in Chennai can find you, explore your products or apps, and get a prompt follow-up.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Discuss What Fits Your Business", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Products, Services & Proof",
        title: "Website Development",
        description:
          "Build product and capability websites around applications, specifications and a clear quote request.",
        image: webDesignImg,
        imageAlt: "Website design and development for Chennai businesses",
        href: "/services/web-design",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "Build structured product catalogues, B2B/D2C storefronts and reliable payment and checkout workflows.",
        image: ecomImg,
        imageAlt: "Ecommerce store development for Chennai businesses",
        href: "/india/chennai/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and cross-platform mobile apps for customer ordering, dealer portals and field teams.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Chennai businesses",
        href: "/india/chennai/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Organic & Local Search",
        title: "SEO Services",
        description:
          "Organise product families and use the terms buyers search for, so they can reach the right specification page.",
        image: seoImg,
        imageAlt: "SEO services and search visibility for Chennai businesses",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Search & Call Tracking",
        title: "Google Ads",
        description:
          "Match buying searches to the relevant product page and track which calls or forms become quote requests.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign management and call tracking",
        href: "/services/google-ads",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Lead Gen",
        title: "Meta Ads Management",
        description:
          "Targeted Facebook and Instagram campaigns with creative testing and lead or purchase conversion tracking.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management for Chennai businesses",
        href: "/india/chennai/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "Forms, CRM & Messaging",
        title: "Business Automation",
        description:
          "Pass the product reference from the form to your CRM, assign the enquiry and flag quotes awaiting a reply.",
        image: automationImg,
        imageAlt: "Business automation connecting forms, CRM and messages",
        href: "/services/automate",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "WHO WE CAN HELP",
    heading: "What does your buyer check first?",
    supportingStatement:
      "Different buyers look for different proof before they reach out. Here is what they check and how we can help.",
    rows: [
      {
        id: "manufacturing-auto",
        sector: "Manufacturing and auto components",
        challenge:
          "Materials, processes, inspection capability and order size.",
        approach:
          "Group parts by application and link each family to a quote request.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "electronics-engineering",
        sector: "Electronics and engineering",
        challenge:
          "Model differences, operating limits and compatibility.",
        approach:
          "Use comparison tables and datasheets to help buyers shortlist a model.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "it-saas",
        sector: "IT and SaaS",
        challenge: "Buyers check what the product solves and who uses it.",
        approach: "Landing pages, search, ads and CRM follow-up.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "healthcare",
        sector: "Healthcare",
        challenge: "Buyers check treatments, doctors and how to book.",
        approach: "Treatment pages, local SEO and call tracking.",
        evidenceLabel: "Dental clinic case study (Canada)",
        evidenceHref: "/case-studies/digital-marketing-for-dentists-case-study",
      },
      {
        id: "education",
        sector: "Education",
        challenge: "Buyers check courses, outcomes and admission steps.",
        approach: "Course pages, campaigns and lead stages.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "retail-d2c",
        sector: "Retail and D2C",
        challenge: "Buyers check products, delivery and returns.",
        approach: "Ecommerce, ads and order workflows.",
        evidenceLabel: "Guerr Clothing case study",
        evidenceHref: "/case-studies/guerr-clothing-case-study",
      },
    ],
    contextLine:
      "Healthcare (dental, Canada) and retail (Guerr Clothing) have case-study support below. Other sectors reflect our capability fit.",
    cta: {
      label: "Discuss Your Sector",
      kind: "modal",
    },
    bridgeLine:
      "Once we know what your buyer checks first, we follow a straightforward process to put it in place.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "How we get from your strengths to your website.",
    supportingStatement:
      "Five clear steps from understanding what you sell to reviewing the enquiries your site brings in.",
    stages: [
      {
        number: "01",
        title: "Learn",
        whatHappens: "What you sell, to whom and what sets you apart.",
        whatToExpect:
          "A focused conversation about your buyers, your products and your edge.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Check",
        whatHappens: "What a new buyer can and cannot find today.",
        whatToExpect:
          "A clear look at where your current presence hides your strengths.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Prioritise",
        whatHappens: "What to fix first and what can wait.",
        whatToExpect: "A defined scope with agreed deliverables.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Build",
        whatHappens: "The agreed pages, campaigns or systems.",
        whatToExpect:
          "Steady progress across web, search, ads and follow-up.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Improve",
        whatHappens: "Review enquiries and decide the next step.",
        whatToExpect:
          "Clear reporting on calls, forms and sales so you can decide what comes next.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Show Us Your Current Setup",
      kind: "modal",
    },
    bridgeLine: "Here is work you can examine.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "Work you can examine.",
    supportingStatement: "Past results are not a forecast for your business.",
    caseStudies: [
      {
        id: "guerr-clothing",
        title: "Custom commerce platform with payments, order checks and a sales dashboard.",
        client: "Guerr Clothing",
        locationLabel: "Retail & D2C (not Chennai)",
        isLocalCity: false,
        headlineMetric: "3X",
        headlineMetricLabel: "Reported ROAS",
        secondaryMetrics: [
          { value: "Custom", label: "Commerce & checkout platform" },
        ],
        challenge:
          "Needed a custom commerce experience with reliable payments, order checks, cart recovery emails and clear sales visibility.",
        whatChanged:
          "Custom commerce platform with payments, order checks, cart emails and a sales dashboard.",
        measuredOutcome:
          "3X ROAS reported alongside streamlined order checks and cart email recovery.",
        whyItMatters:
          "Shows how connecting storefront build, payment workflows and reporting supports retail and D2C growth.",
        ctaLabel: "Read the Guerr Clothing case study",
        href: "/case-studies/guerr-clothing-case-study",
        image: guerrImg,
        imageAlt: "Guerr Clothing custom ecommerce case study",
      },
      {
        id: "dental-clinic-canada",
        title: "212 Google Ads calls and 72 new patient leads in 30 days.",
        client: "Dental Clinic",
        locationLabel: "Canada (not Chennai)",
        isLocalCity: false,
        headlineMetric: "212",
        headlineMetricLabel: "Google Ads calls",
        secondaryMetrics: [
          { value: "72", label: "New patient leads (18 Mar to 16 Apr 2025)" },
        ],
        challenge:
          "A full-service clinic in a crowded market wanted more patients searching for higher-value treatments.",
        whatChanged:
          "Targeted Google Ads around treatment searches, dedicated landing pages, local SEO and call tracking.",
        measuredOutcome:
          "212 Google Ads calls and 72 new patient leads, 18 March to 16 April 2025.",
        whyItMatters:
          "Demonstrates how clear treatment pages, local search and call tracking help appointment-led businesses convert demand.",
        ctaLabel: "Read the dental clinic case study",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads call results",
      },
      {
        id: "eazy-bike-repairs",
        title: "340+ phone calls in 30 days after rebuilding a suspended ads account.",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad (not Chennai)",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "19,500+", label: "Ad impressions" },
          { value: "2,370+", label: "Website visits" },
        ],
        challenge:
          "A local service business faced wasted ad spend, poor-quality leads and a suspended Google Ads account.",
        whatChanged:
          "Restored the Google Ads account, rebuilt campaigns around high-intent local searches and added call and analytics tracking.",
        measuredOutcome:
          "340+ phone calls in 30 days after rebuilding a suspended ads account.",
        whyItMatters:
          "Shows how pairing intent-driven search campaigns with call tracking turns local search demand into measurable phone enquiries.",
        ctaLabel: "Read the Eazy Bike Repairs case study",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs Google Ads campaign results",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Having one team across pages, campaigns and follow-up keeps the work aligned.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "One team for what buyers see and what happens next.",
    supportingStatement:
      "We plan your pages, campaigns and enquiry follow-up together under a clear scope.",
    points: [
      {
        lead: "Build and market.",
        body: "Your pages and campaigns are planned together.",
      },
      {
        lead: "Plain priorities.",
        body: "We tell you what to do first and why.",
      },
      {
        lead: "Useful measurement.",
        body: "We look at enquiries and sales, not only clicks.",
      },
      {
        lead: "Clear scope.",
        body: "Deliverables are agreed before work starts.",
      },
    ],
    cta: {
      label: "Explore Our Work",
      kind: "link",
      href: "/case-studies",
    },
  },
  thinking: {
    eyebrow: "COMPANY PHILOSOPHY",
    heading: "Good work deserves to be understood.",
    paragraphs: [
      "We started Bixeltek to connect creative thinking with measurable performance, so what you do well is clear to the people choosing.",
    ],
    image: chennaiThinkingImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "WORKING WITH CHENNAI",
    heading: "Remote collaboration built around clear communication and approvals.",
    paragraphs: [
      "Whether you supply auto components, electronics, SaaS, healthcare, education or retail products in Chennai, new buyers often check your website and search presence before they call.",
      "We work with you remotely. Before your project starts, we agree your contact, how we stay in touch, review times and approvals.",
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "Here are the questions businesses often ask before choosing an agency.",
    image: chennaiHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Before you choose an agency.",
    items: [
      {
        question: "How do I choose a digital marketing agency in Chennai?",
        answer:
          "Give the agency a product your sales team often has to explain. Ask how a new buyer would find it, check the specifications and request a quote. Then ask to see comparable work.",
      },
      {
        question:
          "What should we put on a product page before asking buyers to enquire?",
        answer:
          "Start with the application, key specifications and available options. If the product is made to order, tell buyers which details your team needs to prepare a quote.",
      },
      {
        question: "Can you help a manufacturer or B2B supplier?",
        answer:
          "We can plan product pages, search visibility and enquiry follow-up around your sales process.",
      },
      {
        question: "Do you create Tamil content?",
        answer:
          "Please ask us about your language needs before the project is scoped.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on scope, competition, platforms and content. Ask for ad spend and fees separately.",
      },
      {
        question: "Can you improve our current website?",
        answer:
          "Often, yes. We check it first and explain if a rebuild makes more sense.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "NEXT STEP",
    heading: "What should your next buyer know about you?",
    body: "Send us a product page and the question buyers still call to ask. We can use both to work out what the page needs. Or call +91 9100032301.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
