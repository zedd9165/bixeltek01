import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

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

export const hyd3CityData: CityPageData = {
  slug: {
    country: "india",
    city: "hyderabad",
  },
  countryName: "India",
  cityName: "Hyderabad",
  visualProfile: {
    heroDiagnosticTitle: "Click-to-Customer Diagnostic",
    heroDiagnosticSubtitle: "Build · Advertise · Convert · Capture",
    accentTone: "violet",
  },
  seo: {
    title: "Web Development & Digital Marketing in Hyderabad | Bixeltek",
    description:
      "Google Partner web development and digital marketing company in Hyderabad. We build the site, run the ads, then convert and capture every enquiry.",
    canonicalUrl: "https://bixeltek.com/hyderabad",
    breadcrumbLabel: "Hyderabad",
    organizationAddress: {
      streetAddress:
        "3rd Floor, Nahid Plaza, beside AR Banquet, Salar Jung Colony, Toli Chowki",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500008",
      addressCountry: "IN",
    },
  },
  hero: {
    eyebrow: "BUILD · ADVERTISE · CONVERT · CAPTURE · HYDERABAD, INDIA",
    h1: "Web Development and Digital Marketing Company in Hyderabad",
    supportingStatement:
      "We build the website, run the ads, and capture every enquiry.",
    body: "Bixeltek is a Google Partner team of web developers, app developers and ad specialists. We build your site or app, bring in qualified traffic through Google Ads, Meta Ads and SEO, then track and follow up every call, form and WhatsApp message. One team, one plan, no hand-offs between vendors.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Services",
      kind: "scroll",
      href: "#hyd3-services",
    },
    recognitionLines: [
      "A developer builds the site, another agency runs the ads, nobody owns the gap?",
      "Paid clicks arriving without call, form or WhatsApp attribution?",
      "Enquiries waiting too long for a follow-up on WhatsApp or CRM?",
    ],
    visualAlt:
      "Bixeltek Hyderabad web development and digital marketing overview",
    backgroundImage: "/hyd-hero.png",
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "One team for the whole path from click to customer.",
    body: "Bixeltek is a Google Partner digital marketing agency in Hyderabad that also builds the website or app your ads send people to. Clients across India, Canada, the US and Saudi Arabia.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#hyd3-proof",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Top Digital Marketing Company on GoodFirms",
    clientLogos: [
      {
        id: "tumblewash",
        name: "TumbleWash",
        src: tumblewashLogo,
        href: "/case-studies/Tumblewash-Casestudy",
      },
      { id: "daddyshark", name: "Daddy Shark", src: daddysharkLogo },
      { id: "revita", name: "Revita", src: revitaLogo },
      { id: "markham", name: "Markham", src: markhamLogo },
      { id: "durrat", name: "Durrat", src: durratLogo },
      { id: "oma", name: "OMA Computer System Trading", src: omaLogo },
    ],
  },
  problem: {
    eyebrow: "THE GAP BETWEEN VENDORS",
    heading: "One team for the whole path from click to customer",
    intro:
      "Most businesses buy these pieces separately: a developer builds the site, an agency runs the ads, someone else owns the CRM. Each does its own job, and nobody owns the gap between them. That gap is where enquiries are lost.",
    listIntro: "We run the whole path across four connected stages:",
    situations: [
      {
        step: "01",
        stage: "Build",
        description:
          "Websites, ecommerce stores, landing pages and mobile apps designed to turn a visit into an enquiry.",
      },
      {
        step: "02",
        stage: "Advertise",
        description:
          "Google Ads, Meta Ads and SEO that send people who are ready to buy to the pages we built for them.",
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
      "Hyderabad adds its own pressure. The city hosts global capability centres, a life sciences cluster anchored by Genome Valley (200+ companies) and a large private healthcare sector, so your customers compare options on Google and Maps and expect a reply on WhatsApp.",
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
      "We connect website engineering, paid acquisition, conversion tracking and CRM automation under one accountable team.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Websites, Ecommerce & Mobile Apps",
        summary:
          "Fast sites on WordPress, headless CMS or custom builds, plus Shopify/WooCommerce stores and iOS/Android apps engineered to convert.",
        ctaLabel: "Explore Website Development",
        href: "/web-design-services-hyderabad",
      },
      {
        id: "grow",
        label: "GROW · ADVERTISE & CONVERT",
        title: "Google Ads, Meta Ads, SEO & CRO",
        summary:
          "Intent-driven search, paid social and local SEO paired with call, form and WhatsApp conversion tracking and landing page testing.",
        ctaLabel: "Explore Google Ads & SEO",
        href: "/google-ads-agency-hyderabad",
      },
      {
        id: "automate",
        label: "AUTOMATE · CAPTURE",
        title: "CRM Routing & WhatsApp Follow-Up",
        summary:
          "Instant lead routing, follow-up reminders and closed-loop reporting so every enquiry is reached within minutes.",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Where enquiries leak — and what changes when one team owns the path",
    matrixIntro:
      "Instead of blaming the ad agency or the web developer, we fix the exact stage that is leaking.",
    matrixRows: [
      {
        problem: "Ads bring clicks but the landing page fails to convert",
        whatChanges:
          "Dedicated treatment or service pages with clear offers and shorter enquiry forms.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Calls and WhatsApp messages are not tied back to campaigns",
        whatChanges:
          "Call, form and WhatsApp event tracking so every rupee of ad spend traces to an enquiry.",
        capabilities: ["Grow", "Automate"],
      },
      {
        problem: "Enquiries go cold before your team responds",
        whatChanges:
          "Instant CRM routing and WhatsApp follow-up that reaches leads within minutes.",
        capabilities: ["Automate"],
      },
    ],
    closingLine:
      "Not sure which stage is leaking? Book a growth audit and we will show you where.",
    bridgeLine:
      "Here are the eight services we connect in build-to-capture order.",
  },
  services: {
    anchorId: "hyd3-services-list",
    eyebrow: "SERVICES",
    heading: "Web development and digital marketing services in Hyderabad",
    supportingStatement:
      "Eight services arranged in build-to-capture order, each engineered to work together.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Website design and development",
        problemAddressed: "Slow or generic websites that waste ad spend",
        whenYouNeedIt: "You need a fast site built to turn visits into enquiries",
        whatWeDo:
          "Fast, conversion-focused sites on WordPress, headless CMS or custom builds.",
        whatItShouldImprove: "Visit-to-enquiry conversion rate",
        ctaLabel: "Website design and development",
        href: "/web-design-services-hyderabad",
      },
      {
        id: "ecommerce",
        pillar: "BUILD",
        name: "Ecommerce development",
        problemAddressed: "Low checkout conversion and poor order tracking",
        whenYouNeedIt: "You sell online and need higher store ROAS",
        whatWeDo:
          "Shopify, WooCommerce and headless stores with checkout flows and order tracking built in.",
        whatItShouldImprove: "Checkout completion and average order value",
        ctaLabel: "Ecommerce development",
        href: "/services/ecommerce-development",
      },
      {
        id: "mobile-apps",
        pillar: "BUILD",
        name: "Mobile app development",
        problemAddressed: "Disconnected mobile retention and operations",
        whenYouNeedIt: "Your customers or field teams need a dedicated app",
        whatWeDo:
          "iOS, Android and React Native / Flutter apps for customer retention and operations.",
        whatItShouldImprove: "Customer retention and operational speed",
        ctaLabel: "Mobile app development",
        href: "/services/mobile-app-development",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads management",
        problemAddressed: "Wasted spend on low-intent search clicks",
        whenYouNeedIt: "You want immediate enquiries from active searchers",
        whatWeDo:
          "Intent-driven search campaigns with call tracking and matched landing pages.",
        whatItShouldImprove: "Qualified calls and enquiries",
        ctaLabel: "Google Ads management",
        href: "/google-ads-agency-hyderabad",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads management",
        problemAddressed: "Unqualified social leads and poor ROAS",
        whenYouNeedIt: "You want scalable lead-gen or ecommerce social ads",
        whatWeDo:
          "Lead-generation and ecommerce campaigns on Facebook and Instagram tied to real orders.",
        whatItShouldImprove: "Cost per qualified lead and ROAS",
        ctaLabel: "Meta Ads management",
        href: "/services/meta-ads",
      },
      {
        id: "seo",
        pillar: "GROW",
        name: "SEO services",
        problemAddressed: "Low visibility in Google Search and Maps",
        whenYouNeedIt: "You want compounding local and organic search traffic",
        whatWeDo:
          "Local, technical and on-page SEO that puts you in the map pack across Hyderabad.",
        whatItShouldImprove: "Map pack visibility and organic leads",
        ctaLabel: "SEO services",
        href: "/seo-agency-hyderabad",
      },
      {
        id: "cro",
        pillar: "GROW",
        name: "Conversion tracking and CRO",
        problemAddressed: "Untracked calls, forms and WhatsApp enquiries",
        whenYouNeedIt: "You cannot trace which ads produced which enquiries",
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
        problemAddressed: "Slow manual follow-up causing leads to go cold",
        whenYouNeedIt: "Enquiries arrive faster than your team can reply",
        whatWeDo:
          "Instant lead routing, follow-up reminders and closed-loop reporting.",
        whatItShouldImprove: "Speed-to-lead and enquiry-to-sale rate",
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
    id: "hyd3-services",
    eyebrow: "CORE SERVICES",
    heading: "Web development and digital marketing services in Hyderabad",
    headingAccent: "Hyderabad",
    description:
      "Eight capabilities in build-to-capture order — from websites, ecommerce and mobile apps to Google Ads, Meta Ads, SEO, CRO tracking and CRM/WhatsApp automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Book a growth audit", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "WordPress, Headless & Custom",
        title: "Website design and development",
        description:
          "Fast, conversion-focused sites on WordPress, headless CMS or custom builds, made to turn visits into enquiries.",
        image: webDesignImg,
        imageAlt: "Website design and development in Hyderabad",
        href: "/web-design-services-hyderabad",
        ctaLabel: "Website design and development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Headless",
        title: "Ecommerce development",
        description:
          "Shopify, WooCommerce and headless stores with checkout flows and order tracking built in.",
        image: ecomImg,
        imageAlt: "Ecommerce development in Hyderabad",
        href: "/services/ecommerce-development",
        ctaLabel: "Ecommerce development",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & React Native",
        title: "Mobile app development",
        description:
          "iOS, Android and React Native / Flutter apps for customer retention and operations.",
        image: mobileAppImg,
        imageAlt: "Mobile app development in Hyderabad",
        href: "/services/mobile-app-development",
        ctaLabel: "Mobile app development",
      },
      {
        id: "google-ads",
        tag: "ADVERTISE",
        meta: "Paid Search & Call Tracking",
        title: "Google Ads management",
        description:
          "Intent-driven search campaigns with call tracking and matched landing pages, so spend reaches people ready to enquire.",
        image: googleAdsImg,
        imageAlt: "Google Ads management in Hyderabad",
        href: "/google-ads-agency-hyderabad",
        ctaLabel: "Google Ads management",
      },
      {
        id: "meta-ads",
        tag: "ADVERTISE",
        meta: "Facebook & Instagram",
        title: "Meta Ads management",
        description:
          "Lead-generation and ecommerce campaigns on Facebook and Instagram, tied to real enquiries and orders.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management in Hyderabad",
        href: "/services/meta-ads",
        ctaLabel: "Meta Ads management",
      },
      {
        id: "seo-services",
        tag: "ADVERTISE",
        meta: "Local, Technical & On-Page",
        title: "SEO services",
        description:
          "Local, technical and on-page SEO that puts you in the map pack and in front of searchers across Hyderabad.",
        image: seoImg,
        imageAlt: "SEO services in Hyderabad",
        href: "/seo-agency-hyderabad",
        ctaLabel: "SEO services",
      },
      {
        id: "cro-tracking",
        tag: "CONVERT",
        meta: "Call, Form & WhatsApp Tracking",
        title: "Conversion tracking and CRO",
        description:
          "Call, form and WhatsApp tracking plus landing page testing, so every rupee of ad spend traces to an enquiry.",
        image: processAnalyticsImg,
        imageAlt: "Conversion tracking and CRO in Hyderabad",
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
        imageAlt: "CRM and WhatsApp automation in Hyderabad",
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
          "One team builds the site or app, launches the campaigns, sets up tracking and connects the CRM or WhatsApp follow-up.",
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
      "These results show what happened in those projects; they are not a forecast or guarantee.",
    caseStudies: [
      {
        id: "dental-clinic",
        title: "Dental clinic: 72 new patient leads in 30 days",
        client: "Dental clinic",
        locationLabel: "Healthcare",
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
        title: "Eazy Bike Repairs: 340+ phone calls in 30 days",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad",
        isLocalCity: true,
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
        ctaLabel: "Read Case Study",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs Hyderabad campaign results",
      },
      {
        id: "tumblewash",
        title: "TumbleWash: 436% reported ROAS and 477+ monthly calls",
        client: "TumbleWash",
        locationLabel: "India",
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
    heading: "Industries we build and market for in Hyderabad",
    supportingStatement:
      "Each industry faces a different bottleneck between search, landing page and follow-up.",
    rows: [
      {
        id: "dental-healthcare",
        sector: "Dental and healthcare",
        challenge:
          "Clinics compete for the same \"near me\" searches, and a missed call is a lost patient.",
        approach:
          "A treatment-led website, Google Ads and Maps visibility, call tracking and instant appointment follow-up.",
        evidenceLabel: "72 new patient leads in 30 days",
        evidenceHref: "/dental-marketing-india",
      },
      {
        id: "ecommerce-d2c",
        sector: "Ecommerce and D2C",
        challenge:
          "Paid traffic is easy to buy and hard to turn into profitable orders.",
        approach:
          "A fast store build on Shopify or WooCommerce, Google and Meta campaigns tied to products, order and checkout tracking.",
        evidenceLabel: "TumbleWash: 436% ROAS, 477+ calls/mo",
        evidenceHref: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "b2b-technology",
        sector: "B2B and technology",
        challenge:
          "Long sales cycles and a few high-value buyers make lead quality matter more than lead volume.",
        approach:
          "A credibility-led site, intent-led Google Ads and SEO, CRM routing and fast follow-up.",
        evidenceLabel: "B2B Pipeline & CRM Architecture",
        isCapabilityOnly: true,
      },
      {
        id: "local-services",
        sector: "Local services",
        challenge:
          "Customers phone the first business that looks credible and answers.",
        approach:
          "Local landing pages, Google Ads with call tracking, local SEO for Maps, WhatsApp follow-up.",
        evidenceLabel: "Eazy Bike Repairs: 340+ calls in 30 days",
        evidenceHref: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Transparent pricing starts with separating build, media and management.",
  },
  whyBixeltek: {
    eyebrow: "PRICING STRUCTURE",
    heading: "What web development and digital marketing cost in Hyderabad",
    supportingStatement:
      "You pay for three separate things, and agencies often blur them together. Scope sets the price, not the size of the agency:",
    points: [
      {
        lead: "Build: a one-off project fee for the website, store or app, set by scope.",
        body: "Fixed scope and fixed price agreed before work starts — whether WordPress, headless CMS, Shopify/WooCommerce or mobile apps.",
      },
      {
        lead: "Media: the budget you pay Google or Meta directly (18% GST in India).",
        body: "Third-party 2026 guides note small local businesses typically start around Rs 15,000–30,000/month in media.",
      },
      {
        lead: "Management: the monthly fee for running ads, SEO and reporting.",
        body: "India market range (Upgrowth 2026 guide): Rs 20,000–3,00,000+ fixed retainer, 10%–20% of ad spend, or Rs 30,000–75,000 base + 5%–8% hybrid.",
      },
      {
        lead: "Growth audit & Automation setup.",
        body: "We find where enquiries leak and what fixing it is worth, and price CRM/WhatsApp automation as a project or folded into the retainer.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  thinking: {
    eyebrow: "HOW WE ENGAGE",
    heading: "Scope sets the price, not the size of the agency",
    paragraphs: [
      "We structure engagements in four clear parts: a Growth Audit to locate where enquiries leak, a fixed-scope Build Project for your website, store or app, Monthly Management with a short minimum term so you can judge results before committing longer, and Automation Setup for CRM and WhatsApp follow-up.",
    ],
    image: automationImg,
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  localRelevance: {
    eyebrow: "AREAS WE SERVE",
    heading: "Where we work across Hyderabad",
    paragraphs: [
      "Our team is based in Toli Chowki and works with businesses across Hyderabad, in person or remotely. Local search results change from one neighbourhood to the next, so we build campaigns and landing pages around where your customers actually are: IT Corridor (HITEC City, Madhapur, Gachibowli, Kondapur, Financial District, Kokapet), Premium Central (Banjara Hills, Jubilee Hills, Somajiguda), Old City & South-West (Toli Chowki, Mehdipatnam, Charminar), and North & Secunderabad (Secunderabad, Kukatpally, Manikonda).",
      "Outside Hyderabad? We also work with clients in India, Canada (Toronto, Vancouver, Mississauga), the US and Saudi Arabia (Riyadh, Jeddah, Eastern Province).",
    ],
    office: {
      label: "Hyderabad Office",
      address:
        "Bixeltek, 3rd Floor, Nahid Plaza, beside AR Banquet, Salar Jung Colony, Toli Chowki, Hyderabad, Telangana 500008",
    },
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Here are the 10 questions Hyderabad buyers ask before choosing a partner.",
    image: "/hyd-hero.png",
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading:
      "Choosing a web development and digital marketing partner in Hyderabad",
    items: [
      {
        question:
          "What does a digital marketing agency in Hyderabad actually do?",
        answer:
          "A good one finds where you lose enquiries before selling you channels. At Bixeltek that means building the website or app, running Google Ads, Meta Ads and SEO, then tracking and following up every call, form and WhatsApp message.",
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
        question: "Should I start with Google Ads or SEO?",
        answer:
          "Google Ads can bring enquiries within weeks if the site converts. SEO compounds over months. Many Hyderabad businesses run both. The audit tells you which leak is larger, and we start there.",
      },
      {
        question:
          "How much does web development and digital marketing cost in Hyderabad?",
        answer:
          "Three separate costs apply: a one-off build fee set by scope, the media you pay Google or Meta, and a monthly management fee. See the pricing section above for the market range.",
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
        question: "Do you only work with businesses in Hyderabad?",
        answer:
          "No. We are based in Hyderabad and also work with clients in Canada, the US and Saudi Arabia. Markets differ, so campaigns and pages are built for where your customers are.",
      },
      {
        question: "Do you build mobile apps as well as websites?",
        answer:
          "Yes. We build iOS, Android and React Native / Flutter apps, and connect them to the same tracking and CRM as your website.",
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
