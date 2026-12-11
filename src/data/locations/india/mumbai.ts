import type { CityPageData } from "@/types/cityPage";
import mumbaiHeroImg from "@/assets/mumbai-city-hero.jpg";
import mumbaiThinkingImg from "@/assets/about-us-image-2.png";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import guerrImg from "@/assets/guerr-case-study.jpeg";
import dentalImg from "@/assets/google-ads-dentists-reporting-dashboard.webp";
import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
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

export const mumbaiCityData: CityPageData = {
  slug: {
    country: "india",
    city: "mumbai",
  },
  countryName: "India",
  cityName: "Mumbai",
  visualProfile: {
    heroDiagnosticTitle: "Trust & Conversion Diagnostic",
    heroDiagnosticSubtitle: "Where paid attention stalls before trust and action",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Mumbai | Bixeltek",
    description:
      "Digital marketing agency in Mumbai for brands that need more than clicks: ads, SEO, websites, apps and automation built to win trust and action.",
    canonicalUrl: "https://bixeltek.com/mumbai",
    breadcrumbLabel: "Mumbai",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · MUMBAI",
    h1: "Performance Marketing for Ecommerce Brands and Service Businesses in Mumbai",
    supportingStatement:
      "A shopper who taps an ad for a particular necklace expects to see that piece, its price and whether it’s available.",
    body: "When you compare proposals from a digital marketing agency in Mumbai, ask what the team would change before increasing your spend. We look at the campaign, landing page and checkout or booking form to see where a promising visit stalls.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#mumbai-services",
    },
    recognitionLines: [
      "Ad costs rising?",
      "Visitors browsing but not buying?",
      "Interested people going quiet after the first call?",
    ],
    visualAlt:
      "Mumbai financial skyline and Bandra-Worli Sea Link at twilight",
    backgroundImage: mumbaiHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Check our work before you trust our words.",
    body: "We are a Google Partner agency working with businesses across India, Canada, the US and Saudi Arabia. Our case studies show the problem, what we changed and where each client is based.",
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
    eyebrow: "THE BUSINESS PROBLEM AND ITS COST",
    heading: "When every click costs money, a weak page costs you twice.",
    intro:
      "Try completing the purchase on your phone. If the delivery charge appears only at checkout, a customer who was happy with the price may still leave. For a service firm, the equivalent might be a consultation page that asks for contact details before explaining who the buyer will speak to.",
    listIntro: "Here is what happens and what it costs you:",
    situations: [
      {
        step: "01",
        stage: "Ad & Page Mismatch",
        description:
          "Your ad promises one thing and your page opens with another. People leave before they reach your offer.",
      },
      {
        step: "02",
        stage: "Look-Alike Website",
        description:
          "Your website looks like your competitors'. Price becomes the easiest way to compare you.",
      },
      {
        step: "03",
        stage: "Missing Proof",
        description:
          "Reviews, work and guarantees are hard to find. Interested buyers hesitate.",
      },
      {
        step: "04",
        stage: "Mobile Friction",
        description:
          "The form or checkout is slow on a phone. Ready customers give up at the last step.",
      },
      {
        step: "05",
        stage: "Lost Follow-Up",
        description:
          "Nobody follows up after the first conversation. You lose people you already paid to reach.",
      },
    ],
    consequenceBody:
      "When paid attention does not turn into trust, increasing your ad spend only raises what you pay for every lost visitor. Before we recommend spending more to reach new people, we look at where buyers hesitate or drop off between the click and the enquiry.",
    diagnosticQuestion:
      "If you are paying for attention that is not turning into trust or sales, that is where we start.",
    cta: {
      label: "Show Us Where People Drop Off",
      kind: "modal",
    },
    bridgeLine:
      "Once you see where buyers hesitate, you can connect the traffic, the page and the follow-up around one plan.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "Earn the visit, earn the trust, keep the conversation.",
    supportingStatement:
      "We connect Grow, Build and Automate so the attention you pay for turns into trust and action.",
    pillars: [
      {
        id: "grow",
        label: "GROW: EARN THE VISIT",
        title: "Earn the visit.",
        summary: "Ads and SEO aimed at people likely to need what you sell.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "build",
        label: "BUILD: EARN THE TRUST",
        title: "Earn the trust.",
        summary:
          "A website, store or app that shows why you and makes the next step easy.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "automate",
        label: "AUTOMATE: KEEP IT GOING",
        title: "Keep the conversation.",
        summary:
          "Follow-up, reminders and status tracking so interest is not forgotten.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "One problem, several fixes",
    matrixIntro:
      "Select a common bottleneck to see how Grow, Build and Automate solve it together.",
    matrixRows: [
      {
        problem: "Ad clicks leave before reading your offer",
        whatChanges:
          "Intent-matched search or social ads paired with a dedicated landing page that opens with the same promise.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "Visitors browse but do not buy or enquire",
        whatChanges:
          "Clear proof, mobile-fast forms or checkout, retargeting and conversion tracking.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "Buyers compare you on price alone",
        whatChanges:
          "Pages built around your work, credentials and guarantees, supported by search visibility.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Interested leads go quiet after first contact",
        whatChanges:
          "CRM routing, WhatsApp and email follow-up reminders, and live enquiry status tracking.",
        capabilities: ["Automate", "Build"],
      },
    ],
    closingLine:
      "One connected team working from a single plan, so the promise in your ad matches the page and the follow-up.",
    bridgeLine:
      "Once we see where your customer hesitates, we apply the capabilities that remove the friction.",
  },
  services: {
    anchorId: "mumbai-services",
    eyebrow: "CAPABILITIES",
    heading: "Where is your customer hesitating?",
    supportingStatement:
      "You do not need every service at once. We look at where your buyer stops, then recommend the capabilities that address it.",
    items: [
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed: "They never find us.",
        whenYouNeedIt:
          "Customers searching for what you offer cannot find your business without paid clicks.",
        whatWeDo:
          "We improve technical foundations, service and category pages, content, internal links and, where relevant, local search.",
        whatItShouldImprove:
          "Organic search visibility, local discovery and enquiries that compound over time.",
        ctaLabel: "Explore SEO Services",
        href: "/services/seo-services",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed: "We need buyers who are searching now.",
        whenYouNeedIt:
          "Your market has active search demand and you need qualified calls, forms or orders tracked to spend.",
        whatWeDo:
          "We target searches with buying intent, match each to a suitable page and track calls, forms and purchases.",
        whatItShouldImprove:
          "Qualified enquiries, clearer cost per lead or order and less wasted ad spend.",
        ctaLabel: "Explore Google Ads Management",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed: "People do not know our brand yet.",
        whenYouNeedIt:
          "You need to introduce your offer to the right audience and bring back visitors who left without acting.",
        whatWeDo:
          "We plan audiences, creative direction, retargeting and conversion events around your offer.",
        whatItShouldImprove:
          "Brand discovery, retargeting efficiency and enquiries or orders from social campaigns.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/services/meta-ads",
      },
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed: "They visit but do not trust or act.",
        whenYouNeedIt:
          "Visitors land on your site or store, compare options and leave without enquiring or completing checkout.",
        whatWeDo:
          "We build websites, landing pages and ecommerce stores that make your offer, proof and next step easy to find.",
        whatItShouldImprove:
          "Buyer trust, mobile usability and visitor-to-enquiry or checkout conversion.",
        ctaLabel: "Explore Web Design & Development",
        href: "/services/web-design",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed: "Repeat customers need an easier way.",
        whenYouNeedIt:
          "Customers place repeat orders, book services or manage tasks that outgrow a standard website.",
        whatWeDo:
          "We design iOS and Android apps for repeat orders, bookings or service tasks, after checking whether a web solution is enough.",
        whatItShouldImprove:
          "Repeat usage, customer retention and smoother service workflows.",
        ctaLabel: "Explore Mobile App Development",
        href: "/services/custom-app-development/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed: "Interested people go quiet.",
        whenYouNeedIt:
          "Enquiries arrive but stall between forms, inboxes and spreadsheets without timely follow-up.",
        whatWeDo:
          "We connect forms, CRM, WhatsApp and email where your systems allow, with routing and follow-up reminders.",
        whatItShouldImprove:
          "Response speed, lead follow-up consistency and visibility into enquiry status.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automate",
      },
    ],
    ctaPrompt:
      "Not sure where your customer is hesitating? Tell us what you sell and what is happening now. We will explain where we would look first.",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "What your buyer needs to see before saying yes also depends on your industry.",
  },
  serviceShowcase: {
    id: "mumbai-services",
    eyebrow: "CORE SERVICES",
    heading: "Built to win trust and action, not just clicks.",
    headingAccent: "trust and action",
    description:
      "Seven core disciplines we connect under one roof for Mumbai brands, from Google Ads, Meta Ads and SEO to conversion-focused websites, ecommerce stores, mobile apps and follow-up automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Discuss What Fits Your Business", kind: "modal" },
    cards: [
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Paid Search & Attribution",
        title: "Google Ads Management",
        description:
          "Target searches with buying intent, match each to a suitable page and track calls, forms and purchases.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance and search growth strategy",
        href: "/services/google-ads",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Creative Testing",
        title: "Meta Ads Management",
        description:
          "Facebook and Instagram campaigns structured around creative testing, audience intent and measurable ROAS or lead quality.",
        image: metaAdsImg,
        imageAlt: "Meta Ads campaign performance for Mumbai brands",
        href: "/services/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Technical & Local Search",
        title: "SEO Services",
        description:
          "Improve technical foundations, service and category pages, content, internal links and local search.",
        image: seoImg,
        imageAlt: "SEO strategy and organic search visibility for Mumbai businesses",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO Services",
      },
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Websites & Landing Pages",
        title: "Website Development",
        description:
          "Websites and landing pages that make your offer, proof and next step easy to find.",
        image: webDesignImg,
        imageAlt: "Modern website design and development for Mumbai businesses",
        href: "/services/web-design",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "High-converting D2C and B2B online stores with fast product discovery, checkout optimisation and payment integration.",
        image: ecomImg,
        imageAlt: "Ecommerce store development for Mumbai brands",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and React Native / Flutter mobile apps built for seamless user experience and retention.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Mumbai businesses",
        href: "/services/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM, WhatsApp & Email",
        title: "Business Automation",
        description:
          "Connect forms, CRM, WhatsApp and email where your systems allow, with routing and follow-up reminders.",
        image: automationImg,
        imageAlt: "Business workflow and CRM automation dashboard",
        href: "/services/automation",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "INDUSTRIES AND BUSINESS TYPES",
    heading: "What does your buyer need to see before saying yes?",
    supportingStatement:
      "Different businesses earn trust in different ways. Here is what buyers in these sectors look for and how we help you show it.",
    rows: [
      {
        id: "d2c-consumer-brands",
        sector: "D2C and consumer brands",
        challenge:
          "Clear products, honest delivery and return terms, easy payment.",
        approach:
          "Link each promotion to the advertised variant and show delivery terms before checkout.",
        evidenceLabel: "Guerr Clothing (custom commerce build)",
        evidenceHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        id: "jewellery-premium-retail",
        sector: "Jewellery and premium retail",
        challenge:
          "Material, dimensions, close-up detail and whether a piece can be viewed in person.",
        approach:
          "Catalogue pages, visual campaigns and appointment enquiries.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "financial-professional-services",
        sector: "Financial and professional services",
        challenge: "Credentials and a plain explanation of the service.",
        approach:
          "Show who advises the client, what the engagement covers and how to book an initial call.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "real-estate",
        sector: "Real estate",
        challenge: "Accurate project details and a responsive contact.",
        approach:
          "Project landing pages, search ads and lead follow-up.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "healthcare-clinics",
        sector: "Healthcare and clinics",
        challenge: "Treatment information and a simple way to book.",
        approach:
          "Treatment pages, local SEO, search ads and call tracking.",
        evidenceLabel: "Dental clinic case study (Canada)",
        evidenceHref: "/case-studies/digital-marketing-for-dentists-case-study",
      },
      {
        id: "media-events-hospitality",
        sector: "Media, events and hospitality",
        challenge: "Dates, experience and quick booking.",
        approach: "Campaign pages, Meta Ads and booking follow-up.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
    ],
    cta: {
      label: "Discuss Your Sector",
      kind: "modal",
    },
    bridgeLine:
      "Whatever you sell, we start by walking through the path your buyer takes today.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "We follow your customer's path before changing it.",
    supportingStatement:
      "Before recommending a larger scope, we walk the journey your buyer takes and show you where people drop off.",
    stages: [
      {
        number: "01",
        title: "Listen",
        whatHappens: "We learn your offer, buyers, margins and goals.",
        whatToExpect: "An agreed goal.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Walk the path",
        whatHappens:
          "We go from ad or search to enquiry or checkout, as your buyer would.",
        whatToExpect: "A list of drop-off points.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Prioritise",
        whatHappens: "We choose what to fix first.",
        whatToExpect: "Scope and sequence.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Build and launch",
        whatHappens: "We carry out the agreed work.",
        whatToExpect: "Visibility into progress.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Measure",
        whatHappens:
          "Compare spend with completed orders or suitable consultations.",
        whatToExpect: "A decision on what to change before increasing spend.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Tell Us What You're Working Towards",
      kind: "modal",
    },
    bridgeLine:
      "Here is what we changed in three recent projects, and for whom.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "See what we changed, and for whom.",
    supportingStatement:
      "These results and builds belong to the businesses named. They are not a forecast for yours.",
    caseStudies: [
      {
        id: "guerr-clothing",
        title: "Guerr Clothing: a store built around how the brand sells",
        client: "Guerr Clothing",
        locationLabel: "Ecommerce build (not Mumbai)",
        isLocalCity: false,
        headlineMetric: "Custom",
        headlineMetricLabel: "Medusa commerce platform delivered",
        secondaryMetrics: [
          { value: "Razorpay + OTP", label: "Checkout & verification" },
          { value: "Dashboard", label: "Sales & affiliate tracking" },
        ],
        challenge:
          "The brand needed an online store structured around how it sells, with local payment, verification and retention workflows built in.",
        whatChanged:
          "Custom Medusa commerce features including Razorpay, OTP verification, abandoned-cart emails, merchandising, a sales dashboard and affiliate tracking.",
        measuredOutcome:
          "A delivered custom commerce platform. No performance figure is claimed.",
        whyItMatters:
          "If your store loses buyers at checkout or relies on disconnected tools, a build shaped around your selling flow removes friction before you scale traffic.",
        ctaLabel: "Read the Guerr Clothing case study",
        href: "/case-studies/guerr-clothing-case-study",
        image: guerrImg,
        imageAlt: "Guerr Clothing custom ecommerce store build",
      },
      {
        id: "dental-clinic-canada",
        title: "Dental clinic, Canada: from search to patient lead",
        client: "Dental Clinic",
        locationLabel: "Canada (not Mumbai)",
        isLocalCity: false,
        headlineMetric: "212",
        headlineMetricLabel: "Google Ads calls",
        secondaryMetrics: [
          { value: "72", label: "New patient leads (18 Mar–16 Apr 2025)" },
        ],
        challenge:
          "A clinic in a competitive market needed more patients searching for specific treatments to call and enquire.",
        whatChanged:
          "Google Ads, local SEO, a treatment landing page and call tracking.",
        measuredOutcome:
          "212 Google Ads calls and 72 new patient leads, 18 March to 16 April 2025.",
        whyItMatters:
          "If you rely on high-intent local searches and phone calls, pairing treatment-specific pages with call tracking shows what spend actually produces.",
        ctaLabel: "Read the dental clinic case study",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads call results",
      },
      {
        id: "eazy-bike-repairs",
        title: "Eazy Bike Repairs, Hyderabad: calls after a suspended account",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad (not Mumbai)",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [],
        challenge:
          "A local service business needed to recover from a suspended ad account and turn search demand into tracked phone enquiries.",
        whatChanged:
          "Restored the account, rebuilt high-intent campaigns and tracked calls.",
        measuredOutcome: "340+ phone calls in 30 days.",
        whyItMatters:
          "If your customers search when they have an immediate need, clean campaign structure and call tracking turn existing demand into measurable enquiries.",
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
      "Each project connected the campaign to the page and the tracking behind it.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "The ad and the page should not be strangers.",
    supportingStatement:
      "When different vendors run your ads and your website, the promise people click rarely matches what they find.",
    points: [
      {
        lead: "We work on both campaigns and websites.",
        body: "The promise people click can match what they find.",
      },
      {
        lead: "We look past clicks.",
        body: "You judge the work by enquiries and sales.",
      },
      {
        lead: "We recommend only what fits.",
        body: "You do not buy services you do not need.",
      },
      {
        lead: "We agree scope first.",
        body: "You know what will be delivered.",
      },
    ],
    cta: {
      label: "See What We've Built",
      kind: "link",
      href: "/case-studies",
    },
  },
  thinking: {
    eyebrow: "COMPANY PHILOSOPHY",
    heading: "Good creative gets noticed. It also has to work.",
    paragraphs: [
      "We started Bixeltek to connect creative thinking with measurable performance. We want what looks good on screen to also help someone understand, trust and choose your business.",
    ],
    image: mumbaiThinkingImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "WORKING WITH MUMBAI BUSINESSES",
    heading: "Built to earn trust across competitive markets.",
    paragraphs: [
      "We work with you remotely. Before your project starts, we agree your contact, how we stay in touch, review times and approvals.",
      "Whether you need to reach buyers in specific parts of Mumbai, across Thane and Navi Mumbai, or nationwide across India, we plan campaigns, landing pages and follow-up around how your customers actually decide.",
    ],
    cta: {
      label: "Start a Conversation",
      kind: "modal",
    },
    bridgeLine:
      "If you are comparing partners, here are the questions we answer before you spend.",
    image: mumbaiHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions before you spend.",
    items: [
      {
        question: "How do I choose a digital marketing agency in Mumbai?",
        answer:
          "Ask what they would check before increasing your budget, who will manage your work, what you will own and how results will be measured. Be careful with guarantees.",
      },
      {
        question:
          "How should we measure a campaign that brings both orders and enquiries?",
        answer:
          "Track completed purchases and consultation requests separately. For orders, compare acquisition cost with your margin. For enquiries, check how many became appointments your team would want again.",
      },
      {
        question: "Our ads get clicks but few sales. What is wrong?",
        answer:
          "Open the ad on your phone and try to buy the item it shows. Check the selected variant, stock, delivery charge and payment step. Where shoppers stop helps distinguish a checkout problem from an offer that attracts casual interest.",
      },
      {
        question: "Can you target only the areas we serve?",
        answer:
          "Yes. We can plan around parts of Mumbai, the wider region including Thane and Navi Mumbai, or all of India. Location targeting is not exact, so we also check where enquiries come from.",
      },
      {
        question: "Should we increase our ad budget?",
        answer:
          "Not until you can see what current spend produces. If tracking or the page is weak, fix that first.",
      },
      {
        question: "How much do digital marketing services cost in Mumbai?",
        answer:
          "It depends on goals, competition, platforms, creative and technical work and ongoing management. Ask for ad spend and agency fees separately.",
      },
      {
        question: "Can you improve our existing website or store?",
        answer:
          "Often, yes. We check the platform and the changes you need, and explain if a rebuild makes more sense.",
      },
      {
        question: "How long before we see results?",
        answer:
          "Ads can bring visits soon after launch. SEO and website changes need different review periods. We agree these for your scope.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "LET'S TALK",
    heading: "Where are you losing people?",
    body: "Send us one campaign or product page. Tell us what you wanted customers to do and where they seem to stop. Prefer to talk? Call +91 9100032301.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
