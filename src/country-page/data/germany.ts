import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  destatisEcommerce: {
    label: "Statistisches Bundesamt (Destatis), E-Commerce & ICT Household Survey",
    url: "https://www.destatis.de/EN/Themes/Society-Environment/Income-Consumption-Living-Conditions/Use-Information-Communication-Technologies/_node.html",
  },
  destatisSme: {
    label: "Statistisches Bundesamt (Destatis), Small and Medium-sized Enterprises (SMEs) in Germany",
    url: "https://www.destatis.de/EN/Themes/Economic-Sectors-Enterprises/Enterprises/Small-Sized-Enterprises-Medium-Sized-Enterprises/_node.html",
  },
  bundesbankPayments: {
    label: "Deutsche Bundesbank, Payment Behaviour in Germany",
    url: "https://www.bundesbank.de/en/tasks/cash-management/payment-behaviour",
  },
  bitkomAi: {
    label: "Bitkom, AI & Digital Commerce in Germany",
    url: "https://www.bitkom.org/EN",
  },
  gdpr: {
    label: "European Union, General Data Protection Regulation (GDPR / DSGVO)",
    url: "https://gdpr-info.eu/",
  },
};

const germany: CountryPageData = {
  slug: "germany",
  country: "Germany",

  seo: {
    title: "Bixeltek Germany | Websites, Apps, ERP Integrations & Digital Marketing",
    description:
      "Bixeltek builds GDPR-aware websites, mobile apps, and SAP, Oracle NetSuite & ERPNext integrations alongside Google Ads, SEO, and managed hosting for businesses across Germany and the DACH region.",
    canonical: "https://bixeltek.com/germany",
    locale: "en_DE",
    hreflang: "en-DE",
    keywords: [
      "digital marketing agency Germany",
      "web and mobile app development Germany",
      "SAP Oracle NetSuite ERPNext integration Germany",
      "Google Ads agency Germany",
      "SEO agency DACH",
      "GDPR compliant web development Germany",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Germany", href: "/germany" },
    ],
    schema: {
      name: "Bixeltek",
      areaServed: "Germany",
      slogan: "Build. Grow. Automate.",
    },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | GERMANY & DACH",
    h1: "Digital systems built for German precision and DACH growth.",
    highlight: "German precision and DACH growth.",
    lead:
      "Active since 2021 and a certified Google Partner, Bixeltek helps businesses across Germany and the DACH region build fast web and mobile applications, connect SAP, Oracle NetSuite, and ERPNext workflows, and run measurable Google Ads and SEO campaigns.",
    body: [
      "In Germany, buyers evaluate trust, compliance, and technical reliability before they ever submit an inquiry. A slow website, disconnected ERP data, or uncoordinated ad spend quietly leaks pipeline.",
      "We deliver in both German and English, combining web and mobile app engineering, security and server management, ERP integrations, and performance marketing under one accountable team.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "germany-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "EUR 149", from: "via SEPA, Klarna, or Apple Pay" },
      chat: {
        name: "New inquiry",
        greetings: ["Hallo", "Guten Tag", "Hello"],
        reply: "Hallo! Können wir ein Beratungsgespräch vereinbaren?",
      },
      search: {
        query: "IT-Dienstleister in München",
        result: "Your business",
        meta: "Geöffnet · Route · Anrufen",
      },
      reminder: {
        title: "Follow-up sent",
        text: "Terminbestätigung: Ihr Gespräch findet morgen um 10:00 Uhr statt",
      },
      note: "",
    },
  },

  /* 2 · GERMANY RIGHT NOW */
  now: {
    eyebrow: "Germany, right now",
    h2: "Europe's largest economy expects digital reliability from the first click.",
    highlight: "digital reliability from the first click.",
    stats: [
      {
        value: 81.4,
        decimals: 1,
        suffix: "%",
        caption: "of internet users aged 16–74 in Germany ordered goods or services online over a 12-month period.",
        source: SRC.destatisEcommerce,
      },
      {
        value: 55,
        suffix: "%",
        caption: "of everyday point-of-sale transactions in Germany are now cashless, overtaking cash for the first time.",
        source: SRC.bundesbankPayments,
      },
      {
        value: 57,
        suffix: "%",
        caption: "of companies in Germany actively use AI across operations, marketing, and customer service.",
        source: SRC.bitkomAi,
      },
      {
        value: 99.3,
        decimals: 1,
        suffix: "%",
        caption: "of enterprises in Germany are SMEs (Mittelstand), making differentiation and local visibility essential.",
        source: SRC.destatisSme,
      },
    ],
    body:
      "German buyers compare carefully, read technical specifications, and expect transparent pricing in EUR alongside strict GDPR compliance. Whether you serve B2B buyers in Baden-Württemberg or consumers across the DACH region, your digital foundation has to earn trust immediately.",
  },

  /* 3 · PROBLEMS */
  problems: {
    eyebrow: "Sound familiar?",
    h2: "Where German and DACH businesses lose momentum online.",
    intro:
      "From disconnected ERP systems to underperforming Google Ads and missing bilingual experiences, small gaps compound across sales and operations.",
    items: [
      {
        quote: "Local and regional buyers find competitors on Google before they see you.",
        icon: "map-pin",
        tone: "violet",
        solution:
          "We strengthen your German and English SEO, Google Business Profile, and structured service pages so high-intent DACH buyers find you first.",
      },
      {
        quote: "Your website and ERP live in separate worlds.",
        icon: "workflow",
        tone: "mint",
        solution:
          "We integrate your storefront, CRM, and portals with SAP, Oracle NetSuite, or ERPNext so orders, inventory, and customer records stay synchronized.",
      },
      {
        quote: "Google Ads spend climbs, but qualified B2B or B2C leads stay flat.",
        icon: "megaphone",
        tone: "peach",
        solution:
          "As a Google Partner, we restructure campaigns around high-intent German and English search terms, conversion-focused landing pages, and clean tracking.",
      },
      {
        quote: "Visitors land on your site but hesitate to request a quote.",
        icon: "gauge",
        tone: "blue",
        solution:
          "We build fast, mobile-ready web applications with clear EUR pricing, transparent Impressum and privacy notices, and frictionless inquiry flows.",
      },
      {
        quote: "Security updates, backups, and server uptime fall on an already stretched team.",
        icon: "shield",
        tone: "rose",
        solution:
          "We provide ongoing security hardening, server management, monitoring, and backup routines so your web and mobile platforms stay reliable.",
      },
      {
        quote: "Your team still copies leads and invoices manually between tools.",
        icon: "sheet",
        tone: "violet",
        solution:
          "We automate lead routing, CRM updates, appointment confirmations, and reporting workflows to eliminate repetitive manual entry.",
      },
      {
        quote: "International visitors bounce because your site only works in one language.",
        icon: "languages",
        tone: "peach",
        solution:
          "We design and maintain native German and English experiences—not awkward machine translations—across pages, forms, and checkout.",
      },
      {
        quote: "Customers want to pay with familiar German methods, not just credit cards.",
        icon: "credit-card",
        tone: "blue",
        solution:
          "We configure EUR checkouts supporting SEPA Direct Debit, Klarna, PayPal, Apple Pay, Google Pay, and major cards.",
      },
      {
        quote: "Appointments and consultations get lost across emails and spreadsheets.",
        icon: "calendar",
        tone: "violet",
        solution:
          "We implement structured booking flows with calendar sync, automated confirmations, and reminder sequences.",
      },
      {
        quote: "You need a custom mobile app, not another generic web template.",
        icon: "smartphone",
        tone: "mint",
        solution:
          "We engineer custom iOS, Android, and cross-platform web and mobile applications tailored to your workflows and customers.",
      },
      {
        quote: "Cookie banners and consent forms slow down tracking or create compliance doubt.",
        icon: "lock",
        tone: "rose",
        solution:
          "We implement GDPR- and TDDDG-aware consent management, server-side measurement, and clean form opt-ins in coordination with your legal counsel.",
      },
      {
        quote: "Multiple agencies handle your site, ads, and hosting without talking to each other.",
        icon: "users",
        tone: "violet",
        solution:
          "We bring development, cloud operations, ERP integration, and search marketing together under one coordinated roadmap.",
      },
    ],
    outro: "If even one of these bottlenecks sounds familiar, let's look at your current setup together.",
    cta: { label: "Tell us about your business", source: "germany-problems", href: "#start" },
  },

  /* 4 · BUILD. GROW. AUTOMATE. */
  pillars: {
    eyebrow: "Build. Grow. Automate.",
    h2: "Three stages engineered to work as one system.",
    intro: [
      "Build establishes a fast, compliant, bilingual digital foundation. Grow brings qualified German and English demand through Google Ads, SEO, and AI search visibility. Automate connects your customer touchpoints with SAP, Oracle NetSuite, ERPNext, and CRM workflows.",
      "You can start with the stage that solves your biggest bottleneck today and expand cleanly from there.",
    ],
    stages: [
      {
        name: "Build",
        tone: "violet",
        icon: "hammer",
        kicker: "Stage one",
        purpose: "Websites, mobile apps, and managed infrastructure built for reliability.",
        items: [
          "Custom web and mobile app development (iOS, Android, Next.js, WordPress, WooCommerce)",
          "Bilingual German and English architecture",
          "EUR checkout with SEPA, Klarna, PayPal, Apple Pay, and Google Pay",
          "Security hardening and managed server operations",
          "GDPR-aware forms, consent banners, and accessibility (BFSG / WCAG)",
        ],
        connectLabel: "Why it comes first",
        connect:
          "Paid campaigns and organic search only pay off when visitors land on a fast, trustworthy platform that converts in their language and currency.",
      },
      {
        name: "Grow",
        tone: "peach",
        icon: "trending",
        kicker: "Stage two",
        purpose: "Capture high-intent demand across Germany and the DACH market.",
        items: [
          "Google Ads management by a certified Google Partner",
          "Technical and local SEO in German and English",
          "AI search visibility and structured schema markup",
          "Conversion-focused landing pages in EUR",
          "DACH seasonal and trade-fair campaign planning",
        ],
        connectLabel: "How it connects",
        connect:
          "Grow sends qualified prospects straight into the pages and tracking built in Stage One, with every conversion measured cleanly.",
      },
      {
        name: "Automate",
        tone: "mint",
        icon: "workflow",
        kicker: "Stage three",
        purpose: "Connect sales, ERP, and operations without manual bottlenecks.",
        items: [
          "SAP, Oracle NetSuite, and ERPNext integrations",
          "CRM lead routing and automated follow-up",
          "Consent-recorded email and messaging workflows",
          "Order, inventory, and invoicing synchronization",
          "Clear executive dashboards and attribution",
        ],
        connectLabel: "How it connects",
        connect:
          "Automate ensures every inquiry from Grow is routed, logged in your ERP or CRM, and followed up consistently.",
      },
    ],
    example: {
      label: "For example, a German B2B machinery or industrial supplier",
      steps: [
        {
          stage: "Build",
          text: "launches a fast bilingual German/English product portal with technical spec sheets, GDPR-compliant quote forms, and managed European hosting.",
        },
        {
          stage: "Grow",
          text: "captures procurement and engineering searches across Germany, Austria, and Switzerland through targeted Google Ads and technical SEO.",
        },
        {
          stage: "Automate",
          text: "syncs qualified quote requests directly into SAP, Oracle NetSuite, or ERPNext and triggers instant follow-up with the right regional sales engineer.",
        },
      ],
    },
  },

  /* 5 · DATA, MARKETING AND CONSUMER RULES (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "GDPR, TDDDG & German digital compliance",
    h2: "What German data protection and digital rules mean for your stack.",
    body: [
      "Operating online in Germany means respecting strict standards: the EU General Data Protection Regulation (GDPR / DSGVO), the Telecommunications Digital Services Data Protection Act (TDDDG) governing cookies and tracking, the German Commercial Code / Digitale-Dienste-Gesetz (DDG) Impressum requirements, and the Barrierefreiheitsstärkungsgesetz (BFSG) implementing the European Accessibility Act.",
      "We build privacy-by-design into your forms, analytics, and server infrastructure, while your legal counsel or Datenschutzbeauftragter confirms the exact legal wording for your business.",
    ],
    phasesIntro: "Key compliance pillars for digital businesses in Germany:",
    phases: [
      {
        date: "25 May 2018",
        iso: "2018-05-25",
        title: "GDPR (DSGVO) enforcement",
        text: "Requires lawful basis, clear privacy notices, data minimization, and documented consent for personal data processing across the EU.",
      },
      {
        date: "14 May 2024",
        iso: "2024-05-14",
        title: "TDDDG & DDG updates",
        text: "Updated German rules for cookie/device-storage consent (TDDDG) and mandatory business imprint disclosures (DDG Impressumspflicht).",
      },
      {
        date: "28 Jun 2025",
        iso: "2025-06-28",
        title: "BFSG accessibility duties",
        text: "Germany's Accessibility Strengthening Act requires covered e-commerce, banking, and consumer digital services to meet accessibility standards.",
      },
    ],
    penaltiesIntro: "Why technical compliance matters from day one:",
    penalties: [
      {
        amount: "Up to EUR 20 million or 4% of global turnover",
        text: "maximum administrative fine under GDPR for serious data protection infringements, whichever is higher",
      },
      {
        amount: "Cease-and-desist & regulatory scrutiny",
        text: "for missing Impressum details, non-compliant cookie banners, or unsolicited email marketing without documented double opt-in",
      },
    ],
    penaltyNote:
      "We engineer the technical controls—consent management, EU-friendly hosting configurations, and accessible UI—while your legal advisor or data protection officer signs off on legal requirements.",
    helpTitle: "What we configure technically",
    help: [
      "GDPR- and TDDDG-aware cookie consent banners integrated with Google Tag Manager",
      "Double opt-in (DOI) workflows for newsletters and lead magnets",
      "Structured Impressum and Datenschutzerklärung page templates",
      "Secure server management, SSL/TLS hardening, and role-based access control",
      "WCAG-aligned accessible interfaces for BFSG readiness",
      "Clean data flows between web forms, CRM, and SAP / Oracle NetSuite / ERPNext",
    ],
    disclaimer:
      "We are a technology and marketing partner, not a law firm. We implement technical compliance controls in coordination with your legal counsel.",
    cta: { label: "Review my technical setup", source: "germany-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How buyers discover you now",
    h2: "Your next DACH customer may ask an AI before they open Google.",
    body: [
      "More than half of companies in Germany already use AI tools, and B2B and consumer buyers increasingly ask ChatGPT, Gemini, and Perplexity to shortlist vendors, compare software, or find local specialists.",
      "If your website lacks clear German and English service pages, structured schema, and consistent company details, AI assistants may overlook you or summarize outdated information.",
      "We optimize your site for both traditional Google Search and AI-powered discovery so your business is accurately represented wherever buyers research.",
    ],
    testTitle: "Test what AI says about your business today.",
    steps: [
      "Open ChatGPT, Gemini, or Perplexity in German and English.",
      "Ask a buyer question such as 'Bester Steuerberater in München' or 'SAP integration partner in Germany'.",
      "Check whether your company appears and whether your services, location, and strengths are described accurately.",
    ],
    whatWeDo:
      "We structure your German and English service pages, implement clean Schema.org markup, align your Google Business Profile and directory citations, and build authoritative content that both search engines and AI systems can parse accurately.",
    mock: {
      prompt: "Reliable web & ERP partner in Germany",
      answers: [
        "Clear German & English service architecture",
        "Verified Google Partner & transparent technical scope",
        "Consistent company details and structured schema",
      ],
    },
    disclaimer:
      "No agency can guarantee placement in AI-generated answers. We strengthen the technical structure, content clarity, and authority signals that help discovery platforms understand your business.",
    cta: {
      label: "Check My Online Visibility",
      source: "germany-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal & B2B planning",
    h2: "Plan around Germany's retail peaks and trade-fair calendar.",
    intro:
      "In Germany, demand follows distinct rhythms: Q1 budget cycles and industrial trade fairs like Hannover Messe, spring retail, summer holiday slowdowns in July and August, Back-to-School, Black Friday and Cyber Week, and the Weihnachtsgeschäft (Christmas trading season) through December.",
    scope: {
      label: "DACH commercial rhythm",
      text: "B2B pipelines often peak around Q1 planning, spring/autumn industry expos, and Q4 budget wrap-up, while consumer e-commerce surges across Cyber Week and Advent.",
      source: SRC.destatisEcommerce,
    },
    insights: [
      {
        value: 81.4,
        suffix: "%",
        label: "of German internet users aged 16–74 shop online, expecting fast mobile pages and familiar EUR payment options (Destatis)",
        visual: "basket",
        meaningTitle: "Prepare checkout and speed early",
        meaning: "Ensure SEPA, Klarna, PayPal, and mobile wallets work seamlessly before peak seasonal campaigns launch.",
      },
      {
        value: 57,
        suffix: "%",
        label: "of companies in Germany actively use AI, raising the bar for campaign speed, search visibility, and automation (Bitkom)",
        visual: "growth",
        meaningTitle: "Outpace slower competitors",
        meaning: "Combine seasonal Google Ads with automated CRM and ERP follow-up so inquiries convert while demand is high.",
      },
    ],
    caveat: "Every sector has its own peak—from B2B manufacturing expos to healthcare clinics and retail.",
    planTitle: "How we plan a campaign cycle",
    plan: [
      { phase: "Before", title: "Audit & prepare", text: "Align landing pages, German/English copy, EUR pricing, and tracking before budgets ramp up." },
      { phase: "Before", title: "Connect systems", text: "Verify form routing, CRM tags, and ERP sync so no surge in leads gets dropped." },
      { phase: "During", title: "Manage & optimize", text: "Monitor Google Ads bids, search terms, and server performance in real time." },
      { phase: "After", title: "Measure & refine", text: "Review cost per qualified lead, conversion rates, and pipeline impact to guide the next quarter." },
    ],
    note: "Tell us your industry and target regions across Germany, Austria, or Switzerland, and we will map a realistic quarterly plan.",
    cta: { label: "Plan my next quarter", source: "germany-calendar", href: "#start" },
  },

  /* 8 · BEYOND ONE CITY */
  metros: {
    eyebrow: "Across Germany & DACH",
    h2: "Strong businesses operate far beyond Berlin alone.",
    tiers: [
      { label: "SMEs (Mittelstand)", value: 99.3, tone: "violet" },
      { label: "Online shoppers", value: 81.4, tone: "blue" },
      { label: "Cashless POS share", value: 55, tone: "peach" },
    ],
    cod: {
      value: 99.3,
      label: "of enterprises in Germany are SMEs across regional hubs",
      body: "From industrial Mittelstand leaders in Baden-Württemberg and Bavaria to logistics in Hamburg, finance in Frankfurt, and startups in Berlin, Germany's economy is deeply polycentric.",
      source: SRC.destatisSme,
    },
    approach:
      "We tailor local SEO, Google Ads geo-targeting, and bilingual messaging to the specific Länder and DACH regions where your buyers actually sit.",
    cta: { label: "Discuss my target regions", source: "germany-regions", href: "#start" },
  },

  /* 9 · BUILT FOR GERMANY */
  local: {
    eyebrow: "Built for Germany",
    h2: "Engineered for how German and DACH customers evaluate and buy.",
    intro: "Templates built for other markets miss German expectations around privacy, payments, language, and technical depth.",
    leftLabel: "In Germany...",
    rightLabel: "So we...",
    rows: [
      {
        icon: "wallet",
        inCountry: "Buyers expect EUR pricing and local payment methods beyond credit cards.",
        soWe: "Configure EUR checkouts with SEPA Direct Debit, Klarna, PayPal, Apple Pay, Google Pay, and invoice/B2B payment flows.",
      },
      {
        icon: "lock",
        inCountry: "GDPR (DSGVO), TDDDG cookie rules, and Impressumspflicht are strictly enforced.",
        soWe: "Build consent-first tracking, double opt-in forms, and structured legal/privacy page architecture from the start.",
      },
      {
        icon: "languages",
        inCountry: "Domestic buyers expect natural German, while international teams often operate in English.",
        soWe: "Deliver native German and English web experiences, ads, and support—without awkward automated translations.",
      },
      {
        icon: "workflow",
        inCountry: "Established companies run core operations on SAP, Oracle NetSuite, or ERPNext.",
        soWe: "Build reliable API and middleware integrations connecting your website, e-commerce store, or mobile app directly to your ERP.",
      },
      {
        icon: "shield",
        inCountry: "Downtime, slow hosting, or security gaps quickly erode B2B and consumer trust.",
        soWe: "Provide proactive server management, security patching, SSL/TLS hardening, and automated backups.",
      },
      {
        icon: "megaphone",
        inCountry: "Search competition in major German cities requires disciplined ad spend.",
        soWe: "Run Google Partner-certified Google Ads and technical SEO focused on qualified leads rather than vanity clicks.",
      },
    ],
  },

  /* 10 · INDUSTRIES WE SERVE */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Digital solutions for German and DACH businesses.",
    intro:
      "From Mittelstand manufacturers and B2B SaaS teams to clinics, e-commerce brands, and professional services, we build systems that fit how you operate.",
    items: [
      {
        icon: "factory",
        who: "Mittelstand manufacturers & industrial suppliers",
        start: "Connect product portals and B2B quote workflows with SAP, Oracle NetSuite, or ERPNext and capture DACH search demand.",
      },
      {
        icon: "shopping-bag",
        who: "E-commerce & direct-to-consumer brands",
        start: "Build fast EUR storefronts with SEPA, Klarna, and mobile wallets, backed by Google Ads and retention automation.",
      },
      {
        icon: "stethoscope",
        who: "Clinics, dental practices & healthcare providers",
        start: "Increase local patient visibility, streamline online appointment booking, and respect strict patient data privacy.",
      },
      {
        icon: "briefcase-business",
        who: "B2B SaaS, IT & consulting firms",
        start: "Communicate complex technical value clearly in German and English and generate qualified enterprise demos.",
      },
      {
        icon: "building-2",
        who: "Construction, engineering & real estate",
        start: "Showcase completed projects, capture regional quote requests, and automate lead routing to project managers.",
      },
      {
        icon: "scale",
        who: "Tax advisors, law firms & financial services",
        start: "Build authoritative, compliant websites that attract high-trust regional and national mandates.",
      },
      {
        icon: "graduation-cap",
        who: "Training institutes & EdTech platforms",
        start: "Organize course catalogs, simplify student registrations, and automate inquiry follow-up.",
      },
      {
        icon: "store",
        who: "Regional retail, showrooms & multi-location businesses",
        start: "Improve Google Maps visibility across German cities and turn local searches into showroom visits.",
      },
    ],
    footnote: {
      stat: "99.3%",
      text: "SMEs (Mittelstand) represent 99.3% of enterprises in Germany according to Destatis.",
      source: SRC.destatisSme,
      close: "Whether you are a specialized Mittelstand firm or a growing multi-market brand, we tailor the architecture to your exact operational needs.",
    },
  },

  /* 11 · HOW WE WORK */
  process: {
    eyebrow: "How we work",
    h2: "Our Five-Step Process for Predictable Delivery",
    steps: [
      {
        title: "Discuss",
        text: "We review your current website, apps, ERP/CRM stack, and acquisition channels in German or English.",
        get: "A clear diagnostic summary of technical gaps and growth opportunities.",
      },
      {
        title: "Plan",
        text: "We map out architecture, integrations, timelines, and priorities with transparent EUR scoping.",
        get: "A written roadmap and fixed-scope or retainer proposal in EUR.",
      },
      {
        title: "Build",
        text: "We engineer your website, mobile app, security hardening, and SAP / Oracle NetSuite / ERPNext integrations.",
        get: "Staging access, regular milestones, and thorough pre-launch QA.",
      },
      {
        title: "Grow and automate",
        text: "We launch Google Ads, SEO, and automated CRM/ERP lead workflows so demand converts cleanly.",
        get: "Live campaigns, verified conversion tracking, and automated follow-up.",
      },
      {
        title: "Optimize",
        text: "We monitor server health, search performance, and conversion data every month.",
        get: "Plain-language monthly reporting and continuous optimization.",
      },
    ],
  },

  /* 12 · WHY CHOOSE US */
  whyChooseUs: {
    eyebrow: "Why businesses choose Bixeltek",
    h2: "Engineering, ERP integration, and Google Partner marketing under one roof.",
    intro:
      "Active since 2021, Bixeltek bridges the gap between software engineering, infrastructure security, and measurable customer acquisition.",
    items: [
      {
        title: "Bilingual German & English execution.",
        description:
          "We communicate and build in both German and English so your domestic customers and international stakeholders stay aligned.",
      },
      {
        title: "Google Partner expertise since 2021.",
        description:
          "Certified Google Ads and SEO strategies focused on qualified DACH pipeline, not vanity impressions.",
      },
      {
        title: "Deep ERP & systems integration.",
        description:
          "We connect web and mobile frontends directly to SAP, Oracle NetSuite, and ERPNext to eliminate manual data silos.",
      },
      {
        title: "Security & managed server reliability.",
        description:
          "Ongoing server management, security updates, and performance monitoring keep your digital infrastructure resilient.",
      },
      {
        title: "GDPR-aware technical architecture.",
        description:
          "Consent management, double opt-in workflows, and clean data handling built with German privacy expectations in mind.",
      },
      {
        title: "Full asset ownership.",
        description:
          "Your domains, source code, cloud servers, ad accounts, and customer data remain 100% in your company's name.",
      },
    ],
  },

  /* 13 · REAL PROJECTS (shared real Bixeltek case studies) */
  projects: {
    eyebrow: "Real projects",
    h2: "Work we've done. Solutions we've delivered.",
    intro:
      "Explore how we have approached real-world e-commerce, mobile app, and web platform engagements.",
    projects: [
      {
        name: "Guerr",
        industry: "D2C Apparel & Mobile Commerce",
        image: guerrImg,
        imageAlt: "Guerr mobile commerce storefront and admin platform",
        challenge:
          "Guerr needed a custom direct-to-consumer commerce platform with secure mobile checkout, abandoned-cart recovery, and an admin sales dashboard.",
        approach:
          "We built Android and iOS apps on a custom Medusa commerce backend with OTP-secured checkout, payment gateway integration, affiliate workflows, and a custom admin panel.",
        services: ["Custom Medusa Backend", "Android & iOS Apps", "Secure Mobile Checkout", "Affiliate Workflows"],
        caseStudyHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        name: "OMA Computer Systems",
        industry: "IT Hardware & Retail Ecommerce",
        image: omaImg,
        imageAlt: "OMA Computer Systems WooCommerce storefront",
        challenge:
          "OMA Computer Systems needed to bring a 2,000+ product hardware catalogue online with structured navigation and reliable product discovery.",
        approach:
          "We built a scalable WooCommerce foundation with clean category architecture, attribute filtering, and fast product lookup across the full catalogue.",
        services: ["WooCommerce Store", "2,000+ Product Architecture", "Product Discovery UX", "WordPress Foundation"],
        caseStudyHref: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
      {
        name: "Cloud Upskill",
        industry: "EdTech & Technical Training",
        image: cloudUpskillImg,
        imageAlt: "Cloud Upskill WordPress website for course discovery",
        challenge:
          "Cloud Upskill needed to organize a technical training portfolio into a clearer digital experience that guides prospective learners to enquire.",
        approach:
          "We structured their course catalog, learner-support content, and direct enquiry paths on a clean, fast WordPress website.",
        services: ["WordPress Website", "Course Discovery Architecture", "Enquiry Path Optimization"],
        caseStudyHref: "/case-studies/cloud-upskill-wordpress-website-case-study",
      },
    ],
  },

  /* 14 · STANDARD */
  standard: {
    eyebrow: "Our commitments",
    h2: "The Bixeltek standard.",
    points: [
      { title: "Transparent EUR scoping.", description: "Clear proposals in EUR with third-party hosting, licensing, and ad spend separated cleanly." },
      { title: "Honest reporting.", description: "We share real conversion and pipeline numbers, including what needs adjustment." },
      { title: "Full client ownership.", description: "Your code, servers, domains, and Google Ads accounts stay registered in your name." },
      { title: "Security first.", description: "Proactive patching, backups, and server monitoring are built into how we maintain platforms." },
      { title: "Bilingual collaboration.", description: "Work with our team in English or German with clear, direct points of contact." },
      { title: "No unrealistic guarantees.", description: "We never promise overnight rankings—we build durable technical and marketing foundations." },
    ],
  },

  /* 15 · PROOF (hidden until permissioned Germany case studies are added) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Across Germany & the DACH region",
    h2: "Regional markets we support across Germany.",
    intro: "We tailor search, language, and technical delivery to the regional business hubs where your customers operate.",
    clusters: [
      {
        region: "Bavaria & Baden-Württemberg",
        cities: ["Munich", "Stuttgart", "Nuremberg", "Augsburg", "Karlsruhe"],
        languages: ["German", "English"],
        text: "Engineering, Mittelstand manufacturing, automotive, and enterprise IT hubs where technical credibility, SAP/ERP integrations, and bilingual B2B lead generation matter most.",
      },
      {
        region: "Berlin & Brandenburg",
        cities: ["Berlin", "Potsdam"],
        languages: ["German", "English"],
        text: "Fast-moving SaaS, digital commerce, and international service companies that need rapid web and mobile product iteration alongside scalable Google Ads.",
      },
      {
        region: "North Rhine-Westphalia & Hesse",
        cities: ["Frankfurt", "Cologne", "Düsseldorf", "Dortmund", "Essen"],
        languages: ["German", "English"],
        text: "Finance, logistics, trade fairs, and dense B2B/B2C service corridors requiring high-trust compliance, local SEO, and automated lead routing.",
      },
      {
        region: "Northern Germany & Hanseatic Cities",
        cities: ["Hamburg", "Bremen", "Hanover", "Lübeck"],
        languages: ["German", "English"],
        text: "Trade, maritime logistics, media, and e-commerce brands needing resilient cloud infrastructure, ERP connectivity, and DACH-wide search visibility.",
      },
    ],
    note: "We serve clients remotely across all 16 German federal states as well as Austria and Switzerland.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Frequently Asked Questions",
    items: [
      {
        q: "Do you work in both German and English?",
        a: "Yes. We build bilingual German and English websites, mobile apps, and ad campaigns, and our team collaborates with clients in both languages.",
      },
      {
        q: "Can you integrate our website or app with SAP, Oracle NetSuite, or ERPNext?",
        a: "Yes. We design and maintain custom API and middleware integrations connecting e-commerce stores, customer portals, and mobile apps with SAP, Oracle NetSuite, and ERPNext.",
      },
      {
        q: "How do you handle GDPR (DSGVO) and German cookie requirements?",
        a: "We implement privacy-conscious architecture including GDPR- and TDDDG-aware cookie consent banners, double opt-in forms, minimal data collection, and secure server configurations, working alongside your legal advisor or data protection officer.",
      },
      {
        q: "Are you a certified Google Partner?",
        a: "Yes. Bixeltek has been active since 2021 and is a certified Google Partner managing Google Ads and SEO campaigns across multiple international markets.",
      },
      {
        q: "Do you provide ongoing security and server management?",
        a: "Yes. We offer managed hosting, server administration, security patching, uptime monitoring, and regular backups so your web and mobile applications remain fast and protected.",
      },
      {
        q: "What payment methods can you set up for German e-commerce stores?",
        a: "We configure EUR checkouts with SEPA Direct Debit, Klarna, PayPal, Apple Pay, Google Pay, and major credit/debit cards depending on your platform and business model.",
      },
      {
        q: "Do I retain full ownership of my code, servers, and Google Ads accounts?",
        a: "Yes. Domains, source code, hosting environments, analytics, and advertising accounts are set up in your company's name and remain your property.",
      },
      {
        q: "How is pricing structured?",
        a: "After an initial discovery conversation, we provide a clear written scope and quote in EUR, separating engineering, ongoing management, and third-party ad spend or licensing.",
      },
    ],
  },

  /* 18 · FINAL CTA */
  finalCta: {
    eyebrow: "Your next step",
    h2: "Let's build what's next in Germany.",
    body:
      "Share a few details about your goals in English or German. We will review your current setup and come back with practical recommendations—no pressure and no generic pitch.",
    returns: [
      "Where your website, ERP, or ad funnel is losing momentum",
      "What we recommend fixing first",
      "A clear technical and marketing scope in EUR",
    ],
    fields: {
      name: "Your name",
      whatsapp: "Phone or email",
      whatsappHint: "Best email address or phone number",
      business: "Company name",
      city: "City in Germany / DACH",
      helpLabel: "What would you like help with?",
      helpOptions: [
        "Web or mobile app development",
        "SAP, Oracle NetSuite, or ERPNext integration",
        "Google Ads & SEO (DACH)",
        "Security & server management",
        "Full digital & automation roadmap",
      ],
    },
    consent:
      "I agree that Bixeltek may contact me by email or phone regarding this inquiry. Bixeltek will process my details solely to respond to this request in accordance with our privacy policy, and I can withdraw consent at any time via hello@bixeltek.com.",
    privacyHref: "/privacy-policy",
    submit: "Send inquiry",
    success: "Thank you. We will review your details and get back to you shortly.",
    privacyLine: "We use your details only to respond to your inquiry. See our privacy policy for full details.",
  },

  flags: [],
};

export default germany;
