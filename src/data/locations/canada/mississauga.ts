import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import mississaugaHeroImg from "@/assets/Google-Ads-Mississauga.avif";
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

export const mississaugaCityData: CityPageData = {
  slug: {
    country: "canada",
    city: "mississauga",
  },
  countryName: "Canada",
  cityName: "Mississauga",
  visualProfile: {
    heroDiagnosticTitle: "Mississauga Funnel Diagnostic",
    heroDiagnosticSubtitle: "Build · Advertise · Convert · Capture",
    accentTone: "indigo",
  },
  seo: {
    title: "Digital Marketing Agency in Mississauga | Bixeltek",
    description:
      "Want more calls from your part of Mississauga? We design your website, run your ads and help you follow up every lead.",
    canonicalUrl: "https://bixeltek.com/mississauga",
    breadcrumbLabel: "Mississauga",
  },
  hero: {
    eyebrow: "PORT CREDIT TO MALTON · WEBSITES, ADS AND FOLLOW-UP",
    h1: "Your Digital Marketing Agency for Mississauga Growth",
    supportingStatement:
      "You serve Mississauga. Let's make sure it finds you.",
    body: "Your next customer might search from a condo near Square One, a plant near Pearson or a kitchen table in Erin Mills. We build your website, put your ads in front of the right postal codes and help you answer while you are still on their mind.",
    primaryCta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
    secondaryCta: {
      label: "What We Do",
      kind: "scroll",
      href: "#mississauga2-services",
    },
    recognitionLines: [
      "Toronto or Brampton competitors bidding for your Mississauga postal codes?",
      "Missing from Google Maps when local buyers search nearby?",
      "Leads sitting too long before someone on your team answers?",
    ],
    visualAlt:
      "Bixeltek Mississauga digital marketing and web design overview",
    backgroundImage: mississaugaHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "You get one team for your site, ads and follow-up.",
    body: "We are a Google Partner agency helping Mississauga businesses get chosen in their own part of the city — even when bigger Toronto competitors are bidding for the same people.",
    cta: {
      label: "See Our Results",
      kind: "scroll",
      href: "#mississauga2-proof",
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
    eyebrow: "LOCAL COMPETITION",
    heading: "You are not just competing on your own street",
    intro:
      "When someone near you searches, you may be up against the shop next door, a chain at the mall and a Toronto or Brampton company that targets your city. Spending more is one answer. We would rather help you be clearer about where you work, what you do and why someone should call you.",
    listIntro: "Here is how we do that with you:",
    situations: [
      {
        step: "01",
        stage: "Build",
        description:
          "We give each of your main services a page that answers what your buyer is asking.",
      },
      {
        step: "02",
        stage: "Advertise",
        description:
          "We focus your budget on the areas and postal codes you can actually serve.",
      },
      {
        step: "03",
        stage: "Convert",
        description:
          "We show you which searches turn into calls, bookings and quote requests.",
      },
      {
        step: "04",
        stage: "Capture",
        description:
          "We help you follow up quickly, with CASL consent handled properly.",
      },
    ],
    consequenceBody:
      "You may also serve people who are more comfortable in Urdu, Arabic or another language. If you can serve them in that language, we can test ads and pages for them. If you cannot yet, we will not promise it on your behalf.",
    diagnosticQuestion:
      "Pick the goal that sounds like you, and we will start there.",
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
    bridgeLine:
      "See how we connect your website, postal-code ads and follow-up under one team.",
  },
  approach: {
    eyebrow: "OUR APPROACH",
    heading: "Build. Advertise. Convert. Capture.",
    supportingStatement:
      "From Port Credit and Erin Mills to Malton and Airport Corporate Centre — we align your site, local targeting and lead follow-up.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Web Design, Online Stores & Apps",
        summary:
          "Service and booking sites designed to read well on a phone, Shopify stores with shipping/tax setup, and focused customer or field-team apps.",
        ctaLabel: "Explore Web Design",
        href: "/web-design-services",
      },
      {
        id: "grow",
        label: "GROW · ADVERTISE & CONVERT",
        title: "Google Ads, Social Ads, Local SEO & CRO",
        summary:
          "Radius and postal-code Google Ads, Facebook/Instagram offer testing, Google Business Profile/Maps SEO, and call/form attribution.",
        ctaLabel: "Explore Google Ads",
        href: "/services/google-ads",
      },
      {
        id: "automate",
        label: "AUTOMATE · CAPTURE",
        title: "Consent-Aware Follow-Up & CRM",
        summary:
          "Route each enquiry to the right person on your team with automatic reminders, built around Canada's anti-spam law (CASL).",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Common Mississauga bottlenecks — and how we fix them",
    matrixIntro:
      "We focus your budget on the neighbourhoods and services that actually drive your revenue.",
    matrixRows: [
      {
        problem: "Toronto or Brampton agencies bidding on your Mississauga terms",
        whatChanges:
          "Radius and postal-code targeting paired with dedicated Mississauga service pages.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Missing from Google Maps or unable to tell which ads drive calls",
        whatChanges:
          "Google Business Profile optimisation plus call and form source tracking.",
        capabilities: ["Grow"],
      },
      {
        problem: "Leads sitting too long before your team calls back",
        whatChanges:
          "Automated routing to the right team member with CASL-aware follow-up reminders.",
        capabilities: ["Automate"],
      },
    ],
    closingLine:
      "Pick the sentence that sounds like you, and we will start there.",
    bridgeLine:
      "Here are the eight ways we take work off your plate in Mississauga.",
  },
  services: {
    anchorId: "mississauga2-services-list",
    eyebrow: "SERVICES",
    heading: "What can we take off your plate?",
    supportingStatement:
      "Eight services in build-to-capture order — built around the exact goals Mississauga businesses bring us.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web design",
        problemAddressed: "\"I need a site I'm proud to send people to\"",
        whenYouNeedIt: "Your current site looks outdated or reads poorly on mobile",
        whatWeDo:
          "We plan your pages around your services, then design them to read well on a phone (with AODA accessibility in mind).",
        whatItShouldImprove: "Phone readability and enquiry rate",
        ctaLabel: "Your new website",
        href: "/web-design-services",
      },
      {
        id: "online-stores",
        pillar: "BUILD",
        name: "Online stores",
        problemAddressed: "\"I want to sell beyond my storefront\"",
        whenYouNeedIt: "You are ready to sell online across Canada",
        whatWeDo:
          "We set up your catalogue, checkout, shipping zones and sales tax settings for you to verify.",
        whatItShouldImprove: "Online checkout completion",
        ctaLabel: "Sell online",
        href: "/services/ecommerce-development",
      },
      {
        id: "apps",
        pillar: "BUILD",
        name: "Apps",
        problemAddressed: "\"My team or clients need something in their pocket\"",
        whenYouNeedIt: "You need a customer or field-team mobile app",
        whatWeDo:
          "We build your iOS, Android or cross-platform app around one clear task.",
        whatItShouldImprove: "Customer retention and team speed",
        ctaLabel: "Build your app",
        href: "/canada/mississauga/mobile-app-development",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads",
        problemAddressed: "\"I need enquiries soon\"",
        whenYouNeedIt: "You want calls from specific Mississauga postal codes",
        whatWeDo:
          "We target your service radius and cut searches that waste your money.",
        whatItShouldImprove: "Qualified local calls and cost per lead",
        ctaLabel: "Show up in search",
        href: "/services/google-ads",
      },
      {
        id: "social-ads",
        pillar: "GROW",
        name: "Social ads",
        problemAddressed: "\"People should notice us before they need us\"",
        whenYouNeedIt: "You want local awareness and lead testing on Meta",
        whatWeDo:
          "We test your offers and visuals on Facebook and Instagram.",
        whatItShouldImprove: "Local reach and lead volume",
        ctaLabel: "Reach people nearby",
        href: "/canada/mississauga/meta-ads",
      },
      {
        id: "local-seo",
        pillar: "GROW",
        name: "Local SEO",
        problemAddressed: "\"We're missing from Maps\"",
        whenYouNeedIt: "Competitors outrank you in Port Credit, Erin Mills or Square One",
        whatWeDo:
          "We improve your Business Profile, local pages and listings.",
        whatItShouldImprove: "Google Maps visibility and organic calls",
        ctaLabel: "Get found on Maps",
        href: "/local-seo",
      },
      {
        id: "tracking-cro",
        pillar: "GROW",
        name: "Tracking and CRO",
        problemAddressed: "\"I can't tell what's working\"",
        whenYouNeedIt: "You do not know which campaigns produce calls or bookings",
        whatWeDo:
          "We connect your calls and forms to their sources, then test your pages.",
        whatItShouldImprove: "Attribution clarity and page conversion",
        ctaLabel: "See what works",
        href: "/analytics-and-cro-services",
      },
      {
        id: "follow-up",
        pillar: "AUTOMATE",
        name: "Follow-up",
        problemAddressed: "\"Leads sit too long\"",
        whenYouNeedIt: "Enquiries wait too long for a call or text back",
        whatWeDo:
          "We route each enquiry to the right person on your team and remind them, with CASL consent built in.",
        whatItShouldImprove: "Response speed and booked jobs",
        ctaLabel: "Answer every lead",
        href: "/services/automation",
      },
    ],
    ctaPrompt: "Pick the sentence that sounds like you, and we will start there.",
    cta: { label: "Get my Mississauga audit", kind: "modal" },
    bridgeLine:
      "See how we adapt for Mississauga's dental, life sciences, logistics and home service businesses.",
  },
  serviceShowcase: {
    id: "mississauga2-services",
    eyebrow: "CORE SERVICES",
    heading: "What can we take off your plate in Mississauga?",
    headingAccent: "Mississauga",
    description:
      "Eight capabilities in build-to-capture order — web design, Shopify stores, apps, radius Google Ads, social ads, Local SEO, tracking/CRO and CASL-aware follow-up.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Get my Mississauga audit", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Service & Booking Sites",
        title: "Web design",
        description:
          "We plan your pages around your services, then design them to read well on a phone.",
        image: webDesignImg,
        imageAlt: "Web design in Mississauga",
        href: "/web-design-services",
        ctaLabel: "Your new website",
      },
      {
        id: "online-stores",
        tag: "BUILD",
        meta: "Shopify, Shipping & Tax",
        title: "Online stores",
        description:
          "We set up your catalogue, checkout, shipping zones and sales tax settings for you to verify.",
        image: ecomImg,
        imageAlt: "Ecommerce development in Mississauga",
        href: "/services/ecommerce-development",
        ctaLabel: "Sell online",
      },
      {
        id: "apps",
        tag: "BUILD",
        meta: "Customer & Field-Team Apps",
        title: "Apps",
        description:
          "We build your iOS, Android or cross-platform app around one clear task.",
        image: mobileAppImg,
        imageAlt: "App development in Mississauga",
        href: "/canada/mississauga/mobile-app-development",
        ctaLabel: "Build your app",
      },
      {
        id: "google-ads",
        tag: "ADVERTISE",
        meta: "Radius & Postal-Code Targeting",
        title: "Google Ads",
        description:
          "We target your service radius and cut searches that waste your money.",
        image: googleAdsImg,
        imageAlt: "Google Ads management in Mississauga",
        href: "/services/google-ads",
        ctaLabel: "Show up in search",
      },
      {
        id: "social-ads",
        tag: "ADVERTISE",
        meta: "Facebook & Instagram",
        title: "Social ads",
        description:
          "We test your offers and visuals on Facebook and Instagram.",
        image: metaAdsImg,
        imageAlt: "Social ads in Mississauga",
        href: "/canada/mississauga/meta-ads",
        ctaLabel: "Reach people nearby",
      },
      {
        id: "local-seo",
        tag: "ADVERTISE",
        meta: "Google Business Profile & Maps",
        title: "Local SEO",
        description:
          "We improve your Business Profile, local pages and listings.",
        image: seoImg,
        imageAlt: "Local SEO in Mississauga",
        href: "/local-seo",
        ctaLabel: "Get found on Maps",
      },
      {
        id: "tracking-cro",
        tag: "CONVERT",
        meta: "Calls, Forms & Bookings",
        title: "Tracking and CRO",
        description:
          "We connect your calls and forms to their sources, then test your pages.",
        image: processAnalyticsImg,
        imageAlt: "Conversion tracking and CRO in Mississauga",
        href: "/analytics-and-cro-services",
        ctaLabel: "See what works",
      },
      {
        id: "follow-up",
        tag: "CAPTURE",
        meta: "CASL-Aware CRM Follow-Up",
        title: "Follow-up",
        description:
          "We route each enquiry to the right person on your team and remind them.",
        image: automationImg,
        imageAlt: "CRM automation in Mississauga",
        href: "/services/automation",
        ctaLabel: "Answer every lead",
      },
    ],
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "What happens after you say hello",
    supportingStatement:
      "Our Hyderabad office is 10.5 hours ahead of you in winter and 9.5 in summer. We meet you at your confirmed Eastern Time window.",
    stages: [
      {
        number: "01",
        title: "You tell us your goal",
        whatHappens: "We ask what a good month looks like for you.",
        whatToExpect: "You get a short written brief to correct.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "We check your local picture",
        whatHappens:
          "We review your searches, competitors, Maps listing and site.",
        whatToExpect: "You get our findings in plain English.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "You choose the first fix",
        whatHappens: "We recommend an order.",
        whatToExpect: "You approve the scope and budget.",
        image: processWebImg,
      },
      {
        number: "04",
        title: "We build and launch",
        whatHappens:
          "We build your pages, campaigns and tracking cleanly before going live.",
        whatToExpect:
          "You review your pages and ads before anyone else sees them.",
        image: processAnalyticsImg,
      },
      {
        number: "05",
        title: "We improve it together",
        whatHappens:
          "We refine keywords, pages and follow-up based on real enquiry quality.",
        whatToExpect:
          "You get a monthly report on calls, enquiries and cost per lead.",
        image: processDashboardImg,
      },
    ],
    cta: { label: "Get my Mississauga audit", kind: "modal" },
    bridgeLine:
      "See what we have done, and where.",
  },
  proof: {
    eyebrow: "PROOF SECTION",
    heading: "See what we have done, and where",
    supportingStatement:
      "We earned these results in India, not Mississauga. They show you how we work; they do not forecast what you will get.",
    caseStudies: [
      {
        id: "eazy-bike-repairs",
        title: "Eazy Bike Repairs: 340+ phone calls in 30 days",
        client: "Eazy Bike Repairs",
        locationLabel: "India · Urgent Local Jobs",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "Easy to call", label: "If you take urgent jobs" },
          { value: "Tracked", label: "Call attribution" },
        ],
        challenge: "Suspended ad account and wasted spend.",
        whatChanged:
          "We restored it, rebuilt campaigns and set up tracking — if you take urgent jobs, we make calls easy to make and count.",
        measuredOutcome: "340+ phone calls in 30 days.",
        whyItMatters:
          "For trades and urgent local jobs, making calls easy to place and track changes ROI.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs campaign results",
      },
      {
        id: "tumblewash",
        title: "TumbleWash: monthly calls up from 170 to 477+",
        client: "TumbleWash",
        locationLabel: "India · Local Services",
        isLocalCity: false,
        headlineMetric: "477+",
        headlineMetricLabel: "Monthly calls (up from 170, Aug–Nov 2024)",
        secondaryMetrics: [
          { value: "436%", label: "Reported ROAS" },
          { value: "Budget check", label: "Before scaling spend" },
        ],
        challenge: "Unqualified leads.",
        whatChanged:
          "We rebuilt keywords, ads and the landing page — before you raise your budget, we check what it buys.",
        measuredOutcome: "Monthly calls up from 170 to 477+ (Aug–Nov 2024).",
        whyItMatters:
          "Fixing keyword intent and landing pages first ensures extra ad budget buys real calls.",
        ctaLabel: "Read TumbleWash Case Study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: tumblewashImg,
        imageAlt: "TumbleWash Google Ads and landing page results",
      },
      {
        id: "dental-clinic",
        title: "Dental clinic: 72 new patient leads in 30 days",
        client: "Dental clinic",
        locationLabel: "India · Healthcare",
        isLocalCity: false,
        headlineMetric: "72",
        headlineMetricLabel: "New patient leads in 30 days (Mar–Apr 2025)",
        secondaryMetrics: [
          { value: "Dedicated page", label: "Search-to-page match" },
          { value: "Ontario rules", label: "RCDSO-compliant copy" },
        ],
        challenge: "It wanted more treatment enquiries.",
        whatChanged:
          "We ran search ads to a dedicated page and tracked conversions — we can apply the method within Ontario's advertising rules.",
        measuredOutcome: "72 new patient leads in 30 days (Mar–Apr 2025).",
        whyItMatters:
          "Factual, treatment-focused landing pages convert high-intent dental searches without relying on testimonials.",
        ctaLabel: "Explore Case Studies",
        href: "/case-studies",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads reporting dashboard",
      },
    ],
    cta: {
      label: "Explore all case studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Tell us what you do in Mississauga — we will map how you win customers.",
  },
  industries: {
    eyebrow: "INDUSTRIES",
    heading: "Tell us what you do in Mississauga",
    supportingStatement:
      "Is your sector missing? Tell us how you win a customer today, and we will map it with you.",
    rows: [
      {
        id: "dental-clinic",
        sector: "A dental clinic",
        challenge:
          "You need new patients, but Ontario limits what your ads can say.",
        approach:
          "We write factual service pages with your general or specialist status, and leave out testimonials, superlatives and giveaways (RCDSO compliant).",
        evidenceLabel: "Dental clinic method (Ontario-adapted)",
        evidenceHref: "/dental-marketing-canada",
      },
      {
        id: "life-sciences-manufacturing",
        sector: "A life sciences or manufacturing firm",
        challenge:
          "Your buyer researches carefully and rarely decides alone.",
        approach:
          "We turn your capabilities and certifications into clear pages, search campaigns and quote forms.",
        evidenceLabel: "Industrial & B2B Quote Funnels",
        isCapabilityOnly: true,
      },
      {
        id: "logistics-airport",
        sector: "A logistics or airport-area business",
        challenge: "You sell to operations teams, not passers-by.",
        approach:
          "We target your lanes, services and capacity, and filter out job seekers and parcel-tracking searches.",
        evidenceLabel: "Airport & Logistics B2B Targeting",
        isCapabilityOnly: true,
      },
      {
        id: "home-service",
        sector: "A home service company",
        challenge: "Your customer wants help today.",
        approach:
          "We run call-focused ads in the areas your crews can reach.",
        evidenceLabel: "Eazy Bike Repairs: 340+ calls in 30 days",
        evidenceHref: "/case-studies",
      },
    ],
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
    bridgeLine:
      "Clear budgeting in Canadian dollars separates build, ad spend and monthly management.",
  },
  whyBixeltek: {
    eyebrow: "PRICING & BUDGETING",
    heading: "What should you budget?",
    supportingStatement:
      "You will usually have three costs: your one-time website or app build, the ad money you pay Google or Meta, and your monthly management fee. Ask any agency, including us, to quote them separately and in Canadian dollars:",
    points: [
      {
        lead: "Your audit: scoped upfront to pinpoint where enquiries leak.",
        body: "We check your searches, competitors, Maps listing and site before recommending what to build.",
      },
      {
        lead: "Your build: fixed quote in CAD based on scope.",
        body: "Agreed upfront before work starts — whether a service site, Shopify store or focused mobile app.",
      },
      {
        lead: "Your monthly management: separated from ad spend.",
        body: "For comparison, one third-party Canadian guide puts 2026 PPC management at about C$700 to C$14,000+ a month before ad spend (that range is wide and is not our price).",
      },
      {
        lead: "Your ad spend & taxes: paid transparently.",
        body: "Media goes directly to Google or Meta, with GST/HST treatment confirmed clearly on your quote.",
      },
    ],
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
  },
  thinking: {
    eyebrow: "REMOTE PARTNERSHIP",
    heading: "Clarity over bloated retainers",
    paragraphs: [
      "We are based in Hyderabad and work with Mississauga businesses remotely by video and phone, with clear response times agreed before we start. Whether you serve Port Credit, Streetsville, Erin Mills or Airport Corporate Centre, we quote build, media and management separately in Canadian dollars.",
    ],
    image: automationImg,
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
  },
  localRelevance: {
    eyebrow: "AREAS WE SERVE",
    heading: "Where do you want your next customer to come from?",
    paragraphs: [
      "We are based in Hyderabad and work with you remotely. You choose the areas that matter, and we plan your targeting around them: Central (City Centre, Cooksville), Lakeshore (Port Credit, Clarkson, Lakeview), West & North-West (Erin Mills, Streetsville, Meadowvale), and Airport & Employment Lands (Malton, Airport Corporate Centre, Heartland area).",
      "We also work with businesses across Toronto, Vancouver, Hyderabad, Riyadh, Jeddah and Eastern Province.",
    ],
    office: {
      label: "Delivery Model",
      address:
        "Hyderabad Head Office (IST) · Remote video & phone support in your confirmed Eastern Time window",
    },
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
    bridgeLine:
      "Here are the 8 questions Mississauga business owners ask us most often.",
    image: mississaugaHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions you might ask us",
    items: [
      {
        question: "Do you have an office in Mississauga?",
        answer:
          "No, we work from Hyderabad. You meet us by video and phone, and we agree on response times before we start.",
      },
      {
        question: "Can you target only my part of the city?",
        answer:
          "Yes. We can target a radius or selected areas. Ad platforms estimate location, so we also review where your enquiries really come from.",
      },
      {
        question:
          "I already rank in Toronto searches. Do I need a Mississauga page?",
        answer:
          "If you serve people here, a useful local page can help. It needs real details about your work, not your Toronto page with a new city name.",
      },
      {
        question:
          "I run a dental practice. Can you put patient reviews on my website?",
        answer:
          "No. RCDSO guidance bars testimonials in Ontario dental advertising. We focus your pages on clear, factual information.",
      },
      {
        question: "Can you email or text my leads automatically?",
        answer:
          "We can set it up with you around Canada's anti-spam law (CASL): consent, your identity and a way to unsubscribe. Please have your adviser approve the wording.",
      },
      {
        question: "Will my website be accessible?",
        answer:
          "We design with accessibility in mind. Ontario's AODA sets website duties for some organizations, including many with 50 or more employees, so tell us your size early.",
      },
      {
        question: "How soon will I see enquiries?",
        answer:
          "Your ads can bring traffic soon after launch, while SEO usually takes months. We cannot guarantee either result.",
      },
      {
        question: "Who owns my website and ad account?",
        answer:
          "We recommend you own your website, domain and ad accounts directly, and we confirm ownership and handover terms clearly upfront.",
      },
    ],
    cta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "GET MY MISSISSAUGA AUDIT",
    heading: "Which part of your growth feels stuck?",
    body: "Tell us what you sell and where you want more of it. We will look at your current setup and suggest your first step.",
    primaryCta: {
      label: "Get my Mississauga audit",
      kind: "modal",
    },
  },
};
