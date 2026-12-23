import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import torontoHeroImg from "@/assets/m_Toronto_destination_main_1_l_572_1000.webp";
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

export const torontoCityData: CityPageData = {
  slug: {
    country: "canada",
    city: "toronto",
  },
  countryName: "Canada",
  cityName: "Toronto",
  visualProfile: {
    heroDiagnosticTitle: "Click-to-Customer Diagnostic",
    heroDiagnosticSubtitle: "Build · Advertise · Convert · Capture",
    accentTone: "indigo",
  },
  seo: {
    title: "Web Development & Digital Marketing in Toronto | Bixeltek",
    description:
      "Google Partner web development and digital marketing company in Toronto. We build the site, run the ads, then convert and capture every inquiry.",
    canonicalUrl: "https://bixeltek.com/toronto",
    breadcrumbLabel: "Toronto",
  },
  hero: {
    eyebrow: "BUILD · ADVERTISE · CONVERT · CAPTURE · TORONTO, CANADA",
    h1: "Web Development and Digital Marketing Company in Toronto",
    supportingStatement:
      "Toronto buyers have plenty of choices. We make sure the one they pick is yours, and that someone answers fast.",
    body: "We are a Google Partner team of web developers, app developers and ad specialists. We build your website or app, bring in qualified traffic through Google Ads, Meta Ads and SEO, then track and follow up every call, form and text. Our team works Toronto hours, so your questions get answered the same day. One plan, one team, no finger-pointing between vendors.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Services",
      kind: "scroll",
      href: "#toronto2-services",
    },
    recognitionLines: [
      "A web studio builds the site, another agency runs ads, nobody owns the gap?",
      "Expensive Toronto ad clicks arriving without call, form or text tracking?",
      "Calls at 6 p.m. going to voicemail while buyers book a competitor?",
    ],
    visualAlt:
      "Bixeltek Toronto web development and digital marketing overview",
    backgroundImage: torontoHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Fewer vendors, fewer gaps between the click and the customer.",
    body: "Google Partner agency delivering web development, digital marketing and lead capture on Toronto hours, quoted in Canadian dollars.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#toronto2-proof",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Top Digital Marketing Company on GoodFirms",
    clientLogos: [
      { id: "markham", name: "Markham", src: markhamLogo },
      {
        id: "tumblewash",
        name: "TumbleWash",
        src: tumblewashLogo,
        href: "/case-studies/Tumblewash-Casestudy",
      },
      { id: "daddyshark", name: "Daddy Shark", src: daddysharkLogo },
      { id: "revita", name: "Revita", src: revitaLogo },
      { id: "durrat", name: "Durrat", src: durratLogo },
      { id: "oma", name: "OMA Computer System Trading", src: omaLogo },
    ],
  },
  problem: {
    eyebrow: "THE GAP BETWEEN VENDORS",
    heading: "Fewer vendors, fewer gaps between the click and the customer",
    intro:
      "We are a digital marketing agency in Toronto that also builds the website or app your ads send people to. In a market this large, it is common to hire a web studio for the site, a separate agency for ads, and a third party for SEO or the CRM. Each invoices for its own work. Nobody is responsible for what happens between them, and that is where inquiries quietly disappear: the ad promises one thing, the page says another, and the call at 6 p.m. goes to voicemail.",
    listIntro: "We run the whole path across four connected stages:",
    situations: [
      {
        step: "01",
        stage: "Build",
        description:
          "Websites, ecommerce stores, landing pages and mobile apps designed to turn a visit into an inquiry, and built to meet Ontario's accessibility rules.",
      },
      {
        step: "02",
        stage: "Advertise",
        description:
          "Google Ads, Meta Ads and SEO that put your business in front of people in the right neighbourhood, and in the right language, at the moment they are ready to act.",
      },
      {
        step: "03",
        stage: "Convert",
        description:
          "Call, form and text tracking plus landing page testing, so you know which ad produced which inquiry.",
      },
      {
        step: "04",
        stage: "Capture",
        description:
          "CRM routing and follow-up by phone, text and email that reach each lead within minutes, with consent handled to Canada's anti-spam law, and outcomes reported back to your ad account.",
      },
    ],
    consequenceBody:
      "Toronto sets its own conditions. Finance and insurance alone make up about a third of the city's economic output, the tech sector added nearly 96,000 jobs in five years, and construction, engineering and food service account for a large share of its businesses. Your competitors are often established firms with years of reviews, and your customers search in many languages across a metropolitan area of millions.",
    diagnosticQuestion:
      "You do not have to buy all four stages. If your site is fine and only the follow-up is broken, we will say so and start there.",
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
      "We connect AODA-ready engineering, competitive Toronto search and social campaigns, conversion tracking and CASL-compliant CRM follow-up under one team.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Websites, Ecommerce & Mobile Apps",
        summary:
          "AODA-ready WordPress, headless CMS or custom sites, CAD/HST Shopify & WooCommerce stores, and iOS/Android apps built to Canadian privacy rules.",
        ctaLabel: "Explore Web Design",
        href: "/toronto/web-design",
      },
      {
        id: "grow",
        label: "GROW · ADVERTISE & CONVERT",
        title: "Google Ads, Meta Ads, SEO & CRO",
        summary:
          "Search campaigns for competitive Toronto auctions, neighbourhood & multilingual SEO, and call/form/text conversion tracking.",
        ctaLabel: "Explore Google Ads & SEO",
        href: "/toronto/google-ads-management",
      },
      {
        id: "automate",
        label: "AUTOMATE · CAPTURE",
        title: "CRM & SMS Automation (CASL Ready)",
        summary:
          "Missed-call text-back, lead routing and follow-up reminders over phone, text and email with CASL consent built into every flow.",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Where Toronto inquiries slip away — and what changes",
    matrixIntro:
      "Paying for ads but not sure where the inquiries go? We trace the leak from click to reply.",
    matrixRows: [
      {
        problem: "Competitive Toronto CPCs with landing pages that fail to convert",
        whatChanges:
          "AODA-ready, message-matched landing pages built specifically for each ad group.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Consent banners or disconnected forms breaking attribution data",
        whatChanges:
          "Call, form and text tracking paired with consent setups that preserve clean reporting.",
        capabilities: ["Grow", "Automate"],
      },
      {
        problem: "After-hours calls going to voicemail with no follow-up",
        whatChanges:
          "Missed-call text-back and CASL-compliant CRM routing that reaches leads within minutes.",
        capabilities: ["Automate"],
      },
    ],
    closingLine:
      "Paying for ads but not sure where the inquiries go? Book a growth audit and we will trace one from click to reply.",
    bridgeLine:
      "Here are the eight services we connect for Toronto businesses.",
  },
  services: {
    anchorId: "toronto2-services-list",
    eyebrow: "SERVICES",
    heading: "Web development and digital marketing services for Toronto businesses",
    supportingStatement:
      "Eight services in build-to-capture order — each answering a specific Toronto market condition.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web design and development",
        problemAddressed: "Slow or inaccessible sites losing high-intent GTA visitors",
        whenYouNeedIt: "You need an AODA-ready, multilingual site built to convert",
        whatWeDo:
          "Fast sites on WordPress, headless CMS or custom builds, accessible to AODA standards and ready for English plus the other languages your customers use.",
        whatItShouldImprove: "Visit-to-inquiry conversion rate",
        ctaLabel: "Web design and development",
        href: "/toronto/web-design",
      },
      {
        id: "ecommerce",
        pillar: "BUILD",
        name: "Ecommerce development",
        problemAddressed: "Checkout drop-off from unclear HST or shipping rates",
        whenYouNeedIt: "You sell across Canada or cross-border in CAD",
        whatWeDo:
          "Shopify and WooCommerce stores that price in CAD, calculate HST by province, and handle Canada Post and cross-border shipping at checkout.",
        whatItShouldImprove: "Checkout completion and average order value",
        ctaLabel: "Ecommerce development",
        href: "/services/ecommerce-development",
      },
      {
        id: "mobile-apps",
        pillar: "BUILD",
        name: "Mobile app development",
        problemAddressed: "Fragmented mobile retention and privacy compliance",
        whenYouNeedIt: "Your fintech, health or service business needs an app",
        whatWeDo:
          "iOS, Android and cross-platform apps for fintech, health and service businesses, with privacy handled to Canadian rules.",
        whatItShouldImprove: "Customer retention and operational speed",
        ctaLabel: "Mobile app development",
        href: "/canada/toronto/mobile-app-development",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads management",
        problemAddressed: "Expensive Toronto clicks wasted on unmatched pages",
        whenYouNeedIt: "You want immediate calls and inquiries in competitive auctions",
        whatWeDo:
          "Search campaigns for the Toronto auctions where clicks are expensive, with call tracking, Local Services Ads where your trade qualifies, and pages that match each ad.",
        whatItShouldImprove: "Qualified calls and cost per inquiry",
        ctaLabel: "Google Ads management",
        href: "/toronto/google-ads-management",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads management",
        problemAddressed: "Generic social ads missing GTA neighbourhood targeting",
        whenYouNeedIt: "You want lead-gen or sales across Toronto communities",
        whatWeDo:
          "Lead-generation and sales campaigns on Facebook and Instagram, targeted by neighbourhood and by language across the GTA.",
        whatItShouldImprove: "Cost per qualified lead and ROAS",
        ctaLabel: "Meta Ads management",
        href: "/canada/toronto/meta-ads",
      },
      {
        id: "seo",
        pillar: "GROW",
        name: "SEO services",
        problemAddressed: "Invisible in local Map Pack results by neighbourhood",
        whenYouNeedIt: "You want compounding organic traffic across Toronto",
        whatWeDo:
          "Map-pack and organic visibility for the neighbourhoods you serve, including multilingual and technical SEO.",
        whatItShouldImprove: "Neighbourhood map rankings and organic leads",
        ctaLabel: "SEO services",
        href: "/toronto/seo-services",
      },
      {
        id: "cro",
        pillar: "GROW",
        name: "Conversion tracking and CRO",
        problemAddressed: "Untracked calls, texts and consent-broken analytics",
        whenYouNeedIt: "You cannot trace which ads produced which inquiries",
        whatWeDo:
          "Call, form and text tracking, consent banners that do not break your data, and landing page tests that cut the cost per inquiry.",
        whatItShouldImprove: "Attribution accuracy and landing page conversion",
        ctaLabel: "Conversion tracking and CRO",
        href: "/analytics-and-cro-services",
      },
      {
        id: "automation",
        pillar: "AUTOMATE",
        name: "CRM and SMS automation",
        problemAddressed: "Missed calls and slow follow-up without CASL tracking",
        whenYouNeedIt: "Leads cool off before your team calls or texts back",
        whatWeDo:
          "Missed-call text-back, lead routing and follow-up reminders over phone, text and email, with CASL consent built into every flow.",
        whatItShouldImprove: "Speed-to-lead and inquiry-to-booking rate",
        ctaLabel: "CRM and SMS automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt: "Paying for ads but not sure where the inquiries go?",
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "Our team works Toronto hours — calls in your morning, updates before your day starts.",
  },
  serviceShowcase: {
    id: "toronto2-services",
    eyebrow: "CORE SERVICES",
    heading: "Web development and digital marketing services for Toronto businesses",
    headingAccent: "Toronto businesses",
    description:
      "Eight capabilities in build-to-capture order — AODA-ready websites, CAD/HST ecommerce, apps, Google Ads, Meta Ads, neighbourhood SEO, CRO tracking and CASL-compliant CRM/SMS automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Book a growth audit", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "AODA-Ready & Multilingual",
        title: "Web design and development",
        description:
          "Fast sites on WordPress, headless CMS or custom builds, accessible to AODA standards and ready for English plus the other languages your customers use.",
        image: webDesignImg,
        imageAlt: "Web design and development for Toronto businesses",
        href: "/toronto/web-design",
        ctaLabel: "Web design and development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "CAD, HST & Canada Post",
        title: "Ecommerce development",
        description:
          "Shopify and WooCommerce stores that price in CAD, calculate HST by province, and handle Canada Post and cross-border shipping at checkout.",
        image: ecomImg,
        imageAlt: "Ecommerce development in Toronto",
        href: "/services/ecommerce-development",
        ctaLabel: "Ecommerce development",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "Fintech, Health & Services",
        title: "Mobile app development",
        description:
          "iOS, Android and cross-platform apps for fintech, health and service businesses, with privacy handled to Canadian rules.",
        image: mobileAppImg,
        imageAlt: "Mobile app development in Toronto",
        href: "/canada/toronto/mobile-app-development",
        ctaLabel: "Mobile app development",
      },
      {
        id: "google-ads",
        tag: "ADVERTISE",
        meta: "Search, LSAs & Call Tracking",
        title: "Google Ads management",
        description:
          "Search campaigns for the Toronto auctions where clicks are expensive, with call tracking, Local Services Ads where your trade qualifies, and pages that match each ad.",
        image: googleAdsImg,
        imageAlt: "Google Ads management in Toronto",
        href: "/toronto/google-ads-management",
        ctaLabel: "Google Ads management",
      },
      {
        id: "meta-ads",
        tag: "ADVERTISE",
        meta: "Neighbourhood & Language Targeting",
        title: "Meta Ads management",
        description:
          "Lead-generation and sales campaigns on Facebook and Instagram, targeted by neighbourhood and by language across the GTA.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management in Toronto",
        href: "/canada/toronto/meta-ads",
        ctaLabel: "Meta Ads management",
      },
      {
        id: "seo-services",
        tag: "ADVERTISE",
        meta: "Map-Pack & Technical SEO",
        title: "SEO services",
        description:
          "Map-pack and organic visibility for the neighbourhoods you serve, including multilingual and technical SEO.",
        image: seoImg,
        imageAlt: "SEO services in Toronto",
        href: "/toronto/seo-services",
        ctaLabel: "SEO services",
      },
      {
        id: "cro-tracking",
        tag: "CONVERT",
        meta: "Call, Form & Text Tracking",
        title: "Conversion tracking and CRO",
        description:
          "Call, form and text tracking, consent banners that do not break your data, and landing page tests that cut the cost per inquiry.",
        image: processAnalyticsImg,
        imageAlt: "Conversion tracking and CRO in Toronto",
        href: "/analytics-and-cro-services",
        ctaLabel: "Conversion tracking and CRO",
      },
      {
        id: "business-automation",
        tag: "CAPTURE",
        meta: "Missed-Call Text & CASL CRM",
        title: "CRM and SMS automation",
        description:
          "Missed-call text-back, lead routing and follow-up reminders over phone, text and email, with CASL consent built into every flow.",
        image: automationImg,
        imageAlt: "CRM and SMS automation in Toronto",
        href: "/services/automation",
        ctaLabel: "CRM and SMS automation",
      },
    ],
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading:
      "Before we recommend anything, we find where your Toronto inquiries slip away",
    supportingStatement:
      "Our team works Toronto hours. Calls happen in your morning, and written updates land before your day starts.",
    stages: [
      {
        number: "01",
        title: "Understand the business",
        whatHappens:
          "We learn your offer, your customers, your service area and the languages they search in.",
        whatToExpect:
          "You receive: a one-page summary of how an inquiry becomes revenue, which we check with you on a video call booked for a time that suits you.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Investigate the bottleneck",
        whatHappens:
          "We walk the whole path: the ad, the page, the tracking, the phone and the follow-up, plus your Google Business Profile and map results around your neighbourhood.",
        whatToExpect:
          "You receive: a short audit naming where inquiries are lost and what each leak costs.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the priorities",
        whatHappens:
          "We rank fixes by commercial impact, and account for Toronto's seasons, such as the spring renovation rush or the January slowdown.",
        whatToExpect:
          "You receive: a plan that says what to fix first and what to leave alone.",
        image: processWebImg,
      },
      {
        number: "04",
        title: "Implement the solution",
        whatHappens:
          "We build the site or app, launch the campaigns, set up tracking and connect the CRM and text follow-up, with accessibility and consent checks done before launch.",
        whatToExpect:
          "You receive: working systems, not recommendations to hand to other vendors.",
        image: processAnalyticsImg,
      },
      {
        number: "05",
        title: "Measure and improve",
        whatHappens:
          "We report on calls, inquiries and orders, not clicks, and meet monthly at a time that suits Toronto.",
        whatToExpect:
          "You receive: a report tied to your business results, in Canadian dollars.",
        image: processDashboardImg,
      },
    ],
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "Expect a working conversation about your numbers, not a sales script.",
  },
  proof: {
    eyebrow: "PROOF SECTION",
    heading: "Results from sites we built and campaigns we ran",
    supportingStatement:
      "These results show what happened in those projects (and what carries over to Toronto); they are not a forecast or guarantee.",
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
          { value: "Block by block", label: "Toronto application" },
        ],
        challenge:
          "A clinic in a crowded market wanted more patients for higher-value treatments such as root canals.",
        whatChanged:
          "A dedicated treatment page matched to high-intent searches — tested neighbourhood by neighbourhood in Toronto because clinics compete block by block.",
        measuredOutcome:
          "72 new patient leads in 30 days (18 Mar–16 Apr 2025) from 36,000+ impressions.",
        whyItMatters:
          "Dedicated treatment landing pages matched to local intent turn expensive clicks into booked patients.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads reporting dashboard",
      },
      {
        id: "eazy-bike-repairs",
        title: "Eazy Bike Repairs: 340+ phone calls in 30 days",
        client: "Eazy Bike Repairs",
        locationLabel: "Local Trades & Services",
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
          "Rebuilt around urgent, high-intent searches and tracked every call — mapping directly to Toronto trades and home services where the first business to answer wins.",
        measuredOutcome:
          "340+ phone calls in 30 days from 19,500+ impressions and 2,370+ website visits.",
        whyItMatters:
          "Restoring account structure and call tracking recovers urgent local demand fast.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs campaign results",
      },
      {
        id: "tumblewash",
        title: "TumbleWash: 436% reported ROAS and 477+ monthly calls",
        client: "TumbleWash",
        locationLabel: "Ecommerce & Service Sales",
        isLocalCity: false,
        headlineMetric: "436%",
        headlineMetricLabel: "Reported ROAS (Aug–Nov 2024)",
        secondaryMetrics: [
          { value: "170 → 477+", label: "Monthly calls" },
          { value: "Shorter form", label: "CRO & bid tuning" },
        ],
        challenge: "Daily ad spend producing unqualified leads.",
        whatChanged:
          "Tighter keywords, a shorter form and bids adjusted by device and hour — applicable to Toronto ecommerce and service sales where lead quality is the issue.",
        measuredOutcome:
          "436% reported ROAS; monthly calls up from 170 to 477+ (Aug–Nov 2024).",
        whyItMatters:
          "Tighter keyword intent and shorter forms turn wasted budget into steady call volume.",
        ctaLabel: "Read TumbleWash Case Study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: tumblewashImg,
        imageAlt: "TumbleWash Google Ads and landing page results",
      },
    ],
    cta: {
      label: "Explore all case studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Every sector leaks somewhere different. We find where yours does, then fix that first.",
  },
  industries: {
    eyebrow: "INDUSTRIES",
    heading: "Industries we build and market for in Toronto",
    supportingStatement:
      "Ordered around Toronto's core business sectors — from finance and tech to healthcare, trades and ecommerce.",
    rows: [
      {
        id: "financial-professional",
        sector: "Financial and professional services",
        challenge:
          "Clients check credentials and reviews before they call, and professional-body rules limit what a firm can claim.",
        approach:
          "A credibility-led site, search campaigns inside the advertising rules, and consultation booking with immediate follow-up.",
        evidenceLabel: "Credibility-Led Funnel Architecture",
        isCapabilityOnly: true,
      },
      {
        id: "technology-b2b",
        sector: "Technology and B2B",
        challenge:
          "Buyers sit on committees and sales cycles run long, so one form fill rarely equals a sale.",
        approach:
          "A product-led site, intent-based Google Ads and SEO, CRM scoring, and follow-up timed to each stage.",
        evidenceLabel: "B2B Pipeline & CRM Scoring",
        isCapabilityOnly: true,
      },
      {
        id: "dental-healthcare",
        sector: "Dental and healthcare",
        challenge:
          "Several clinics sit within a few blocks of each other, and new patients compare reviews first.",
        approach:
          "A treatment-led website, ads and Maps visibility by neighbourhood, call tracking and fast appointment follow-up.",
        evidenceLabel: "Dental clinic: 72 leads in 30 days",
        evidenceHref: "/dental-marketing-canada",
      },
      {
        id: "home-services",
        sector: "Home services and construction",
        challenge:
          "A burst pipe or a leaking roof is searched on a phone and booked with whoever answers first. Demand also swings with the Toronto seasons.",
        approach:
          "Mobile-first landing pages, Google Ads and Local Services Ads with call tracking, and missed-call text-back.",
        evidenceLabel: "Eazy Bike Repairs: 340+ calls in 30 days",
        evidenceHref: "/case-studies",
      },
      {
        id: "ecommerce-d2c",
        sector: "Ecommerce and D2C",
        challenge:
          "Canadian shoppers compare against large marketplaces, and shipping cost and duties decide the sale.",
        approach:
          "A fast Shopify or WooCommerce store in CAD, with shipping and HST handled at checkout, and ads tied to products and orders.",
        evidenceLabel: "TumbleWash: 436% ROAS, 477+ calls/mo",
        evidenceHref: "/case-studies/Tumblewash-Casestudy",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Transparent pricing in Canadian dollars separates build, media and management.",
  },
  whyBixeltek: {
    eyebrow: "PRICING STRUCTURE",
    heading: "What web development and digital marketing cost in Toronto",
    supportingStatement:
      "You pay for three separate things, and agencies often blur them together. All Bixeltek fees are quoted in CAD (+13% Ontario HST):",
    points: [
      {
        lead: "Build: a one-off project fee for the website, store or app, set by scope.",
        body: "Toronto mid-market reference (Digital Estate Media 2026): $8,000–$25,000 CAD (10–20 pages) or $25,000–$80,000 CAD (30+ pages with CMS).",
      },
      {
        lead: "Media: the budget you pay Google or Meta directly in Canadian dollars.",
        body: "Paid directly to the ad platforms so your media spend is never marked up or hidden.",
      },
      {
        lead: "Management: the monthly fee for running ads, SEO and reporting.",
        body: "Toronto agency reference: $1,500–$3,000/mo (starter Google Ads), $3,000–$6,000/mo (growth), $2,000–$8,000/mo (SEO) — flat monthly fee preferred over % of spend.",
      },
      {
        lead: "Growth audit & Automation setup.",
        body: "We find where inquiries leak and what fixing it is worth, and price CASL-compliant CRM and text follow-up as a project or folded into the monthly fee.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  thinking: {
    eyebrow: "HOW WE ENGAGE",
    heading: "Our quote follows the scope of the work, not a standard package",
    paragraphs: [
      "We structure engagements in four clear parts: a Growth Audit to locate where inquiries leak, a fixed-scope Build Project in CAD for your AODA-ready site, store or app, Monthly Management as a flat monthly fee with a short minimum term, and Automation Setup for CASL-compliant CRM and text follow-up.",
    ],
    image: automationImg,
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  localRelevance: {
    eyebrow: "AREAS WE SERVE",
    heading: "Where we work across Toronto and the GTA",
    paragraphs: [
      "We work with businesses across Toronto and the Greater Toronto Area. Our delivery team is in Hyderabad and works Toronto hours, with video calls at times that suit you. Local results change from one neighbourhood to the next, so we build campaigns and landing pages around where your customers actually are: Downtown Core (Financial District, King West, Queen West, Entertainment District, Yorkville), Midtown & Central (Yonge-Eglinton, Davisville, Forest Hill, Leaside), North York (North York Centre, Willowdale, Don Mills, Bayview Village), Etobicoke & West (Islington-City Centre, Mimico, Humber Bay, The Junction, Roncesvalles), Scarborough (Scarborough Town Centre, Agincourt, Malvern, Kennedy), and East End (Leslieville, The Danforth, Riverdale, East York, Gerrard India Bazaar).",
      "Outside the city? We also work across the GTA (Mississauga, Brampton, Markham, Vaughan) as well as Vancouver, Hyderabad, Eastern Province and Riyadh.",
    ],
    office: {
      label: "Delivery Model & Head Office",
      address:
        "Head Office: 3rd Floor, Nahid Plaza, Toli Chowki, Hyderabad, India · Delivery team works Toronto hours (Eastern Time)",
    },
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Here are the 10 questions Toronto businesses ask before choosing an agency.",
    image: torontoHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading:
      "Choosing a digital marketing agency in Toronto: your questions answered",
    items: [
      {
        question: "Why hire a team based in Hyderabad for a Toronto business?",
        answer:
          "You get one plan and one report from a team that works Toronto hours: calls in your morning, written updates before your day starts. We say plainly where the team sits. If you want to meet in person first, tell us and we will say what is possible.",
      },
      {
        question:
          "How much does web development and digital marketing cost in Toronto?",
        answer:
          "Three costs apply: a one-off build fee set by scope, the media you pay Google or Meta, and a monthly management fee. All are quoted in Canadian dollars, plus 13% Ontario HST on our fees. The pricing section shows what Toronto agencies typically charge.",
      },
      {
        question: "Can you reach Toronto's multilingual customers?",
        answer:
          "Yes. People here search in many languages, and a translated page is rarely as persuasive as one written for the community. We build language-specific pages and ads for the audiences you serve and use native reviewers where needed.",
      },
      {
        question: "Will my website meet Ontario's accessibility rules?",
        answer:
          "Under the AODA, Ontario businesses with 50 or more employees must meet WCAG 2.0 Level AA on public websites, and many smaller firms build to it anyway. We build to WCAG 2.1 AA, test before launch and list fixes for existing sites.",
      },
      {
        question:
          "Can you text and email my leads under Canada's anti-spam law?",
        answer:
          "Yes. CASL requires consent before commercial messages by email or text, plus clear identification and an unsubscribe option. We build consent capture and opt-out into every form and follow-up flow.",
      },
      {
        question: "Should I start with Google Ads or SEO in Toronto?",
        answer:
          "Toronto auctions are competitive, so a fast, well-matched landing page matters before any ad budget. Google Ads can bring inquiries within weeks if the site converts; SEO builds over months. Many businesses run both, and trades may also qualify for Local Services Ads.",
      },
      {
        question: "Do I need a new website, or can you fix what I have?",
        answer:
          "Often we can fix what you have. We audit the site, the ad account and the follow-up first. If the site is sound we change the weak points; if it is holding growth back, we say so and explain what to rebuild and why.",
      },
      {
        question: "How do you handle calls and messages?",
        answer:
          "We set up tracked phone numbers, form tracking and text follow-up before ads go live, so each inquiry traces back to its source. Many Toronto customers phone or text first; where your customers prefer WhatsApp, we set that up too.",
      },
      {
        question: "Do you work outside the city of Toronto?",
        answer:
          "Yes. We work with businesses across the GTA, including Mississauga, Brampton, Markham and Vaughan. Each area has different competitors and customers, so campaigns and pages are built for where your customers are.",
      },
      {
        question: "What happens when I get in touch?",
        answer:
          "We reply within one business day. A short video call, at a time that suits Toronto, covers your offer, customers and what you have tried. Then you receive a growth audit that ranks what to fix first, even if some of it is work you can do without us.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "BOOK A GROWTH AUDIT",
    heading: "Paying for traffic that never becomes a customer? Start here.",
    body: "Tell us what you sell, who buys it and what you have tried. We will look at your website, your ads and what happens when someone calls or fills in a form, then tell you honestly where we would start.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
};
