import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import vancouverHeroImg from "@/assets/vancouver-1.jpg";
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

export const vancouverCityData: CityPageData = {
  slug: {
    country: "canada",
    city: "vancouver",
  },
  countryName: "Canada",
  cityName: "Vancouver",
  visualProfile: {
    heroDiagnosticTitle: "Click-to-Customer Diagnostic",
    heroDiagnosticSubtitle: "Build · Advertise · Convert · Capture",
    accentTone: "indigo",
  },
  seo: {
    title: "Web Development & Digital Marketing in Vancouver | Bixeltek",
    description:
      "Google Partner web development and digital marketing company in Vancouver. We build the site, run the ads, then convert and capture every inquiry.",
    canonicalUrl: "https://bixeltek.com/vancouver",
    breadcrumbLabel: "Vancouver",
  },
  hero: {
    eyebrow: "BUILD · ADVERTISE · CONVERT · CAPTURE · VANCOUVER, CANADA",
    h1: "Web Development and Digital Marketing Company in Vancouver",
    supportingStatement:
      "Your campaigns keep improving overnight. We build the site, run the ads and leave a clear report waiting when your day starts.",
    body: "We are a Google Partner team of web developers, app developers and ad specialists. We build your website or app, bring in qualified traffic through Google Ads, Meta Ads and SEO, then track and follow up every call, form and text. Our working day runs while yours is off, so fixes and reports are ready each morning, and we book calls for your early hours. One plan, one team, no finger-pointing between vendors.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Services",
      kind: "scroll",
      href: "#vancouver2-services",
    },
    recognitionLines: [
      "A studio builds the site, an agency runs ads, nobody owns the phone or CRM?",
      "An inquiry at 7 p.m. sitting unanswered until Monday morning?",
      "High-cost Vancouver clicks without multilingual or cross-border tracking?",
    ],
    visualAlt:
      "Bixeltek Vancouver web development and digital marketing overview",
    backgroundImage: vancouverHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "One team from the first click to the signed customer.",
    body: "Google Partner agency delivering web development, digital marketing and lead capture overnight Pacific time, quoted in Canadian dollars.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#vancouver2-proof",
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
    heading: "One team from the first click to the signed customer",
    intro:
      "We are a digital marketing agency for Vancouver businesses that also builds the website or app your ads send people to. Most businesses split the work: a studio builds the site, an agency runs the ads, and someone else owns the phone and the CRM. When a result disappoints, each of them can point at another. The inquiry that arrived at 7 p.m. and got no reply until Monday belongs to nobody.",
    listIntro: "We run the whole path across four connected stages:",
    situations: [
      {
        step: "01",
        stage: "Build",
        description:
          "Websites, ecommerce stores, landing pages and mobile apps designed to turn a visit into an inquiry, in the languages your customers use.",
      },
      {
        step: "02",
        stage: "Advertise",
        description:
          "Google Ads, Meta Ads and SEO that reach people in the right neighbourhood, in the right language, when they are ready to act.",
      },
      {
        step: "03",
        stage: "Convert",
        description:
          "Call, form and text tracking plus landing page tests, so you know which ad produced which inquiry.",
      },
      {
        step: "04",
        stage: "Capture",
        description:
          "CRM routing and follow-up by phone, text, email and, where your customers use it, WeChat or WhatsApp, with CASL consent built in and outcomes fed back to your ad account.",
      },
    ],
    consequenceBody:
      "Vancouver has its own pressures. Professional and technical services, health care and retail account for about 40% of local jobs, and 41% of employed residents were born outside Canada (2021). Your buyers search in more than one language, compare you against well-reviewed neighbours, and often buy across the border or across the Pacific.",
    diagnosticQuestion:
      "Already have a site you like? Keep it. We start with whichever stage is losing you the most inquiries, even if that is only the phone.",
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
      "We connect multilingual web engineering, Metro Vancouver search and social campaigns, clean conversion tracking and CASL/BC PIPA-aware CRM follow-up.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Websites, Cross-Border Stores & Apps",
        summary:
          "Fast, accessible sites in the languages your customers search in, CAD/USD cross-border Shopify & WooCommerce stores, and BC PIPA-ready apps.",
        ctaLabel: "Explore Web Design",
        href: "/web-design-services",
      },
      {
        id: "grow",
        label: "GROW · ADVERTISE & CONVERT",
        title: "Google Ads, Meta Ads, SEO & CRO",
        summary:
          "Campaigns for high-cost Vancouver clicks, neighbourhood & Chinese/Punjabi SEO, and call/form/text conversion tracking.",
        ctaLabel: "Explore Google Ads & SEO",
        href: "/services/google-ads",
      },
      {
        id: "automate",
        label: "AUTOMATE · CAPTURE",
        title: "CRM & Messaging Automation",
        summary:
          "Missed-call text-back, lead routing and follow-up by text, email, WeChat or WhatsApp with CASL consent built into every flow.",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Where Vancouver inquiries go missing — and what changes",
    matrixIntro:
      "Spending on ads and not sure where the inquiries go? We follow one from click to reply.",
    matrixRows: [
      {
        problem: "Expensive Vancouver healthcare or trade clicks hitting generic pages",
        whatChanges:
          "Fast mobile landing pages matched to each ad, with clear local proof and click-to-call.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Multilingual or cross-border buyers dropping off at checkout or forms",
        whatChanges:
          "Language-specific pages, CAD/USD pricing and clean call/form/text conversion tracking.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Evening or weekend inquiries left unanswered until Monday",
        whatChanges:
          "Missed-call text-back and CASL-compliant CRM routing that replies within minutes.",
        capabilities: ["Automate"],
      },
    ],
    closingLine:
      "Spending on ads and not sure where the inquiries go? Book a growth audit and we will follow one from click to reply.",
    bridgeLine:
      "Here are the eight services we connect for Vancouver businesses.",
  },
  services: {
    anchorId: "vancouver2-services-list",
    eyebrow: "SERVICES",
    heading: "Web development and digital marketing services for Vancouver businesses",
    supportingStatement:
      "Eight services in build-to-capture order — each answering a specific Vancouver market condition.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web design and development",
        problemAddressed: "Slow mobile sites missing multilingual Vancouver searchers",
        whenYouNeedIt: "You need an accessible, fast site in your customers' languages",
        whatWeDo:
          "Fast, accessible sites on WordPress, headless CMS or custom builds, written for the languages your customers search in and quick on a phone.",
        whatItShouldImprove: "Visit-to-inquiry conversion rate",
        ctaLabel: "Web design and development",
        href: "/web-design-services",
      },
      {
        id: "ecommerce",
        pillar: "BUILD",
        name: "Ecommerce development",
        problemAddressed: "Cross-border checkout friction between CAD and USD",
        whenYouNeedIt: "Your brand sells to both Canada and the US",
        whatWeDo:
          "Shopify and WooCommerce stores that sell across the border, with CAD and USD pricing, duties and shipping worked out at checkout.",
        whatItShouldImprove: "Cross-border checkout completion",
        ctaLabel: "Ecommerce development",
        href: "/services/ecommerce-development",
      },
      {
        id: "mobile-apps",
        pillar: "BUILD",
        name: "Mobile app development",
        problemAddressed: "Disconnected booking or service apps outside BC privacy rules",
        whenYouNeedIt: "Tourism, health or service teams need a custom mobile app",
        whatWeDo:
          "iOS, Android and cross-platform apps for tourism, health and service businesses, built to BC privacy rules.",
        whatItShouldImprove: "Customer retention and operational speed",
        ctaLabel: "Mobile app development",
        href: "/canada/vancouver/mobile-app-development",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads management",
        problemAddressed: "High-cost Vancouver clicks wasted on broad targeting",
        whenYouNeedIt: "You want immediate inquiries from ready-to-act searchers",
        whatWeDo:
          "Search campaigns for expensive Vancouver clicks, with call tracking and pages that match each ad, so your budget reaches people ready to enquire.",
        whatItShouldImprove: "Qualified calls and cost per inquiry",
        ctaLabel: "Google Ads management",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads management",
        problemAddressed: "Broad social ads missing Metro Vancouver communities",
        whenYouNeedIt: "You want lifestyle, outdoor or local demand across Metro Vancouver",
        whatWeDo:
          "Facebook and Instagram campaigns for lifestyle, outdoor and local brands, aimed by neighbourhood and by language across Metro Vancouver.",
        whatItShouldImprove: "Cost per qualified lead and ROAS",
        ctaLabel: "Meta Ads management",
        href: "/canada/vancouver/meta-ads",
      },
      {
        id: "seo",
        pillar: "GROW",
        name: "SEO services",
        problemAddressed: "Missing map-pack visibility in English and community languages",
        whenYouNeedIt: "You want compounding neighbourhood and multilingual search",
        whatWeDo:
          "Map-pack and organic visibility for the neighbourhoods you serve, with Chinese-language and Punjabi-language search where your customers use them.",
        whatItShouldImprove: "Neighbourhood map rankings and organic leads",
        ctaLabel: "SEO services",
        href: "/services/seo-services",
      },
      {
        id: "cro",
        pillar: "GROW",
        name: "Conversion tracking and CRO",
        problemAddressed: "Consent banners or untracked calls breaking attribution",
        whenYouNeedIt: "You need clean data on which ads produce real inquiries",
        whatWeDo:
          "Call, form and text tracking, consent banners that keep your data clean, and landing page tests that lower your cost per inquiry.",
        whatItShouldImprove: "Attribution accuracy and landing page conversion",
        ctaLabel: "Conversion tracking and CRO",
        href: "/analytics-and-cro-services",
      },
      {
        id: "automation",
        pillar: "AUTOMATE",
        name: "CRM and messaging automation",
        problemAddressed: "Missed calls and slow follow-up across SMS, email or WeChat",
        whenYouNeedIt: "Inquiries sit too long before your team responds",
        whatWeDo:
          "Missed-call text-back, lead routing and follow-up reminders by text, email, WeChat or WhatsApp, with CASL consent in every flow.",
        whatItShouldImprove: "Speed-to-lead and booking rate",
        ctaLabel: "CRM and messaging automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt: "Spending on ads and not sure where the inquiries go?",
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "We work while you are off — written updates are waiting when you start your day.",
  },
  serviceShowcase: {
    id: "vancouver2-services",
    eyebrow: "CORE SERVICES",
    heading: "Web development and digital marketing services for Vancouver businesses",
    headingAccent: "Vancouver businesses",
    description:
      "Eight capabilities in build-to-capture order — multilingual websites, cross-border CAD/USD stores, BC-compliant apps, Google Ads, Meta Ads, neighbourhood SEO, CRO tracking and CASL messaging automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Book a growth audit", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Accessible & Multilingual",
        title: "Web design and development",
        description:
          "Fast, accessible sites on WordPress, headless CMS or custom builds, written for the languages your customers search in and quick on a phone.",
        image: webDesignImg,
        imageAlt: "Web design and development in Vancouver",
        href: "/web-design-services",
        ctaLabel: "Web design and development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "CAD, USD & Cross-Border",
        title: "Ecommerce development",
        description:
          "Shopify and WooCommerce stores that sell across the border, with CAD and USD pricing, duties and shipping worked out at checkout.",
        image: ecomImg,
        imageAlt: "Ecommerce development in Vancouver",
        href: "/services/ecommerce-development",
        ctaLabel: "Ecommerce development",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "Tourism, Health & BC PIPA",
        title: "Mobile app development",
        description:
          "iOS, Android and cross-platform apps for tourism, health and service businesses, built to BC privacy rules.",
        image: mobileAppImg,
        imageAlt: "Mobile app development in Vancouver",
        href: "/canada/vancouver/mobile-app-development",
        ctaLabel: "Mobile app development",
      },
      {
        id: "google-ads",
        tag: "ADVERTISE",
        meta: "Call Tracking & Matched Pages",
        title: "Google Ads management",
        description:
          "Search campaigns for expensive Vancouver clicks, with call tracking and pages that match each ad, so your budget reaches people ready to enquire.",
        image: googleAdsImg,
        imageAlt: "Google Ads management in Vancouver",
        href: "/services/google-ads",
        ctaLabel: "Google Ads management",
      },
      {
        id: "meta-ads",
        tag: "ADVERTISE",
        meta: "Metro Vancouver & Language",
        title: "Meta Ads management",
        description:
          "Facebook and Instagram campaigns for lifestyle, outdoor and local brands, aimed by neighbourhood and by language across Metro Vancouver.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management in Vancouver",
        href: "/canada/vancouver/meta-ads",
        ctaLabel: "Meta Ads management",
      },
      {
        id: "seo-services",
        tag: "ADVERTISE",
        meta: "Map-Pack & Multilingual SEO",
        title: "SEO services",
        description:
          "Map-pack and organic visibility for the neighbourhoods you serve, with Chinese-language and Punjabi-language search where your customers use them.",
        image: seoImg,
        imageAlt: "SEO services in Vancouver",
        href: "/services/seo-services",
        ctaLabel: "SEO services",
      },
      {
        id: "cro-tracking",
        tag: "CONVERT",
        meta: "Call, Form & Text Tracking",
        title: "Conversion tracking and CRO",
        description:
          "Call, form and text tracking, consent banners that keep your data clean, and landing page tests that lower your cost per inquiry.",
        image: processAnalyticsImg,
        imageAlt: "Conversion tracking and CRO in Vancouver",
        href: "/analytics-and-cro-services",
        ctaLabel: "Conversion tracking and CRO",
      },
      {
        id: "business-automation",
        tag: "CAPTURE",
        meta: "SMS, WeChat & CASL CRM",
        title: "CRM and messaging automation",
        description:
          "Missed-call text-back, lead routing and follow-up reminders by text, email, WeChat or WhatsApp, with CASL consent in every flow.",
        image: automationImg,
        imageAlt: "CRM and messaging automation in Vancouver",
        href: "/services/automation",
        ctaLabel: "CRM and messaging automation",
      },
    ],
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading:
      "Before we recommend anything, we find where your Vancouver inquiries go missing",
    supportingStatement:
      "We work while you are off. Calls are in your early morning, and written updates are waiting when you start.",
    stages: [
      {
        number: "01",
        title: "Understand the business",
        whatHappens:
          "We learn your offer, your customers, your neighbourhoods and the languages they search in.",
        whatToExpect:
          "You receive: a one-page summary of how an inquiry turns into revenue, which we check with you on an early-morning video call.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Investigate the bottleneck",
        whatHappens:
          "We trace the whole path overnight: the ad, the page, the tracking, the phone and the follow-up, plus your Google Business Profile and map ranking in your area.",
        whatToExpect:
          "You receive: an audit that names where inquiries are lost and what each leak costs, ready when you wake.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the priorities",
        whatHappens:
          "We rank fixes by commercial impact and account for Vancouver's seasons, such as summer tourism and the winter slowdown.",
        whatToExpect:
          "You receive: a plan that says what to fix first and what to leave alone.",
        image: processWebImg,
      },
      {
        number: "04",
        title: "Implement the solution",
        whatHappens:
          "We build the site or app, launch the campaigns, set up tracking and connect the CRM and messaging, with accessibility and consent checks before launch.",
        whatToExpect:
          "You receive: working systems, not recommendations to hand to other vendors.",
        image: processAnalyticsImg,
      },
      {
        number: "05",
        title: "Measure and improve",
        whatHappens:
          "We report on calls, inquiries and orders, not clicks, and adjust every month.",
        whatToExpect:
          "You receive: a report tied to your results, in Canadian dollars, delivered before your morning meeting.",
        image: processDashboardImg,
      },
    ],
    cta: { label: "Book a growth audit", kind: "modal" },
    bridgeLine:
      "Come with your numbers and your questions. We will do the rest.",
  },
  proof: {
    eyebrow: "PROOF SECTION",
    heading: "Results from sites we built and campaigns we ran",
    supportingStatement:
      "These results show what happened in those projects (and what carries over to Vancouver); they are not a forecast or guarantee.",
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
          { value: "Neighbourhood", label: "Vancouver application" },
        ],
        challenge:
          "A clinic in a crowded market wanted more patients for higher-value treatments such as root canals.",
        whatChanged:
          "Dedicated treatment page and tracking — directly applicable to Vancouver clinics bidding against each other by neighbourhood.",
        measuredOutcome:
          "72 new patient leads in 30 days (18 Mar–16 Apr 2025) from 36,000+ impressions.",
        whyItMatters:
          "Matched treatment pages and call tracking turn competitive local clicks into booked appointments.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads reporting dashboard",
      },
      {
        id: "eazy-bike-repairs",
        title: "Eazy Bike Repairs: 340+ phone calls in 30 days",
        client: "Eazy Bike Repairs",
        locationLabel: "Cycling & Local Services",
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
          "Rebuilt around urgent searches and tracked calls — a natural fit for a cycling city and any Vancouver service business that lives on phone inquiries.",
        measuredOutcome:
          "340+ phone calls in 30 days from 19,500+ impressions and 2,370+ website visits.",
        whyItMatters:
          "Urgent search structure plus call tracking turns wasted ad spend into steady phone inquiries.",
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
          { value: "Device bidding", label: "CRO & keyword focus" },
        ],
        challenge: "Daily ad spend producing unqualified leads.",
        whatChanged:
          "Tighter keywords, a shorter form and device-based bidding — suiting Vancouver brands that sell to both Canada and the US.",
        measuredOutcome:
          "436% reported ROAS; monthly calls up from 170 to 477+ (Aug–Nov 2024).",
        whyItMatters:
          "Tighter keywords and shorter forms convert paid demand into profitable orders and calls.",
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
      "Each sector loses inquiries in a different place. We find where yours does and fix that first.",
  },
  industries: {
    eyebrow: "INDUSTRIES",
    heading: "Industries we build and market for in Vancouver",
    supportingStatement:
      "Reflecting Vancouver's economy across tech studios, healthcare, outdoor ecommerce, trades and tourism.",
    rows: [
      {
        id: "tech-creative-studios",
        sector: "Technology and creative studios",
        challenge:
          "Software, games and VFX studios sell to international buyers over long cycles, and one form fill rarely means a deal.",
        approach:
          "A product-led site, intent-based search and SEO, CRM scoring, and follow-up timed to each stage.",
        evidenceLabel: "B2B & Studio Pipeline Architecture",
        isCapabilityOnly: true,
      },
      {
        id: "healthcare-wellness",
        sector: "Healthcare and wellness",
        challenge:
          "Dental, physio and wellness clinics sit close together, and new patients read reviews before they call.",
        approach:
          "A treatment-led site, Google Ads and Maps visibility by neighbourhood, call tracking and fast appointment follow-up.",
        evidenceLabel: "Dental clinic: 72 leads in 30 days",
        evidenceHref: "/dental-marketing-canada",
      },
      {
        id: "outdoor-lifestyle-ecom",
        sector: "Outdoor and lifestyle ecommerce",
        challenge:
          "Local brands sell to Canada and the US, so duties, shipping and currency decide whether a visit becomes an order.",
        approach:
          "A fast Shopify or WooCommerce store in CAD and USD, campaigns tied to products, and order and checkout tracking.",
        evidenceLabel: "TumbleWash: 436% ROAS, 477+ calls/mo",
        evidenceHref: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "home-services-real-estate",
        sector: "Home services and real estate",
        challenge:
          "Renovation, trades and property work are high-value jobs in an expensive market, so each lead is worth chasing fast.",
        approach:
          "Mobile-first landing pages, Google Ads with call tracking, and missed-call text-back so no quote request waits.",
        evidenceLabel: "Trades & Property Lead Capture",
        isCapabilityOnly: true,
      },
      {
        id: "tourism-local-services",
        sector: "Tourism, hospitality and local services",
        challenge:
          "Demand swings with the season and with visitors who search on their phones, often in other languages.",
        approach:
          "Seasonal campaigns, multilingual pages, Maps visibility and click-to-call.",
        evidenceLabel: "Eazy Bike Repairs: 340+ calls in 30 days",
        evidenceHref: "/case-studies",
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
    heading: "What web development and digital marketing cost in Vancouver",
    supportingStatement:
      "You pay for three separate things, and agencies often blur them together. Quoted in CAD (BC charges 5% GST on most services):",
    points: [
      {
        lead: "Build: a one-off project fee for the website, store or app, set by scope.",
        body: "Fixed scope and fixed price in Canadian dollars agreed before work starts.",
      },
      {
        lead: "Media: the budget you pay Google or Meta directly in Canadian dollars.",
        body: "Indicative Canadian market guides suggest $1,500–$3,000/month per channel in media paid directly to platforms.",
      },
      {
        lead: "Management: the monthly fee for running ads, SEO and reporting.",
        body: "Canada-wide agency guide (Codingclave 2026): $800–$2,500/mo (Starter), $2,800–$6,500/mo (Standard), $7,500–$15,000/mo (Pro), or $100–$220/hr.",
      },
      {
        lead: "Growth audit & Automation setup.",
        body: "We find where inquiries leak and what fixing it is worth, and price CASL-compliant CRM and messaging follow-up as a project or folded into the monthly fee.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  thinking: {
    eyebrow: "HOW WE ENGAGE",
    heading:
      "Tell us your budget before we send a proposal, and we will show you what it buys at each stage",
    paragraphs: [
      "We structure engagements in four clear parts: a Growth Audit to locate where inquiries leak, a fixed-scope Build Project in CAD for your site, store or app, Monthly Management with a short minimum term so you can judge results before committing longer, and Automation Setup for CASL/BC PIPA-aware CRM and messaging follow-up.",
    ],
    image: automationImg,
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  localRelevance: {
    eyebrow: "AREAS WE SERVE",
    heading: "Where we work across Vancouver and Metro Vancouver",
    paragraphs: [
      "We work with businesses across the city of Vancouver and Metro Vancouver: Downtown & Waterfront (Coal Harbour, Yaletown, Gastown, West End), Mount Pleasant & False Creek (Olympic Village, Main Street), West Side (Kitsilano, Kerrisdale, Dunbar, South Granville), East Vancouver (Commercial Drive, Strathcona, Hastings-Sunrise, Chinatown), and South Vancouver (Marpole, Oakridge, Kensington-Cedar Cottage, Victoria-Fraserview), plus North Shore, Burnaby, Richmond, Surrey and the Fraser Valley.",
      "Our delivery team is in Hyderabad, so most of our work happens overnight Pacific time and your updates are ready when you start your day. Based elsewhere in Canada? See our Toronto, Mississauga, Hyderabad, Eastern Province, Riyadh and Jeddah pages.",
    ],
    office: {
      label: "Delivery Model & Head Office",
      address:
        "Head Office: 3rd Floor, Nahid Plaza, Toli Chowki, Hyderabad, India · Overnight delivery with early-morning Pacific Time calls",
    },
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
    bridgeLine:
      "Here are the 10 questions Vancouver businesses ask before choosing an agency.",
    image: vancouverHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading:
      "Choosing a digital marketing agency in Vancouver: your questions answered",
    items: [
      {
        question: "How does a team in India work with a Vancouver business?",
        answer:
          "We work while you are off. Pacific time is 12.5 to 13.5 hours behind India, so fixes and reports are ready when you start your day, and we book calls for your early morning. We say plainly where the team sits.",
      },
      {
        question:
          "How much does web development and digital marketing cost in Vancouver?",
        answer:
          "Three costs apply: a one-off build fee set by scope, the media you pay Google or Meta, and a monthly management fee. All are quoted in Canadian dollars. The pricing section shows what Canadian agencies typically charge.",
      },
      {
        question:
          "Can you reach Vancouver's Chinese-speaking and Punjabi-speaking customers?",
        answer:
          "Yes, where your customers need it. Mandarin, Cantonese and Punjabi searchers respond to pages and ads written for them, not translated by software. We use native reviewers where needed, and can set up WeChat or WhatsApp follow-up.",
      },
      {
        question:
          "Do you handle consent and privacy rules in British Columbia?",
        answer:
          "We build to Canada's anti-spam law (CASL), which requires consent before commercial email or text, and to BC's privacy law for private organizations (PIPA). Every form and follow-up flow carries consent and an opt-out.",
      },
      {
        question:
          "Can you build a store that sells to both Canada and the US?",
        answer:
          "Yes. We build Shopify and WooCommerce stores with Canadian and US pricing, duties and shipping calculated at checkout, and ads tied to products and orders — testing and reporting both audiences separately.",
      },
      {
        question: "Should I start with Google Ads or SEO in Vancouver?",
        answer:
          "Google Ads can bring inquiries within weeks if the site converts, and click costs run high in sectors such as healthcare and trades, so the landing page matters first. SEO builds over months. Many businesses run both.",
      },
      {
        question: "How do you handle seasonal businesses?",
        answer:
          "Tourism, food and outdoor businesses swing with the calendar. We plan budgets and campaigns around your peak and quiet months, build pages that are ready before the rush, and keep tracking running year-round.",
      },
      {
        question: "Do I need a new website, or can you fix mine?",
        answer:
          "Sometimes we can fix what you have. Before we quote a rebuild, we test how fast it loads on a phone, whether each ad lands on the right page and whether calls are tracked.",
      },
      {
        question: "Do you work outside the city of Vancouver?",
        answer:
          "Yes. We work across Metro Vancouver, including Burnaby, Richmond, Surrey, the North Shore and the Tri-Cities. Campaigns and pages are built for where your customers are.",
      },
      {
        question: "What happens when I get in touch?",
        answer:
          "We reply within one business day. We start with a short video call in your early morning about your offer, your customers and past results. A written audit follows, with fixes ranked by what they are worth to you.",
      },
    ],
    cta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "BOOK A GROWTH AUDIT",
    heading: "Wondering where your Vancouver inquiries disappear? Tell us.",
    body: "Send us your website, your ad account details and a note on how inquiries reach you today. We will trace one inquiry from the ad to the reply, then tell you plainly where we would start.",
    primaryCta: {
      label: "Book a growth audit",
      kind: "modal",
    },
  },
};
