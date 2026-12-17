import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import jeddahHeroImg from "@/assets/largest_cities_in_saudi_arabia_riyadh_bca0bcf1d6.jpg";
import saudiWebDesignImg from "@/assets/Saudi Web Design.png";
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
    heroDiagnosticTitle: "Commercial Journey Diagnostic",
    heroDiagnosticSubtitle:
      "Where Jeddah enquiries stall between bilingual search and confirmed bookings",
    accentTone: "green",
  },
  seo: {
    title: "Digital Marketing Agency in Jeddah | Bixeltek",
    description:
      "Bixeltek is a Google Partner digital marketing agency serving Jeddah. Bilingual websites, SEO, Google Ads, Meta Ads, ecommerce and CRM automation built for measurable enquiries.",
    canonicalUrl: "https://bixeltek.com/saudi-arabia/jeddah",
    breadcrumbLabel: "Jeddah",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · JEDDAH, SAUDI ARABIA",
    h1: "We Solve the Digital Problems Standing Between Your Jeddah Business and Its Next Stage of Growth.",
    supportingStatement:
      "Your ads may be bringing clicks across Jeddah and your website may be collecting enquiries, but if language journeys, landing pages and follow-up were never built together, qualified buyers slip away.",
    body: "If you’re looking for a digital marketing agency in Jeddah, we connect the full customer journey under one team. We audit where enquiries drop off — across Arabic and English search, paid campaigns, landing pages, ecommerce checkout or WhatsApp and CRM follow-up — and build one connected system that turns ad spend into trackable customers.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#jeddah-services",
    },
    recognitionLines: [
      "Paid clicks arriving in Arabic or English and landing on the wrong page?",
      "High ad spend in Jeddah without clear cost-per-booking attribution?",
      "WhatsApp and form enquiries waiting hours for a sales reply?",
    ],
    visualAlt:
      "Jeddah commercial and digital marketing performance overview",
    backgroundImage: jeddahHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "A Google Partner agency delivering measurable growth across Saudi Arabia.",
    body: "We work with hospitality, healthcare, retail and B2B teams across Saudi Arabia — connecting bilingual websites, searchable product catalogues, paid acquisition and CRM routing you can verify.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#jeddah-work",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Top Digital Marketing Company on GoodFirms",
    clientLogos: [
      {
        id: "durrat",
        name: "Durrat",
        src: durratLogo,
      },
      {
        id: "oma",
        name: "OMA Computer System Trading",
        src: omaLogo,
      },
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
        name: "Markham",
        src: markhamLogo,
      },
    ],
  },
  problem: {
    eyebrow: "WHY MOST MARKETING FAILS",
    heading: "Clicks aren’t the problem. The gaps between your channels are.",
    intro:
      "Most businesses in Jeddah don’t fail because of low demand — they lose buyers when search, landing pages, language routing and follow-up are handled by separate vendors.",
    listIntro: "Here is where qualified enquiries typically stall:",
    situations: [
      {
        step: "01",
        stage: "Language & Intent Mismatch",
        description:
          "Arabic and English searches in Jeddah carry different buyer expectations, yet campaigns often send both to a single generic homepage.",
      },
      {
        step: "02",
        stage: "Slow or Generic Landing Pages",
        description:
          "Visitors click high-intent Google or Meta ads and land on slow pages without local proof, clear service scope or mobile-first booking paths.",
      },
      {
        step: "03",
        stage: "Broken Attribution",
        description:
          "Ad platforms report clicks and impressions, while calls, WhatsApp chats and CRM deals sit in separate spreadsheets with no revenue link.",
      },
      {
        step: "04",
        stage: "Delayed Follow-Up",
        description:
          "An enquiry arrives during peak business hours in Jeddah and sits unanswered while the buyer messages two competitors.",
      },
    ],
    consequenceBody:
      "When those four pieces are disconnected, cost per lead rises even when demand in Jeddah is strong.",
    diagnosticQuestion:
      "If you doubled your ad spend tomorrow, would your landing pages and sales follow-up convert the extra traffic?",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "We fix the system end to end so every riyal of marketing spend is tied to a real enquiry path.",
  },
  approach: {
    eyebrow: "OUR APPROACH",
    heading: "Build. Grow. Automate. One connected system.",
    supportingStatement:
      "Instead of running isolated campaigns, we align your website foundation, acquisition channels and post-enquiry automation around measurable revenue.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Conversion-Ready Bilingual Websites & Stores",
        summary:
          "Fast Arabic and English service pages, ecommerce storefronts and mobile apps structured around how Jeddah buyers compare options and request quotes.",
        ctaLabel: "Explore Web & App Engineering",
        href: "/saudi-arabia/jeddah/web-design-services",
      },
      {
        id: "grow",
        label: "GROW",
        title: "High-Intent Search, Paid Social & Local SEO",
        summary:
          "Google Ads, Meta Ads and technical SEO built around commercial intent across Al Rawdah, Al Hamra, Obhur and Jeddah’s trade corridors.",
        ctaLabel: "Explore Growth Channels",
        href: "/services/google-ads",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "WhatsApp, CRM Routing & Attribution",
        summary:
          "Instant lead capture, automated WhatsApp/CRM handoff and closed-loop reporting so your sales team responds within minutes.",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "Common Jeddah growth bottlenecks and how we fix them",
    matrixIntro:
      "Each bottleneck requires connecting engineering, acquisition and follow-up rather than tweaking one ad in isolation.",
    matrixRows: [
      {
        problem: "Arabic and English campaigns sending traffic to the same generic page",
        whatChanges:
          "Language-matched landing pages with dedicated messaging, local proof and clear enquiry forms.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Leads arriving in WhatsApp or email without source or service context",
        whatChanges:
          "Structured CRM routing that captures campaign source, service interest and assigns the right owner.",
        capabilities: ["Automate", "Build"],
      },
      {
        problem: "Rising CPCs on Google and Meta with unclear return on spend",
        whatChanges:
          "Conversion tracking tied to qualified enquiries, booked consultations and closed sales.",
        capabilities: ["Grow", "Automate"],
      },
    ],
    closingLine:
      "When Build, Grow and Automate work together, every channel reinforces the next.",
    bridgeLine:
      "Here are the seven core capabilities we connect for businesses in Jeddah.",
  },
  services: {
    anchorId: "jeddah-services",
    eyebrow: "OUR CAPABILITIES",
    heading: "Seven disciplines working as one growth engine.",
    supportingStatement:
      "Every capability is engineered to hand off cleanly to the next — from first search impression to CRM follow-up.",
    items: [
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed: "Wasted spend on broad keywords and unattributed clicks",
        whenYouNeedIt: "You want immediate high-intent enquiries from active Jeddah buyers",
        whatWeDo:
          "Build tightly segmented Arabic and English search campaigns with dedicated landing pages and call/form tracking.",
        whatItShouldImprove: "Qualified lead volume and cost per acquisition",
        ctaLabel: "Explore Google Ads",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed: "Low-quality social leads and ad fatigue",
        whenYouNeedIt: "You need scalable demand generation for clinics, retail, hospitality or ecommerce",
        whatWeDo:
          "Run full-funnel Instagram and Facebook campaigns with creative testing, retargeting and WhatsApp/lead-form integration.",
        whatItShouldImprove: "Lead quality and return on ad spend",
        ctaLabel: "Explore Meta Ads",
        href: "/services/meta-ads",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed: "Low organic visibility for high-value commercial terms",
        whenYouNeedIt: "You want compounding search traffic across Jeddah and Western Province",
        whatWeDo:
          "Execute technical SEO, bilingual content architecture and Google Business Profile optimisation.",
        whatItShouldImprove: "Organic rankings, local map visibility and inbound leads",
        ctaLabel: "Explore SEO",
        href: "/services/seo-services",
      },
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Website Development",
        problemAddressed: "Outdated or slow websites that fail to convert paid traffic",
        whenYouNeedIt: "Visitors browse your site without booking or requesting a quote",
        whatWeDo:
          "Engineer fast, mobile-first Next.js and custom CMS websites built around conversion clarity.",
        whatItShouldImprove: "Page speed, enquiry conversion rate and buyer trust",
        ctaLabel: "Explore Website Development",
        href: "/web-design-services",
      },
      {
        id: "ecommerce-development",
        pillar: "BUILD",
        name: "Ecommerce Development",
        problemAddressed: "Checkout friction and poor product discovery on mobile",
        whenYouNeedIt: "You sell products online across Saudi Arabia and need higher conversion",
        whatWeDo:
          "Build Shopify, WooCommerce and custom storefronts with Mada/Apple Pay/Tabby/Tamara-ready checkout flows.",
        whatItShouldImprove: "Checkout completion rate and average order value",
        ctaLabel: "Explore Ecommerce",
        href: "/services/ecommerce-development",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed: "Disconnected customer booking or loyalty experiences",
        whenYouNeedIt: "Your business needs a dedicated iOS/Android app for customers or field teams",
        whatWeDo:
          "Design and build scalable iOS, Android and cross-platform apps integrated with your backend.",
        whatItShouldImprove: "Customer retention and operational efficiency",
        ctaLabel: "Explore Mobile Apps",
        href: "/saudi-arabia/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "AI & CRM Automation",
        problemAddressed: "Slow manual follow-up and lost enquiries",
        whenYouNeedIt: "Leads arrive faster than your team can qualify and route them",
        whatWeDo:
          "Connect forms, WhatsApp and ad leads directly to your CRM with automated instant responses and reporting.",
        whatItShouldImprove: "Speed-to-lead and pipeline conversion rate",
        ctaLabel: "Explore Automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt: "Not sure which capability to prioritise first?",
    cta: {
      label: "Discuss What Fits Your Business",
      kind: "modal",
    },
    bridgeLine:
      "Different sectors in Jeddah convert in different ways — here is how we adapt.",
  },
  serviceShowcase: {
    id: "jeddah-services",
    eyebrow: "CORE SERVICES",
    heading: "Built to win enquiries, not just impressions.",
    headingAccent: "win enquiries",
    description:
      "Seven core disciplines we connect for businesses in Jeddah — from high-intent Google Ads, Meta Ads and bilingual SEO to conversion-ready websites, ecommerce stores, mobile apps and CRM automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Discuss What Fits Your Business", kind: "modal" },
    cards: [
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Paid Search & Landing Pages",
        title: "Google Ads Management",
        description:
          "Bilingual search campaigns paired with dedicated landing pages and call, WhatsApp and form attribution.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance for Jeddah businesses",
        href: "/services/google-ads",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Creative Testing",
        title: "Meta Ads Management",
        description:
          "Full-funnel Facebook and Instagram campaigns with Arabic/English creative testing and retargeting.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management for Jeddah brands",
        href: "/services/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Technical & Local Search",
        title: "SEO Services",
        description:
          "Technical fixes, local Google Business Profile optimisation and bilingual search pages built to compound.",
        image: seoImg,
        imageAlt: "SEO strategy and organic visibility in Jeddah",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Custom Code & Bilingual Websites",
        title: "Website Development",
        description:
          "Fast, conversion-focused corporate and service websites engineered to turn Jeddah traffic into leads.",
        image: webDesignImg,
        imageAlt: "Website design and development for Jeddah businesses",
        href: "/web-design-services",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "High-converting online stores with mobile-first product pages, local payment gateways and inventory sync.",
        image: ecomImg,
        imageAlt: "Ecommerce development for Jeddah retail brands",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and cross-platform mobile applications built for customer retention and bookings.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Jeddah enterprises",
        href: "/saudi-arabia/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM, WhatsApp & Attribution",
        title: "AI & CRM Automation",
        description:
          "Instant lead routing, WhatsApp follow-up and closed-loop reporting so enquiries never go cold.",
        image: automationImg,
        imageAlt: "Business workflow and CRM automation dashboard",
        href: "/services/automation",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "INDUSTRIES WE SERVE",
    heading: "Built for how Jeddah’s key sectors win customers",
    supportingStatement:
      "From Red Sea trade and logistics to healthcare, hospitality and retail — we tailor the funnel to your buyer journey.",
    rows: [
      {
        id: "healthcare-clinics",
        sector: "Healthcare & Dental Clinics",
        challenge:
          "High ad spend on broad medical terms without tracked patient bookings.",
        approach:
          "Dedicated treatment landing pages, local Google Maps SEO and instant WhatsApp appointment routing.",
        evidenceLabel: "Verified Healthcare Case Study",
        evidenceHref: "/case-studies",
      },
      {
        id: "hospitality-tourism",
        sector: "Hospitality, Resorts & F&B",
        challenge:
          "Dependence on third-party aggregators and low direct booking conversion.",
        approach:
          "Direct-booking landing pages, seasonal Meta & Google Ads and bilingual guest journeys.",
        evidenceLabel: "Hospitality Growth Systems",
        isCapabilityOnly: true,
      },
      {
        id: "retail-ecommerce",
        sector: "Retail & Ecommerce Brands",
        challenge:
          "Cart abandonment on mobile and rising customer acquisition costs.",
        approach:
          "Conversion-optimised storefronts, Shopping & Meta catalog campaigns and automated cart recovery.",
        evidenceLabel: "Verified Ecommerce Case Study",
        evidenceHref: "/case-studies",
      },
      {
        id: "logistics-b2b",
        sector: "Logistics, Trading & Industrial B2B",
        challenge:
          "Incomplete RFQs and slow routing between marketing forms and account managers.",
        approach:
          "Structured service catalogues, technical SEO and CRM-connected quotation workflows.",
        evidenceLabel: "Verified B2B Case Study",
        evidenceHref: "/case-studies",
      },
      {
        id: "real-estate-construction",
        sector: "Real Estate & Commercial Developments",
        challenge:
          "High volume of unqualified clicks with low site-visit bookings.",
        approach:
          "Lead-qualification funnels, Arabic/English ad segmentation and automated sales follow-up.",
        evidenceLabel: "Property Lead Generation",
        isCapabilityOnly: true,
      },
    ],
    cta: {
      label: "Explore Our Industries",
      kind: "link",
      href: "/industries",
    },
    bridgeLine:
      "Here is how we take a Jeddah business from audit to measurable scale.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "A structured five-stage rollout from audit to scale",
    supportingStatement:
      "Every engagement starts with diagnosing where enquiries leak before scaling ad spend.",
    stages: [
      {
        number: "01",
        title: "Journey & Tracking Audit",
        whatHappens:
          "We audit your website, ad accounts, analytics, call/WhatsApp tracking and competitor positioning in Jeddah.",
        whatToExpect:
          "A clear diagnostic showing where leads are lost and what to fix first.",
        image: processAuditImg,
      },
      {
        number: "02",
        title: "Bilingual Architecture & Funnel Plan",
        whatHappens:
          "We map Arabic and English keyword intent, landing page structure and CRM routing rules.",
        whatToExpect:
          "An actionable roadmap tying channels, pages and follow-up together.",
        image: processTeamImg,
      },
      {
        number: "03",
        title: "Build & Conversion Engineering",
        whatHappens:
          "We build or upgrade your landing pages, website or ecommerce store with clean event tracking.",
        whatToExpect:
          "Fast, mobile-first pages ready to convert paid and organic traffic.",
        image: processWebImg,
      },
      {
        number: "04",
        title: "Campaign Launch & Automation",
        whatHappens:
          "We launch Google Ads, Meta Ads and SEO workflows connected directly to your CRM and WhatsApp.",
        whatToExpect:
          "Live attribution showing cost per lead and response speed.",
        image: processAnalyticsImg,
      },
      {
        number: "05",
        title: "Optimise & Scale",
        whatHappens:
          "We refine bids, creatives, search terms and landing pages based on actual sales quality.",
        whatToExpect:
          "Predictable lead flow and lower cost per acquired customer.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "See how this connected approach performed across real client engagements.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "Measured outcomes from connected marketing systems",
    supportingStatement:
      "Explore verified results where fixing website architecture, tracking and paid acquisition together drove real commercial growth.",
    caseStudies: [
      {
        id: "oma-computer-systems",
        title: "OMA Computer Systems: turning a 2,000+ SKU catalogue into qualified B2B orders",
        client: "OMA Computer Systems",
        locationLabel: "GCC & Saudi Arabia",
        isLocalCity: false,
        headlineMetric: "2,000+",
        headlineMetricLabel: "Products structured into a searchable digital storefront",
        secondaryMetrics: [
          { value: "B2B + Retail", label: "Dual buyer journey" },
          { value: "Searchable", label: "Spec-led catalogue" },
        ],
        challenge:
          "Buyers struggled to find specific hardware configurations and submit accurate quotation requests online.",
        whatChanged:
          "We engineered a fast, searchable storefront with structured product specifications and streamlined enquiry flows.",
        measuredOutcome:
          "Buyers could locate exact SKUs and send actionable enquiries directly to the sales team.",
        whyItMatters:
          "When buyers can verify specifications immediately, sales cycles shorten and enquiry quality rises.",
        ctaLabel: "View Case Studies",
        href: "/case-studies",
        image: saudiWebDesignImg,
        imageAlt: "OMA Computer Systems digital storefront and product architecture",
      },
      {
        id: "tumblewash",
        title: "TumbleWash: scaling local service bookings with Google Ads & landing pages",
        client: "TumbleWash",
        locationLabel: "Local Services",
        isLocalCity: false,
        headlineMetric: "3.4x",
        headlineMetricLabel: "Increase in qualified service bookings",
        secondaryMetrics: [
          { value: "Tracked", label: "Call & form attribution" },
          { value: "Dedicated", label: "Conversion landing pages" },
        ],
        challenge:
          "Ad spend was generating clicks without consistent local booking attribution.",
        whatChanged:
          "We rebuilt the landing experience, tightened keyword intent and connected call/form conversion tracking.",
        measuredOutcome:
          "Consistent growth in tracked bookings and lower cost per acquisition.",
        whyItMatters:
          "Connecting ad intent directly to a focused booking page turns local search into predictable revenue.",
        ctaLabel: "Read TumbleWash Case Study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: processDashboardImg,
        imageAlt: "TumbleWash campaign and booking performance dashboard",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Good reporting should match what your sales team experiences every day.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "Why businesses choose one connected team over separate agencies",
    supportingStatement:
      "When your web developer, ad buyer and CRM team work in silos, every handoff leaks leads. Here is what changes when one team owns the system:",
    points: [
      {
        lead: "Your ads and landing pages are built together.",
        body: "We don’t send paid clicks to a generic homepage — every campaign has a matched, fast-loading destination.",
      },
      {
        lead: "Bilingual Arabic & English journeys are planned from day one.",
        body: "Search terms, ad copy, landing pages and sales routing align across both languages.",
      },
      {
        lead: "Attribution connects clicks to real enquiries.",
        body: "Calls, WhatsApp clicks and form submissions are tracked back to the exact campaign and keyword.",
      },
      {
        lead: "One accountable partner across Build, Grow and Automate.",
        body: "No finger-pointing between your web vendor, SEO freelancer and media buyer.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  thinking: {
    eyebrow: "HOW WE THINK",
    heading: "Traffic without conversion infrastructure is wasted budget",
    paragraphs: [
      "Most agencies start by asking for ad budget. We start by looking at what happens after someone clicks — how fast the page loads on mobile in Jeddah, whether the offer is clear in Arabic and English, and how quickly your team receives and answers the enquiry.",
    ],
    image: automationImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "SERVING JEDDAH",
    heading: "Digital growth built for Jeddah’s commercial pace",
    paragraphs: [
      "Jeddah’s market blends fast-moving consumer brands, healthcare clinics, hospitality destinations and Red Sea B2B trade. Buyers compare options quickly on mobile and expect instant responses via web forms or WhatsApp.",
      "We structure your bilingual search visibility, paid campaigns and automated CRM follow-up so your business captures demand across Al Rawdah, Al Hamra, Tahlia Street, Obhur and beyond.",
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "Here are the questions Jeddah businesses ask before starting.",
    image: jeddahHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions about digital marketing in Jeddah",
    items: [
      {
        question:
          "Should we run our Jeddah Google Ads and Meta Ads in Arabic, English or both?",
        answer:
          "In Jeddah, most high-performing accounts run both — with separate ad groups and language-matched landing pages so Arabic searches land on Arabic pages and English searches land on English pages.",
      },
      {
        question: "Can you integrate WhatsApp enquiries with our CRM and ad tracking?",
        answer:
          "Yes. We set up tracked WhatsApp and form conversion events so you know which campaigns generate real conversations, and route those leads directly into your CRM.",
      },
      {
        question: "How long does it take to see results in Jeddah?",
        answer:
          "Google Ads and Meta Ads can start generating tracked enquiries within the first 2–4 weeks once landing pages and tracking are live. SEO compounds over 3–6 months as technical fixes and bilingual content take hold.",
      },
      {
        question: "Do we need a full website rebuild before running ads?",
        answer:
          "Not always. If your main site is slow or hard to update, we can launch dedicated high-converting landing pages first while planning a broader rebuild separately.",
      },
      {
        question: "Do you work with ecommerce stores using Mada, Apple Pay, Tabby or Tamara?",
        answer:
          "Yes. We build and optimise Shopify, WooCommerce and custom ecommerce stores configured for Saudi payment gateways and mobile-first checkout.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "LET'S TALK",
    heading: "Ready to fix the gaps between clicks and customers in Jeddah?",
    body: "Share your website and goals. We’ll review where your current funnel is losing enquiries and outline what to fix first.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
