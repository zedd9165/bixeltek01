import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import jeddahHeroImg from "@/assets/largest_cities_in_saudi_arabia_riyadh_bca0bcf1d6.jpg";
import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
import tumblewashImg from "@/assets/tumblewash.jpg";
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

export const jeddahCityData: CityPageData = {
  slug: {
    country: "saudi-arabia",
    city: "jeddah",
  },
  countryName: "Saudi Arabia",
  cityName: "Jeddah",
  visualProfile: {
    heroDiagnosticTitle: "Click-to-Customer Diagnostic",
    heroDiagnosticSubtitle: "Build · Advertise · Convert · Capture",
    accentTone: "green",
  },
  seo: {
    title: "Web Development & Digital Marketing in Jeddah | Bixeltek",
    description:
      "Google Partner web development and digital marketing company serving Jeddah. We build the site, run the ads, then convert and capture every enquiry.",
    canonicalUrl: "https://bixeltek.com/saudi-arabia/jeddah",
    breadcrumbLabel: "Jeddah",
  },
  hero: {
    eyebrow: "BUILD · ADVERTISE · CONVERT · CAPTURE · JEDDAH, SAUDI ARABIA",
    h1: "Web Development and Digital Marketing Company in Jeddah",
    supportingStatement:
      "We build the website, run the ads, and capture every enquiry.",
    body: "Bixeltek is a Google Partner team of web developers, app developers and ad specialists serving businesses in Jeddah. We build your site or app in Arabic and English, bring in qualified traffic through Google Ads, Snapchat, Meta Ads and SEO, then track and follow up every call, form and WhatsApp message. One team, one plan, no hand-offs between vendors.",
    slides: [
      {
        eyebrow: "BIXELTEK | OIL & GAS · JEDDAH",
        h1: "Bilingual Digital Systems for Energy & Industrial Firms in Jeddah",
        body: "Build credibility with Jeddah procurement teams through fast Arabic-English websites, targeted Google Ads and SEO, and automated tracking across every call, form, and WhatsApp enquiry.",
      },
      {
        eyebrow: "BIXELTEK | STEEL INDUSTRY · JEDDAH",
        h1: "Capture Steel, Manufacturing & Trade Enquiries in Jeddah",
        body: "Organise your product lines and capabilities for Jeddah B2B buyers, attract high-intent search traffic, and route every quotation request into one tracked pipeline.",
      },
      {
        eyebrow: "BIXELTEK | CONSTRUCTION · JEDDAH",
        h1: "Attract High-Value Construction & Development Projects in Jeddah",
        body: "Showcase your Jeddah contracting and architectural work in Arabic and English, capture active buyer demand across Google and social channels, and automate lead follow-up.",
      },
      {
        eyebrow: "BIXELTEK | LOGISTICS · JEDDAH",
        h1: "Scale Red Sea Freight, Warehousing & Fleet Leads in Jeddah",
        body: "Connect Jeddah Islamic Port logistics and regional distribution services with buyers searching online—combining bilingual web design, paid ads, and instant WhatsApp routing.",
      },
    ],
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Services",
      kind: "scroll",
      href: "#jeddah2-services",
    },
    recognitionLines: [
      "A developer builds the site, an agency runs the ads, nobody owns the gap?",
      "Arabic and English clicks landing on pages without WhatsApp or call tracking?",
      "Jeddah enquiries waiting too long while buyers message competitors?",
    ],
    visualAlt:
      "Bixeltek Jeddah web development and digital marketing overview",
    backgroundImage: jeddahHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "One team for the whole path from click to customer.",
    body: "Bixeltek is a Google Partner digital marketing agency serving Jeddah businesses that also builds the bilingual website or app your ads send people to. Clients across India, Canada, the US and Saudi Arabia.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#jeddah2-proof",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Top Digital Marketing Company on GoodFirms",
    clientLogos: [
      { id: "durrat", name: "Durrat", src: durratLogo },
      { id: "oma", name: "OMA Computer System Trading", src: omaLogo },
      {
        id: "tumblewash",
        name: "TumbleWash",
        src: tumblewashLogo,
        href: "/case-studies/Tumblewash-Casestudy",
      },
      { id: "daddyshark", name: "Daddy Shark", src: daddysharkLogo },
      { id: "revita", name: "Revita", src: revitaLogo },
      { id: "markham", name: "Markham", src: markhamLogo },
    ],
  },
  problem: {
    eyebrow: "THE GAP BETWEEN VENDORS",
    heading: "Why enquiries get lost between vendors",
    intro:
      "Most businesses buy these pieces separately: a developer builds the site, an agency runs the ads, someone else owns the CRM. Each does its own job, and nobody owns the gap between them. That gap is where enquiries are lost.",
    listIntro: "We run the whole path across four connected stages:",
    situations: [
      {
        step: "01",
        stage: "Build",
        description:
          "Websites, ecommerce stores, landing pages and mobile apps in Arabic and English, designed to turn a visit into an enquiry.",
      },
      {
        step: "02",
        stage: "Advertise",
        description:
          "Google Ads, Snapchat, TikTok, Meta Ads and SEO that send people who are ready to buy to the pages we built for them.",
      },
      {
        step: "03",
        stage: "Convert",
        description:
          "Call, form and WhatsApp tracking plus landing page testing, so you know which ad produced which enquiry.",
      },
      {
        step: "04",
        stage: "Capture",
        description:
          "CRM routing and WhatsApp follow-up that reach each lead within minutes and report outcomes back to your ad account.",
      },
    ],
    consequenceBody:
      "Jeddah adds its own pressure. It is the Red Sea gateway to the Kingdom, with one of the largest ports in the Middle East, an airport handling pilgrim traffic, and major waterfront developments. 99% of Saudi Arabia's population uses the internet, and WhatsApp reaches around nine in ten users — buyers compare options on Google, Maps and Snapchat, and expect a reply on WhatsApp, often in Arabic.",
    diagnosticQuestion:
      "Need only one stage? We do that too. If the real problem sits somewhere else, we will tell you before you spend anything.",
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "See how our Build, Grow and Automate model maps directly to those four stages.",
  },
  approach: {
    eyebrow: "THE MODEL",
    heading: "Build. Advertise. Convert. Capture.",
    supportingStatement:
      "We connect bilingual engineering, paid acquisition, conversion tracking and WhatsApp/CRM automation under one accountable team.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Bilingual Websites, Ecommerce & RTL Apps",
        summary:
          "Fast Arabic and English sites, Shopify/WooCommerce stores with local payment/delivery options, and iOS/Android RTL mobile apps.",
        ctaLabel: "Explore Website Development",
        href: "/web-design-services",
      },
      {
        id: "grow",
        label: "GROW · ADVERTISE & CONVERT",
        title: "Google Ads, Snapchat, Meta, SEO & CRO",
        summary:
          "Bilingual search, social ads where Saudi buyers spend time, and local SEO paired with call, form and WhatsApp tracking.",
        ctaLabel: "Explore Growth Channels",
        href: "/services/google-ads",
      },
      {
        id: "automate",
        label: "AUTOMATE · CAPTURE",
        title: "CRM Routing & WhatsApp Follow-Up",
        summary:
          "Instant lead routing, follow-up reminders and closed-loop reporting so no Jeddah enquiry goes cold.",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Where Jeddah enquiries leak — and what changes",
    matrixIntro:
      "Instead of blaming the ad agency or web vendor, we fix the exact stage that is leaking.",
    matrixRows: [
      {
        problem: "Arabic and English traffic sent to a single unlocalised page",
        whatChanges:
          "Dedicated Arabic and English landing pages with native-reviewed copy and RTL layouts.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Calls and WhatsApp chats not traced back to Google or Snapchat ads",
        whatChanges:
          "Call, form and WhatsApp tracking so every riyal of ad spend traces to an enquiry.",
        capabilities: ["Grow", "Automate"],
      },
      {
        problem: "Buyers messaging competitors while waiting for a reply",
        whatChanges:
          "Instant CRM routing and WhatsApp follow-up reaching leads within minutes.",
        capabilities: ["Automate"],
      },
    ],
    closingLine:
      "Not sure which stage is leaking? Book a growth audit and we will show you where.",
    bridgeLine:
      "Here are the eight services we connect in build-to-capture order.",
  },
  services: {
    anchorId: "jeddah2-services-list",
    eyebrow: "SERVICES",
    heading: "Web development and digital marketing services in Jeddah",
    supportingStatement:
      "Eight capabilities in build-to-capture order — including Snapchat and TikTok social ads for Saudi audiences.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Website design and development",
        problemAddressed: "Slow or unlocalised sites that lose bilingual traffic",
        whenYouNeedIt: "You need fast Arabic and English pages built to convert",
        whatWeDo:
          "Fast, bilingual Arabic and English sites on WordPress, headless CMS or custom builds.",
        whatItShouldImprove: "Visit-to-enquiry conversion rate",
        ctaLabel: "Website design and development",
        href: "/web-design-services",
      },
      {
        id: "ecommerce",
        pillar: "BUILD",
        name: "Ecommerce development",
        problemAddressed: "Checkout friction on mobile for Saudi shoppers",
        whenYouNeedIt: "You need Arabic checkout and local payment/delivery options",
        whatWeDo:
          "Shopify, WooCommerce and headless stores with Arabic checkout, local payment and delivery options, and order tracking built in.",
        whatItShouldImprove: "Checkout completion and order tracking",
        ctaLabel: "Ecommerce development",
        href: "/services/ecommerce-development",
      },
      {
        id: "mobile-apps",
        pillar: "BUILD",
        name: "Mobile app development",
        problemAddressed: "Lack of RTL Arabic mobile experiences",
        whenYouNeedIt: "You need iOS/Android apps for retention or operations",
        whatWeDo:
          "iOS, Android and React Native / Flutter apps with right-to-left Arabic interfaces.",
        whatItShouldImprove: "Customer retention and operational speed",
        ctaLabel: "Mobile app development",
        href: "/saudi-arabia/jeddah/mobile-app-development",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads management",
        problemAddressed: "Wasted spend on broad Arabic/English keywords",
        whenYouNeedIt: "You want immediate high-intent enquiries in Jeddah",
        whatWeDo:
          "Intent-driven search campaigns in Arabic and English with call tracking and matched landing pages.",
        whatItShouldImprove: "Qualified calls and enquiries",
        ctaLabel: "Google Ads management",
        href: "/services/google-ads",
      },
      {
        id: "social-ads",
        pillar: "GROW",
        name: "Social ads: Meta, Snapchat, TikTok",
        problemAddressed: "Low-converting social campaigns disconnected from orders",
        whenYouNeedIt: "You want to reach Saudi buyers where they spend time",
        whatWeDo:
          "Lead-generation and ecommerce campaigns across Meta, Snapchat and TikTok tied to real enquiries and orders.",
        whatItShouldImprove: "Cost per qualified lead and ROAS",
        ctaLabel: "Meta, Snapchat & TikTok Ads",
        href: "/saudi-arabia/jeddah/meta-ads",
      },
      {
        id: "seo",
        pillar: "GROW",
        name: "SEO services",
        problemAddressed: "Low visibility in Arabic and English search & Maps",
        whenYouNeedIt: "You want compounding map pack and organic traffic in Jeddah",
        whatWeDo:
          "Arabic and English, local, technical and on-page SEO that puts you in the map pack across Jeddah.",
        whatItShouldImprove: "Map pack rankings and organic leads",
        ctaLabel: "SEO services",
        href: "/services/seo-services",
      },
      {
        id: "cro",
        pillar: "GROW",
        name: "Conversion tracking and CRO",
        problemAddressed: "Untracked calls, forms and WhatsApp clicks",
        whenYouNeedIt: "You cannot trace riyals spent to real enquiries",
        whatWeDo:
          "Call, form and WhatsApp tracking plus landing page testing.",
        whatItShouldImprove: "Attribution accuracy and landing page conversion",
        ctaLabel: "Conversion tracking and CRO",
        href: "/analytics-and-cro-services",
      },
      {
        id: "automation",
        pillar: "AUTOMATE",
        name: "CRM and WhatsApp automation",
        problemAddressed: "Slow manual follow-up on incoming enquiries",
        whenYouNeedIt: "Leads go cold before sales responds",
        whatWeDo:
          "Instant lead routing, follow-up reminders and closed-loop reporting.",
        whatItShouldImprove: "Speed-to-lead and close rate",
        ctaLabel: "CRM and WhatsApp automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt: "Not sure which stage is leaking?",
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "We find what is leaking before we recommend what to build.",
  },
  serviceShowcase: {
    id: "jeddah2-services",
    eyebrow: "CORE SERVICES",
    heading: "Web development and digital marketing services in Jeddah",
    headingAccent: "Jeddah",
    description:
      "Eight capabilities in build-to-capture order — bilingual sites, ecommerce, RTL apps, Google Ads, Meta/Snapchat/TikTok Ads, SEO, CRO tracking and CRM/WhatsApp automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Book a growth audit", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Bilingual Arabic & English",
        title: "Website design and development",
        description:
          "Fast, bilingual Arabic and English sites on WordPress, headless CMS or custom builds, made to turn visits into enquiries.",
        image: webDesignImg,
        imageAlt: "Website design and development in Jeddah",
        href: "/web-design-services",
        ctaLabel: "Website design and development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Arabic Checkout & Local Payments",
        title: "Ecommerce development",
        description:
          "Shopify, WooCommerce and headless stores with Arabic checkout, local payment and delivery options, and order tracking built in.",
        image: ecomImg,
        imageAlt: "Ecommerce development in Jeddah",
        href: "/services/ecommerce-development",
        ctaLabel: "Ecommerce development",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Arabic RTL",
        title: "Mobile app development",
        description:
          "iOS, Android and React Native / Flutter apps with right-to-left Arabic interfaces for customer retention and operations.",
        image: mobileAppImg,
        imageAlt: "Mobile app development in Jeddah",
        href: "/saudi-arabia/jeddah/mobile-app-development",
        ctaLabel: "Mobile app development",
      },
      {
        id: "google-ads",
        tag: "ADVERTISE",
        meta: "Arabic & English Search",
        title: "Google Ads management",
        description:
          "Intent-driven search campaigns in Arabic and English with call tracking and matched landing pages, so spend reaches people ready to enquire.",
        image: googleAdsImg,
        imageAlt: "Google Ads management in Jeddah",
        href: "/services/google-ads",
        ctaLabel: "Google Ads management",
      },
      {
        id: "social-ads",
        tag: "ADVERTISE",
        meta: "Meta, Snapchat & TikTok",
        title: "Social ads: Meta, Snapchat, TikTok",
        description:
          "Lead-generation and ecommerce campaigns where Saudi audiences spend their time, tied to real enquiries and orders.",
        image: metaAdsImg,
        imageAlt: "Social ads Meta Snapchat TikTok in Jeddah",
        href: "/saudi-arabia/jeddah/meta-ads",
        ctaLabel: "Meta, Snapchat & TikTok Ads",
      },
      {
        id: "seo-services",
        tag: "ADVERTISE",
        meta: "Arabic, English & Maps",
        title: "SEO services",
        description:
          "Arabic and English, local, technical and on-page SEO that puts you in the map pack and in front of searchers across Jeddah.",
        image: seoImg,
        imageAlt: "SEO services in Jeddah",
        href: "/services/seo-services",
        ctaLabel: "SEO services",
      },
      {
        id: "cro-tracking",
        tag: "CONVERT",
        meta: "Call, Form & WhatsApp Tracking",
        title: "Conversion tracking and CRO",
        description:
          "Call, form and WhatsApp tracking plus landing page testing, so every riyal of ad spend traces to an enquiry.",
        image: processAnalyticsImg,
        imageAlt: "Conversion tracking and CRO in Jeddah",
        href: "/analytics-and-cro-services",
        ctaLabel: "Conversion tracking and CRO",
      },
      {
        id: "business-automation",
        tag: "CAPTURE",
        meta: "CRM & WhatsApp Automation",
        title: "CRM and WhatsApp automation",
        description:
          "Instant lead routing, follow-up reminders and closed-loop reporting so no enquiry goes cold.",
        image: automationImg,
        imageAlt: "CRM and WhatsApp automation in Jeddah",
        href: "/services/automation",
        ctaLabel: "CRM and WhatsApp automation",
      },
    ],
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "We find what is leaking before we recommend what to build",
    supportingStatement:
      "Before we ask for a larger commitment, we explain what we found, why it matters and what to do first.",
    stages: [
      {
        number: "01",
        title: "Understand the business",
        whatHappens:
          "We start with your offer, your customers and how an enquiry becomes revenue.",
        whatToExpect:
          "You receive: a one-page summary of how money flows through your business, which we check with you.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Investigate the bottleneck",
        whatHappens:
          "We walk the whole path: the ad, the page, the tracking and the follow-up.",
        whatToExpect:
          "You receive: a short audit naming where enquiries are lost and what each leak costs.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the priorities",
        whatHappens:
          "We rank the fixes by commercial impact, not by service line.",
        whatToExpect:
          "You receive: a plan that says what to fix first and what to leave alone.",
        image: processWebImg,
      },
      {
        number: "04",
        title: "Implement the solution",
        whatHappens:
          "One team builds the site or app in Arabic and English, launches the campaigns, sets up tracking and connects the CRM or WhatsApp follow-up.",
        whatToExpect:
          "You receive: working systems, not recommendations to hand to other vendors.",
        image: processAnalyticsImg,
      },
      {
        number: "05",
        title: "Measure and improve",
        whatHappens:
          "We report on calls, enquiries and orders, not clicks, and adjust every month.",
        whatToExpect:
          "You receive: a monthly report tied to your business results.",
        image: processDashboardImg,
      },
    ],
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "A conversation about the commercial side of your business, not a sales pitch.",
  },
  proof: {
    eyebrow: "PROOF SECTION",
    heading: "Results from sites we built and campaigns we ran",
    supportingStatement:
      "These results show what happened in those projects (each labelled by market); they are not a forecast or guarantee.",
    caseStudies: [
      {
        id: "dental-clinic",
        title: "Dental clinic (India): 72 new patient leads in 30 days",
        client: "Dental clinic (India)",
        locationLabel: "India · Healthcare",
        isLocalCity: false,
        headlineMetric: "72",
        headlineMetricLabel: "New patient leads in 30 days (18 Mar–16 Apr 2025)",
        secondaryMetrics: [
          { value: "36,000+", label: "Impressions" },
          { value: "Build · Advertise · Convert", label: "Stages fixed" },
        ],
        challenge:
          "A clinic in a crowded market wanted more patients searching for higher-value treatments such as root canals.",
        whatChanged:
          "Google Ads around high-intent dental searches, a dedicated treatment landing page, improved local visibility and conversion tracking.",
        measuredOutcome:
          "72 new patient leads in 30 days (18 Mar–16 Apr 2025) from 36,000+ impressions.",
        whyItMatters:
          "Connecting treatment-specific landing pages with high-intent search turns ad clicks into booked patients.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads reporting dashboard",
      },
      {
        id: "eazy-bike-repairs",
        title: "Eazy Bike Repairs (India): 340+ phone calls in 30 days",
        client: "Eazy Bike Repairs (India)",
        locationLabel: "India · Local Services",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "19,500+", label: "Impressions" },
          { value: "2,370+", label: "Website visits" },
        ],
        challenge:
          "A suspended Google Ads account after earlier agencies wasted spend on poor-quality leads.",
        whatChanged:
          "Restored the account, rebuilt campaigns around high-intent searches such as doorstep bike servicing, set up call and analytics tracking.",
        measuredOutcome:
          "340+ phone calls in 30 days from 19,500+ impressions and 2,370+ website visits.",
        whyItMatters:
          "Restoring account structure and call tracking recovers lost local demand fast.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs campaign results",
      },
      {
        id: "tumblewash",
        title: "TumbleWash (India): 436% reported ROAS and 477+ monthly calls",
        client: "TumbleWash (India)",
        locationLabel: "India · Local Services",
        isLocalCity: false,
        headlineMetric: "436%",
        headlineMetricLabel: "Reported ROAS (Aug–Nov 2024)",
        secondaryMetrics: [
          { value: "170 → 477+", label: "Monthly calls" },
          { value: "Advertise · Convert", label: "Stages fixed" },
        ],
        challenge: "Rs 2,000 a day in ads producing unqualified leads.",
        whatChanged:
          "Rebuilt the keyword structure, rewrote ads, redesigned the landing page with a shorter form, adjusted bids by device and time of day.",
        measuredOutcome:
          "436% reported ROAS; monthly calls up from 170 to 477+ (Aug–Nov 2024).",
        whyItMatters:
          "Matching keyword intent with a focused landing page turns wasted daily budget into steady call volume.",
        ctaLabel: "Read TumbleWash Case Study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: tumblewashImg,
        imageAlt: "TumbleWash Google Ads and landing page results",
      },
    ],
    pullQuote: {
      quote:
        "We thought Google Ads didn't work. Now, we're getting 15 to 20 quality calls every day.",
      attribution: "TumbleWash",
    },
    cta: {
      label: "Explore all case studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Whatever your sector, we start by finding where the path from click to customer leaks, then fix that first.",
  },
  industries: {
    eyebrow: "INDUSTRIES",
    heading: "Industries we build and market for in Jeddah",
    supportingStatement:
      "Tailored across Jeddah's commercial, healthcare, retail and port logistics sectors.",
    rows: [
      {
        id: "dental-healthcare",
        sector: "Dental and healthcare",
        challenge:
          "Clinics cluster along the same main roads and compete for the same \"near me\" searches in Arabic and English, and a missed call is a lost patient.",
        approach:
          "A bilingual treatment-led website, Google Ads and Maps visibility, call tracking and instant appointment follow-up on WhatsApp.",
        evidenceLabel: "Dental clinic (India): 72 leads in 30 days",
        evidenceHref: "/dental-marketing",
      },
      {
        id: "ecommerce-d2c",
        sector: "Ecommerce and D2C",
        challenge:
          "Paid traffic is easy to buy and hard to turn into profitable orders, and buyers expect Arabic pages and familiar local payment options.",
        approach:
          "A fast store build on Shopify or WooCommerce, Google, Snapchat and Meta campaigns tied to products, order and checkout tracking.",
        evidenceLabel: "TumbleWash (India): 436% ROAS, 477+ calls/mo",
        evidenceHref: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "real-estate-hospitality",
        sector: "Real estate and hospitality",
        challenge:
          "Buyers and guests compare many listings and hotels at once, and the first business to reply on WhatsApp usually wins the viewing or booking.",
        approach:
          "Listing and booking pages, Google and Snapchat campaigns by district, and lead routing that reaches a sales agent in minutes.",
        evidenceLabel: "District-level search & WhatsApp routing",
        isCapabilityOnly: true,
      },
      {
        id: "b2b-logistics",
        sector: "B2B, logistics and technology",
        challenge:
          "Port, logistics and trade buyers have long sales cycles and few high-value accounts, so lead quality matters more than lead volume.",
        approach:
          "A credibility-led bilingual site, intent-led Google Ads and SEO, CRM routing and fast follow-up.",
        evidenceLabel: "Bilingual B2B Pipeline & CRM Routing",
        isCapabilityOnly: true,
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Transparent pricing in SAR separates build, media and management.",
  },
  whyBixeltek: {
    eyebrow: "PRICING STRUCTURE",
    heading: "What web development and digital marketing cost in Jeddah",
    supportingStatement:
      "You pay for three separate things, and agencies often blur them together. Scope sets the price, not the size of the agency:",
    points: [
      {
        lead: "Build: a one-off project fee for the website, store or app, set by scope.",
        body: "Fixed scope and fixed price agreed before work starts — bilingual Arabic/English websites, ecommerce or RTL mobile apps.",
      },
      {
        lead: "Media: the budget you pay Google, Snapchat, TikTok or Meta directly.",
        body: "Saudi VAT is 15%, paid directly to the ad platforms.",
      },
      {
        lead: "Management: the monthly fee for running ads, SEO and reporting.",
        body: "Saudi market range (Abbacus Technologies 2026 guide): SAR 1,500–5,000 (small), SAR 5,000–15,000 (medium), SAR 20,000+ (enterprise), or 10%–20% of monthly ad spend.",
      },
      {
        lead: "Growth audit & Automation setup.",
        body: "We find where enquiries leak and what fixing it is worth, and price CRM and WhatsApp automation as a project or folded into the retainer.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  insights: {
    eyebrow: "JEDDAH DIGITAL INSIGHTS",
    heading: "Latest Insights & Updates for Jeddah",
    description:
      "Practical insights on bilingual web design, paid acquisition, social campaigns, and automated enquiry handling for Jeddah businesses.",
    ctaLabel: "View All Articles",
    ctaHref: "/blog",
    items: [
      {
        title: "Designing Bilingual Arabic-English Websites Built for Jeddah Mobile Shoppers",
        excerpt:
          "How fast RTL/LTR layouts, clear trust signals, and mada-ready checkout flows lift conversion rates across Jeddah's mobile-first audience.",
        date: "Dec 13, 2026",
        readTime: "6 min read",
        href: "/services/web-design",
        image: webDesignImg,
        imageAlt: "Bilingual mobile-first web design in Jeddah",
      },
      {
        title: "High-Intent Google Ads & Local Search Strategies for Jeddah Service Businesses",
        excerpt:
          "Capturing ready-to-buy searches for clinics, retail, and B2B services in Jeddah while filtering out low-intent traffic.",
        date: "Dec 07, 2026",
        readTime: "7 min read",
        href: "/services/google-ads",
        image: googleAdsImg,
        imageAlt: "Google Ads performance for Jeddah businesses",
      },
      {
        title: "Scaling Retail & Clinic Enquiries in Jeddah with Snapchat and Meta Campaigns",
        excerpt:
          "Pairing localized Arabic creative with direct-to-WhatsApp and landing-page funnels built for Jeddah's consumer market.",
        date: "Nov 27, 2026",
        readTime: "5 min read",
        href: "/services/meta-ads",
        image: metaAdsImg,
        imageAlt: "Snapchat and Meta Ads campaigns in Jeddah",
      },
      {
        title: "Sub-Minute WhatsApp & Call Tracking Workflows for Jeddah Sales Teams",
        excerpt:
          "Ensuring every inbound message and phone call is logged, attributed to its campaign, and followed up before buyers look elsewhere.",
        date: "Nov 20, 2026",
        readTime: "6 min read",
        href: "/services/automation",
        image: automationImg,
        imageAlt: "WhatsApp and call tracking automation in Jeddah",
      },
    ],
  },
  thinking: {
    eyebrow: "HOW WE ENGAGE",
    heading: "Scope sets the price, not the size of the agency",
    paragraphs: [
      "We structure engagements in four clear parts: a Growth Audit to locate where enquiries leak, a fixed-scope Build Project for your bilingual site, store or app, Monthly Management with a short minimum term so you can judge results before committing longer, and Automation Setup for CRM and WhatsApp follow-up (Saudi PDPL compliant).",
    ],
    image: automationImg,
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  localRelevance: {
    eyebrow: "AREAS WE SERVE",
    heading: "Where we work across Jeddah",
    paragraphs: [
      "Our team works with businesses across Jeddah in Arabic and English, remotely and on site by arrangement. Local search results change from one district to the next, so we build campaigns and landing pages around where your customers actually are: Corniche & North Jeddah (Al Shati, Al Zahraa, Al Mohammadiyah, Obhur, Al Basateen), Central Jeddah (Al Rawdah, Al Hamra, Al Andalus, Al Salamah, Tahlia Street), Old Jeddah & South (Al Balad, Al Sharafiyah, Al Ruwais, Al Faisaliyyah), and East, Industrial & Port (Al Safa, Al Marwah, Al Naeem, Jeddah Industrial City, Jeddah Islamic Port area).",
      "Outside Jeddah? We also work with clients in Riyadh, Eastern Province, Hyderabad, Toronto, Vancouver and Mississauga.",
    ],
    office: {
      label: "Registered Office & Service Model",
      address:
        "Bixeltek, 3rd Floor, Nahid Plaza, beside AR Banquet, Salar Jung Colony, Toli Chowki, Hyderabad, Telangana 500008, India · Serving Jeddah remotely (UTC+3 / UTC+5:30)",
    },
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Here are the 10 questions Jeddah businesses ask before choosing a partner.",
    image: jeddahHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading:
      "Choosing a web development and digital marketing partner in Jeddah",
    items: [
      {
        question: "What does a digital marketing agency in Jeddah actually do?",
        answer:
          "A good one finds where you lose enquiries before selling you channels. At Bixeltek that means building the website or app, running Google Ads, Snapchat, Meta Ads and SEO, then tracking and following up every call, form and WhatsApp message.",
      },
      {
        question: "Can one team handle my website and my marketing?",
        answer:
          "Yes, and it is why we exist. When the landing page is the problem, the same team fixes the page, so you never wait while a developer and an ad agency pass blame between them.",
      },
      {
        question:
          "How do I know whether my problem is the ads, the website or the follow-up?",
        answer:
          "Send us your numbers in a growth audit. We trace one enquiry from the ad to the reply and show where it stalls: a mismatched page, untracked calls or slow follow-up.",
      },
      {
        question: "Should I start with Google Ads, Snapchat or SEO?",
        answer:
          "Google Ads can bring enquiries within weeks if the site converts. Snapchat and TikTok suit retail, food and events. SEO compounds over months. Many Jeddah businesses run a mix. The audit tells you which leak is larger, and we start there.",
      },
      {
        question:
          "How much does web development and digital marketing cost in Jeddah?",
        answer:
          "Three separate costs apply: a one-off build fee set by scope, the media you pay the ad platform, and a monthly management fee. See the pricing section above for the Saudi market range in SAR.",
      },
      {
        question: "How do you measure results?",
        answer:
          "By calls, enquiries and orders, not clicks. We set up call, form and WhatsApp tracking before ads go live, and report outcomes monthly.",
      },
      {
        question:
          "Can you improve my existing website or campaigns instead of starting again?",
        answer:
          "Often, yes. We audit what you have first. If the site or account is sound, we fix the weak points. If it is the thing holding growth back, we say so and explain what to rebuild.",
      },
      {
        question:
          "Can you build and run everything in Arabic as well as English?",
        answer:
          "Yes: we build bilingual sites with right-to-left layouts, and write ads and landing pages in Arabic and English with native-speaking review rather than machine translation.",
      },
      {
        question:
          "Do you work with Jeddah businesses if your team is not in the city?",
        answer:
          "Yes. Bixeltek is based in Hyderabad and works with clients in Saudi Arabia, Canada and the US. We build campaigns around Jeddah customers, align to Saudi business hours, and meet by video call.",
      },
      {
        question: "What happens when I get in touch?",
        answer:
          "We reply within one working day. A short call covers your offer, customers and what you have tried. Then you receive a growth audit that says where to start, including if the answer is something you do not need from us.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "BOOK A GROWTH AUDIT",
    heading: "Tell us where your enquiries are getting stuck",
    body: "Tell us what you sell, who buys it and what you have already tried. We will look at your website, your ads and how enquiries are handled, then tell you honestly where we would start, including if there is something you do not need from us.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
};
