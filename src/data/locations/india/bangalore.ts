import type { CityPageData } from "@/types/cityPage";
import bangaloreHeroImg from "@/assets/vidhana-soudha-bangalore-karnataka-hero.jpg";
import bangaloreThinkingImg from "@/assets/web-application-overview.webp";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
import guerrImg from "@/assets/guerr-case-study.jpeg";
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

export const bangaloreCityData: CityPageData = {
  slug: {
    country: "india",
    city: "bangalore",
  },
  countryName: "India",
  cityName: "Bangalore",
  visualProfile: {
    heroDiagnosticTitle: "Customer Journey Diagnostic",
    heroDiagnosticSubtitle: "Where enquiries stall between click and customer",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Bangalore | Bixeltek",
    description:
      "Looking for a digital marketing agency in Bangalore? Bixeltek brings web development, Google Ads, Meta Ads, SEO, mobile apps and automation together to support measurable business growth.",
    canonicalUrl: "https://bixeltek.com/bangalore",
    breadcrumbLabel: "Bangalore",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · BANGALORE, INDIA",
    h1: "We Solve the Digital Problems Standing Between Your Business and Its Next Stage of Growth.",
    supportingStatement:
      "In a city where new products, ambitious businesses and established brands compete for attention, being visible is only the beginning. Your website, campaigns and business systems need to turn that attention into meaningful action.",
    body: "If you are looking for a digital marketing agency in Bangalore, we help you identify what is limiting your next stage of growth. It could be a SaaS website that is not converting product interest into demos, campaigns that attract clicks but not qualified enquiries, an ecommerce journey that loses customers at checkout, or disconnected tools that slow down follow-up. We bring web design and development, Google Ads, Meta Ads, SEO, mobile applications and automation together around the outcome your business needs.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#bangalore-services",
    },
    recognitionLines: [
      "Building a product, scaling customer acquisition or improving an existing digital operation? Start with the problem you need to solve.",
    ],
    visualAlt:
      "Bangalore city skyline and Vidhana Soudha architectural view",
    backgroundImage: bangaloreHeroImg,
  },
  trustStrip: {
    eyebrow: "EXPERIENCE YOU CAN EXPLORE",
    heading: "A Google Partner agency with work across marketing and technology.",
    body: "Our work spans paid acquisition, search visibility, websites, ecommerce platforms and connected digital systems. Explore selected projects to understand the challenges, the work delivered and the outcomes or capabilities we can substantiate.",
    cta: {
      label: "Explore Our Work",
      kind: "link",
      href: "/case-studies",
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
    eyebrow: "WHEN DIGITAL ACTIVITY DOES NOT BECOME BUSINESS PROGRESS",
    heading: "In a competitive market, every gap in the customer journey has a cost.",
    intro:
      "Bangalore businesses often sell into informed, comparison-driven markets. A SaaS buyer may review several products before booking a demo. An ecommerce customer can compare price, delivery and product experience in minutes. A healthcare or professional-services customer may check credibility before making a call. In each case, marketing creates the opportunity, but the website and follow-up experience influence what happens next.",
    listIntro: "Where the journey breaks — and what it means for the business:",
    situations: [
      {
        step: "01",
        stage: "Value & Next Step",
        description:
          "Your product or service website explains features but not the value or next step. Potential customers keep comparing options instead of booking a demo, requesting a quote or enquiring.",
      },
      {
        step: "02",
        stage: "Ad & Landing Match",
        description:
          "Paid campaigns generate visits, but the landing page does not match the promise in the ad. Budget attracts attention that the page is not prepared to convert.",
      },
      {
        step: "03",
        stage: "Search Intent",
        description:
          "SEO content targets broad phrases without matching buyer questions or product use cases. Traffic may grow without bringing the right decision-makers.",
      },
      {
        step: "04",
        stage: "Attribution & Reporting",
        description:
          "Calls, demo requests, forms and sales outcomes are not connected to campaign reporting. You cannot confidently compare channels or understand lead quality.",
      },
      {
        step: "05",
        stage: "Handoffs & Follow-Up",
        description:
          "Enquiries move between email, WhatsApp, spreadsheets and separate tools. Response times become inconsistent and teams lose context during handoffs.",
      },
    ],
    consequenceBody:
      "Adding another channel will not solve a journey that is already leaking opportunity. We first identify whether the constraint sits in positioning, acquisition, the website, measurement or follow-up, then recommend the work that addresses it.",
    diagnosticQuestion:
      "If you cannot tell where the journey is breaking, that is where we start.",
    cta: {
      label: "Talk Through Your Growth Challenges",
      kind: "modal",
    },
    bridgeLine:
      "These problems can happen at different points in your customer journey. We look at the whole journey, not just one channel, to find the right fix.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "Build the experience. Grow demand. Connect the operation.",
    supportingStatement:
      "A product launch, a lead-generation problem and an inefficient sales process need different interventions. We organise the relevant work through three connected capabilities, then sequence them around your priorities.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Create the digital foundation customers and teams use.",
        summary:
          "Websites, ecommerce experiences, mobile applications and custom development.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Reach relevant audiences and understand what marketing contributes.",
        summary:
          "Google Ads, Meta Ads, SEO, landing pages and conversion measurement.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Move information and work between systems more reliably.",
        summary:
          "Forms, CRM, WhatsApp, email, notifications, reporting and custom integrations.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "How the capabilities work together",
    matrixIntro:
      "Select a business situation to see how Build, Grow and Automate solve it together.",
    matrixRows: [
      {
        problem: "A SaaS company gets product-page visits but few demo requests.",
        whatChanges:
          "Clarify product positioning, improve demo paths, align search and paid campaigns, and route demo enquiries into CRM.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "A D2C brand attracts visitors but checkout completion is weak.",
        whatChanges:
          "Review product discovery and checkout, improve acquisition quality, and connect order and customer workflows.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "A B2B team cannot trace enquiries to pipeline.",
        whatChanges:
          "Improve campaign measurement, connect forms and CRM stages, and report on qualified opportunities.",
        capabilities: ["Grow", "Automate"],
      },
      {
        problem: "A growing team repeats admin work across multiple tools.",
        whatChanges:
          "Map handoffs, connect data sources and automate routine notifications or assignments.",
        capabilities: ["Automate", "Build"],
      },
      {
        problem: "A founder is validating a new digital product.",
        whatChanges:
          "Prioritise the first useful product experience, acquisition path and essential operating workflows.",
        capabilities: ["Build", "Grow", "Automate"],
      },
    ],
    closingLine:
      "You may need one focused improvement or work across several areas. We recommend the smallest practical combination that addresses the real constraint.",
    bridgeLine:
      "Once we locate the bottleneck, we deploy the exact capabilities needed to fix it.",
  },
  services: {
    anchorId: "bangalore-services",
    eyebrow: "WHAT WE CAN HELP YOU DO",
    heading: "The specialist work behind a stronger digital operation.",
    supportingStatement:
      "Choose the capability that matches your immediate need. Where the challenge crosses disciplines, we can plan the related work together.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed:
          "Your website may describe the business without making the value clear or guiding visitors towards the right action.",
        whenYouNeedIt:
          "You are launching a product, refreshing an established brand, improving conversion paths or need an ecommerce platform that can support changing requirements.",
        whatWeDo:
          "We plan, design and develop websites around your offer, audience and operating needs. Depending on scope, this may involve WordPress, modern frameworks or custom development. Ecommerce work can include Shopify, WooCommerce or a custom commerce build.",
        whatItShouldImprove:
          "A clearer product or service story, a more useful customer journey and a website that supports marketing and day-to-day operations.",
        ctaLabel: "Explore Web Design & Development",
        href: "/services/web-design",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed:
          "People are searching for your solution, but your campaigns are missing relevant demand or generating enquiries that do not fit your business.",
        whenYouNeedIt:
          "You need to launch a campaign, reach high-intent searches, promote a new service or understand what paid search contributes to qualified leads and sales.",
        whatWeDo:
          "We structure campaigns around search intent, audience, offer and landing-page experience. We configure available conversion measurement for calls, forms or purchases, then use search-term and performance data to guide optimisation.",
        whatItShouldImprove:
          "More relevant visibility and a clearer view of which campaigns contribute to meaningful actions.",
        ctaLabel: "Explore Google Ads Management",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed:
          "Your audience may not be actively searching yet, or your brand needs to build demand and re-engage people who have shown interest.",
        whenYouNeedIt:
          "You are introducing a product, growing a D2C brand, promoting an offer or building demand beyond existing search traffic.",
        whatWeDo:
          "We plan campaign structure, audience approach, creative direction and landing experience together. Where appropriate, we configure Meta Pixel and relevant conversion events so reporting reflects the campaign objective.",
        whatItShouldImprove:
          "A more deliberate path from discovery to enquiry or purchase, measured against the action that matters.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/india/bangalore/meta-ads",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "Customers researching your category find competing products or providers before they find your business.",
        whenYouNeedIt:
          "You need stronger technical foundations, more useful product or service pages, better coverage of buyer questions or improved local search visibility.",
        whatWeDo:
          "We review technical SEO, site structure, search intent, page quality and internal links. For eligible local businesses, the work may also include local SEO and Google Business Profile optimisation.",
        whatItShouldImprove:
          "A more relevant organic search presence that attracts people whose needs match your offer.",
        ctaLabel: "Explore SEO Services",
        href: "/services/seo-services",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "A website or off-the-shelf tool no longer supports the repeated customer experience or internal workflow you need.",
        whenYouNeedIt:
          "Customers need a dedicated mobile journey, field teams need mobile access or a product concept requires an iOS and Android experience.",
        whatWeDo:
          "We plan and develop mobile applications around user journeys, business rules, integrations and operational requirements. We assess native, cross-platform and web-based approaches before selecting an implementation path.",
        whatItShouldImprove:
          "An application that helps users complete the tasks it was designed to support and fits the wider product or business system.",
        ctaLabel: "Explore Mobile App Development",
        href: "/india/bangalore/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "Information is copied between systems, leads wait for follow-up or teams cannot see where a task or enquiry stands.",
        whenYouNeedIt:
          "Your sales or operations process relies on repeated manual steps, spreadsheets or disconnected communication tools.",
        whatWeDo:
          "We map the workflow and connect website forms, CRM, WhatsApp, email and internal tools where integrations allow. Work may include lead routing, notifications, task assignment, reporting and custom integrations.",
        whatItShouldImprove:
          "More consistent handoffs, clearer workflow visibility and less repetitive administration.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automate",
      },
    ],
    ctaPrompt:
      "Not sure where to begin? Tell us what you are trying to achieve and what is getting in the way.",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "Ecommerce development, analytics, conversion tracking, landing pages, CRM integration and reporting support the six main service areas. We introduce them where they solve a defined requirement rather than presenting every capability as a separate pillar.",
  },
  serviceShowcase: {
    id: "bangalore-core-services",
    eyebrow: "CORE SERVICES",
    heading: "Built to solve real growth constraints, not just generate clicks.",
    headingAccent: "real growth constraints",
    description:
      "Seven core disciplines we connect under one roof for Bangalore businesses — from product websites, ecommerce stores and mobile apps to Google Ads, Meta Ads, SEO and CRM automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Discuss What Fits Your Business", kind: "modal" },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Product Sites & Custom CMS",
        title: "Website Development",
        description:
          "Fast, conversion-focused websites engineered to turn ad and search traffic into demos and qualified enquiries.",
        image: webDesignImg,
        imageAlt: "Modern website design and development for Bangalore businesses",
        href: "/services/web-design",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "Scalable online stores with conversion-focused product pages, seamless checkouts and payment integrations.",
        image: ecomImg,
        imageAlt: "Ecommerce store design and development for Bangalore brands",
        href: "/india/bangalore/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and React Native / Flutter apps built for product teams, consumer brands and operations.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Bangalore startups and enterprises",
        href: "/india/bangalore/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Paid Search & Landing Pages",
        title: "Google Ads Management",
        description:
          "Intent-driven search campaigns paired with dedicated landing pages and call, form or purchase conversion measurement.",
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
          "Targeted Facebook and Instagram campaigns with creative iteration, retargeting and pixel/CAPI attribution.",
        image: metaAdsImg,
        imageAlt: "Meta Ads campaign strategy for Bangalore businesses",
        href: "/india/bangalore/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Technical & Buyer-Intent Search",
        title: "SEO Services",
        description:
          "Technical foundations, product and service page structure, and search-led content built to attract qualified buyers.",
        image: seoImg,
        imageAlt: "SEO strategy and organic search visibility in Bangalore",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM, WhatsApp & Attribution",
        title: "Business Automation",
        description:
          "Connected forms, CRM lead routing, WhatsApp follow-up and reporting workflows so enquiries never stall in handoffs.",
        image: automationImg,
        imageAlt: "Business workflow and CRM automation dashboard",
        href: "/services/automate",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "BUILT AROUND DIFFERENT BUSINESS MODELS",
    heading: "From product teams and startups to established businesses.",
    supportingStatement:
      "Bangalore's business landscape includes early-stage ventures, funded startups, SaaS and product companies, AI and deep-tech teams, fintech, ecommerce and consumer brands, healthcare, professional services and established B2B organisations. Each has a different route to market and a different point where digital work can make a difference.",
    rows: [
      {
        id: "startups-new-ventures",
        sector: "Startups and new ventures",
        challenge:
          "Validate the offer, explain a new product, launch a credible first website and avoid investing in a complex stack before the model is clear.",
        approach:
          "Product website, landing pages, paid acquisition tests, analytics and essential workflow automation.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "saas-product",
        sector: "SaaS and product companies",
        challenge:
          "Turn technical value into a clear product story, generate qualified demo requests and support a longer evaluation cycle.",
        approach:
          "Product and website UX, SEO, Google Ads, landing pages, CRM routing and conversion measurement.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "ai-deeptech-fintech",
        sector: "AI, deep-tech and fintech businesses",
        challenge:
          "Explain complex solutions to different stakeholders, establish trust and make technical value understandable to buyers.",
        approach:
          "Positioning-led website development, technical content structure, targeted campaigns and enquiry workflows.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "ecommerce-d2c",
        sector: "Ecommerce and D2C brands",
        challenge:
          "Improve product discovery, paid acquisition efficiency, checkout experience and the systems supporting orders and repeat customers.",
        approach:
          "Ecommerce development, Google and Meta Ads, analytics, cart recovery and integrations.",
        evidenceLabel: "Guerr Clothing case study",
        evidenceHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        id: "healthcare-clinics",
        sector: "Healthcare and clinics",
        challenge:
          "Help people find relevant treatments or services, understand the provider and make an appointment enquiry.",
        approach:
          "Service pages, SEO, paid campaigns, call tracking and lead handling.",
        evidenceLabel: "Dental clinic case study (Canada)",
        evidenceHref: "/case-studies/digital-marketing-for-dentists-case-study",
      },
      {
        id: "professional-services-b2b",
        sector: "Professional services and established B2B",
        challenge:
          "Communicate specialist value, reach decision-makers and keep enquiries moving through a considered sales process.",
        approach:
          "Website strategy, SEO, lead generation, campaign measurement and CRM workflows.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "The examples above describe business situations we understand how to support; they are not a claim that every sector listed is a Bixeltek client vertical or that we have completed projects in Bangalore for each one. We scope the work around your product, audience, sales process and available evidence.",
    cta: {
      label: "Discuss Your Business",
      kind: "modal",
    },
    bridgeLine:
      "Whatever your business model, we start by understanding your product, audience and sales process.",
  },
  process: {
    eyebrow: "A CLEAR WAY TO MOVE FROM PROBLEM TO DELIVERY",
    heading: "Understand the constraint before committing to the solution.",
    supportingStatement:
      "You should know what needs attention, why it matters and what the proposed work includes.",
    stages: [
      {
        number: "01",
        title: "Understand the business",
        whatHappens:
          "Learn about your product or service, audience, sales process, current digital setup and intended outcome.",
        whatToExpect: "A focused discussion about your context and priorities.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Investigate the journey",
        whatHappens:
          "Review the relevant website, campaigns, search presence, measurement and follow-up process.",
        whatToExpect: "A clear explanation of the issues we can verify.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Set the priorities",
        whatHappens:
          "Identify what to fix first, what can wait and which capabilities the scope requires.",
        whatToExpect: "A proposed scope, sequence and agreed deliverables.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Build and implement",
        whatHappens:
          "Deliver the agreed website, campaign or systems work while managing dependencies.",
        whatToExpect: "Visibility into progress, decisions and completed work.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Measure and improve",
        whatHappens:
          "Review agreed indicators, explain what changed and identify the next useful improvement.",
        whatToExpect:
          "Reporting connected to the business objective rather than isolated platform metrics.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Tell Us What You're Working Towards",
      kind: "modal",
    },
    bridgeLine: "Here is what that looks like in practice across selected projects.",
  },
  proof: {
    eyebrow: "PROJECTS YOU CAN EXAMINE",
    heading: "Different challenges. Real work. Verifiable outcomes.",
    supportingStatement:
      "The following projects demonstrate relevant capabilities. Their locations are stated clearly; they should not be presented as Bangalore client work.",
    caseStudies: [
      {
        id: "eazy-bike-repairs",
        title: "From a suspended ads account to 340+ phone calls in 30 days.",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad, India",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "19,500+", label: "Ad impressions" },
          { value: "2,370+", label: "Website visits" },
        ],
        challenge:
          "The business had an established offline reputation, but previous advertising had brought wasted spend and poor-quality leads. Its Google Ads account was suspended.",
        whatChanged:
          "We restored the account, rebuilt campaigns around high-intent searches such as doorstep bike servicing, tested ad copy and bidding, and tracked calls and analytics.",
        measuredOutcome:
          "340+ phone calls in 30 days, from 19,500+ ad impressions and 2,370+ website visits.",
        whyItMatters:
          "For local and service-led businesses, campaign intent, landing experience and call measurement need to work together.",
        ctaLabel: "Read the Eazy Bike Repairs case study",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs Google Ads campaign results",
      },
      {
        id: "guerr-clothing",
        title: "A custom commerce platform built around how the brand sells.",
        client: "Guerr Clothing",
        locationLabel: "India",
        isLocalCity: false,
        headlineMetric: "Custom",
        headlineMetricLabel: "Medusa commerce & ops build",
        secondaryMetrics: [
          { value: "Razorpay + OTP", label: "Checkout & order security" },
          { value: "Recovery + Admin", label: "Cart workflows & sales dashboard" },
        ],
        challenge:
          "The brand needed more than a standard storefront. It required a commerce experience connected to payments, order security, merchandising, recovery and affiliate operations.",
        whatChanged:
          "We extended a Medusa commerce backend and delivered custom storefront and operational features, including Razorpay payments, OTP verification, abandoned-cart email workflows, product merchandising, an admin sales dashboard and affiliate tracking.",
        measuredOutcome:
          "Delivered a custom Medusa-backed storefront with integrated payments, OTP verification, abandoned-cart recovery, affiliate tracking and an admin sales dashboard.",
        whyItMatters:
          "A growing ecommerce operation needs its storefront, checkout and supporting workflows to fit the way the brand actually sells.",
        ctaLabel: "Read the Guerr Clothing case study",
        href: "/case-studies/guerr-clothing-case-study",
        image: guerrImg,
        imageAlt: "Guerr Clothing custom ecommerce platform build",
      },
      {
        id: "dental-clinic-canada",
        title: "212 Google Ads calls and 72 new patient leads in a 30-day period.",
        client: "Dental Clinic",
        locationLabel: "Canada",
        isLocalCity: false,
        headlineMetric: "212",
        headlineMetricLabel: "Phone calls from Google Ads",
        secondaryMetrics: [
          { value: "72", label: "New patient leads (18 Mar–16 Apr 2025)" },
          { value: "36,000+", label: "Impressions" },
        ],
        challenge:
          "A full-service clinic in a competitive market wanted to reach patients searching for higher-value treatments such as implants and root canals.",
        whatChanged:
          "We ran Google Ads around high-intent dental searches, improved local SEO, created a dedicated treatment landing page, optimised conversions and added call tracking.",
        measuredOutcome:
          "212 phone calls from Google Ads and 72 new patient leads between 18 March and 16 April 2025, from 36,000+ impressions.",
        whyItMatters:
          "For appointment-led businesses, the search, service page, call and booking journey need to connect.",
        ctaLabel: "Read the dental clinic case study",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads call results",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "That is the difference between simply running a channel and working with you to solve the business problem behind it.",
  },
  whyBixeltek: {
    eyebrow: "WHY THIS WAY OF WORKING MATTERS",
    heading:
      "One plan across the parts of your digital business that affect each other.",
    supportingStatement:
      "The value is not simply having several services under one name. It is making sure the parts included in your project support the same business objective.",
    points: [
      {
        lead: "Marketing and technology in the same conversation.",
        body: "A campaign recommendation can account for the landing page, tracking and CRM handoff rather than treating them as someone else's problem.",
      },
      {
        lead: "Capabilities selected around the requirement.",
        body: "You are not pushed into every service. The scope can begin with one channel or one build and expand only when the business case supports it.",
      },
      {
        lead: "Work connected to measurable actions.",
        body: "Where tracking access and data allow, we define the actions that matter, such as qualified enquiries, calls, demo requests or purchases.",
      },
      {
        lead: "Digital systems built for the actual workflow.",
        body: "Websites, ecommerce, applications and automation are considered in the context of how customers and internal teams use them.",
      },
    ],
    cta: {
      label: "Explore Our Work",
      kind: "link",
      href: "/case-studies",
    },
  },
  thinking: {
    eyebrow: "THE THINKING BEHIND BIXELTEK",
    heading: "Good digital work should make the next business decision clearer.",
    paragraphs: [
      "A website can be visually polished and still leave customers unsure what to do. A campaign can generate activity without showing whether the enquiries are valuable. A new tool can solve one task while creating another disconnected process for the team.",
      "We approach digital work by looking at how these pieces affect one another. The aim is to create useful experiences, attract the right demand and make the systems behind the business work more reliably. We judge the work by the agreed outcome, not by how many channels or tools are involved.",
    ],
    image: bangaloreThinkingImg,
    cta: {
      label: "Read the Bixeltek Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "FOR BUSINESSES BUILDING IN BENGALURU",
    heading:
      "A city of new ideas, ambitious products and businesses ready for their next stage.",
    paragraphs: [
      "Bengaluru's startup and technology culture is visible in the range of businesses being built here: SaaS products, AI and deep-tech ventures, fintech platforms, digital-first consumer brands, research-led companies and established organisations modernising how they reach customers. Alongside that innovation economy is a broad mix of healthcare, education, professional services, retail and B2B businesses.",
      "That variety changes what a useful digital partner needs to understand. An early-stage founder may need to explain a new product and validate demand before investing in a large build. A SaaS team may need a clearer route from search or paid acquisition to a qualified demo. An ecommerce brand may be balancing customer acquisition with checkout, fulfilment and repeat purchase. An established business may need to modernise its website and connect enquiries to the sales process.",
      "We shape the work around that context. The starting point is your product, customer, commercial model and current systems, not a pre-set package or a list of neighbourhood keywords.",
    ],
    cta: {
      label: "Start a Conversation",
      kind: "modal",
    },
    bridgeLine:
      "If you are deciding who to work with, these are some of the questions we can help you answer.",
    image: bangaloreHeroImg,
  },
  faq: {
    eyebrow: "QUESTIONS BUSINESSES ASK",
    heading: "Choosing a digital marketing partner in Bangalore.",
    items: [
      {
        question: "What does a digital marketing agency in Bangalore do?",
        answer:
          "A digital marketing agency helps businesses reach and convert potential customers through channels such as SEO, Google Ads and Meta Ads. The work may also involve the website, landing pages, analytics and lead follow-up. We consider how these parts connect so activity can be evaluated against enquiries, demos, purchases or other agreed business outcomes.",
      },
      {
        question: "How do I choose the right digital marketing company in Bangalore?",
        answer:
          "Review relevant work, ask what the agency actually delivered and understand how outcomes were measured. Clarify who will manage the work, what access you retain to accounts and data, how reporting works and what is included in the scope. Be cautious of guaranteed rankings or lead volumes without clear assumptions.",
      },
      {
        question: "Can you work with Bangalore startups and SaaS companies?",
        answer:
          "We can discuss the digital requirements around a startup or product business, including product websites, landing pages, SEO, paid acquisition, applications and connected workflows. The right starting point depends on the product, audience, stage, sales cycle and available budget. We do not assume every startup needs the same package.",
      },
      {
        question: "Can one team manage our website, advertising and automation?",
        answer:
          "We work across web development, Google Ads, Meta Ads, SEO, applications and business automation. These capabilities can be planned together when the project requires it. You may need only one focused service; we define the scope around the actual problem.",
      },
      {
        question: "Do you provide digital marketing for SaaS and technology businesses?",
        answer:
          "We can support relevant requirements such as product and service websites, search visibility, paid acquisition, landing pages, demo enquiry journeys and CRM handoffs. The proposed work depends on the product category, buyer, sales cycle and evidence available.",
      },
      {
        question: "Should my business start with Google Ads or SEO?",
        answer:
          "It depends on how customers search, how quickly you need demand, the competition, the website and the budget available. Google Ads can reach active search demand after setup and launch. SEO builds organic visibility over time. We review the business objective and current position before recommending priorities.",
      },
      {
        question: "How much do digital marketing services in Bangalore cost?",
        answer:
          "Cost depends on the scope, competition, platforms, content and creative requirements, technology involved and level of ongoing management. SEO or advertising retainers, a website project, an application and a connected automation engagement involve different deliverables. We prepare a scope after understanding the requirements. Advertising spend, third-party software, hosting and other external costs should be identified separately where applicable.",
      },
      {
        question: "What is included in a monthly digital marketing engagement?",
        answer:
          "The deliverables depend on the selected service. A proposal should specify the channels managed, campaign or content work, landing-page requirements, tracking, reporting, meeting cadence and responsibilities. We agree those items in the scope rather than assuming every engagement includes the same package.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Timing varies by activity. Paid campaigns can begin generating activity after setup and launch, but performance must be evaluated for lead quality and business outcomes. SEO, website improvements, application development and automation have different delivery and measurement cycles. We explain dependencies and review points in the proposed scope.",
      },
      {
        question: "Can you improve our existing website instead of rebuilding it?",
        answer:
          "Yes. We first review the platform, structure, performance, content and the changes required. If the current website can support the improvements, we can work with it. If technical or structural limitations make the required changes impractical, we explain why a rebuild may be more suitable.",
      },
      {
        question: "Do you guarantee Google rankings or a fixed number of leads?",
        answer:
          "No. Search rankings, advertising costs and conversion outcomes depend on factors no agency controls completely. We can agree on the work, measurement, reporting and optimisation process, but we do not promise a specific ranking or lead volume as a certainty.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "LET'S WORK OUT WHAT NEEDS TO CHANGE",
    heading: "Tell us what you're building, growing or trying to improve.",
    body: "You may be bringing a new product to market, trying to generate more qualified enquiries, improving an ecommerce experience or connecting systems that have become difficult to manage. Tell us what you are working towards and where progress is getting stuck. We will discuss the relevant parts of your digital setup and help identify a sensible next step.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
