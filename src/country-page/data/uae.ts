// data/uae.ts
// Same CountryPageData shape as data/india.ts, data/saudi-arabia.ts and data/canada.ts.
// Researched 10 December 2026. Recheck all time-sensitive figures and regulations before launch.
// Every numeric market claim has a source in SRC. Unverified capability claims remain in flags.
// Section pointers use section names, not numbers. Bracketed placeholders are intentional.
//
// Developer notes:
// - `dpdp` is reused for UAE PDPL, telemarketing and e-commerce compliance content.
// - UAE mainland, DIFC and ADGM have different data-protection regimes. This section describes
//   the federal PDPL at a high level and must not be presented as universal legal advice.
// - The Arabic experience needs real RTL layouts and native Arabic copy before adding hreflang ar-AE.
// - `metros.cod` is reused for the regional callout; it is not a COD statistic.
// - `projects` reuses real Bixeltek projects delivered for Indian clients. Do not imply UAE clients.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  datareportal2027: {
    label: "DataReportal, Digital 2027: The United Arab Emirates, November 2026",
    url: "https://datareportal.com/reports/digital-2027-united-arab-emirates",
  },
  ecommerce2025: {
    label: "EZDubai and Euromonitor, UAE E-Commerce Report 2025 data, published by WAM 28 September 2026",
    url: "https://www.wam.ae/en/article/c2h35yn-uae-e-commerce-market-size-reaches-aed422-billion",
  },
  ecommerce2024: {
    label: "EZDubai and Euromonitor, UAE E-Commerce Report 2024, published by WAM 21 May 2025",
    url: "https://www.wam.ae/en/article/bjsbc4q-uae-e-commerce-market-reaches-aed323-billion-2024",
  },
  visa2026: {
    label: "Visa, Where Cash Hides: UAE digital payments report, 14 January 2026",
    url: "https://www.visa.com/en-ae/newsroom/uae-digital-payments-adoption-insights",
  },
  ezdubaiPayments: {
    label: "EZDubai and Euromonitor, E-Commerce Report 2025, payment preferences (2024 survey)",
    url: "https://www.ezdubai.ae/uploads/682b1ad891fe3_E-commerce_Report_2025_%28Light_Version%29.pdf",
  },
  worldpay: {
    label: "Worldpay, Global Payments Report 2026, UAE payment mix",
    url: "https://wp-contentful-test-static-content.worldpay.com/gpr/GPR2026-Digital-Medium-2.pdf",
  },
  cbuAani: {
    label: "Central Bank of the UAE, Financial Stability Report 2025, Aani adoption",
    url: "https://centralbank.ae/media/t1jnfrc3/fsr-2025-en-3.pdf",
  },
  moetSme: {
    label: "UAE Ministry of Economy and Tourism, National Forum for SMEs, 2026",
    url: "https://www.moet.gov.ae/en/-/%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9-%D9%84%D9%84%D9%85%D9%84%D8%AA%D9%82%D9%89-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-%D8%A7%D9%84%D8%B5%D8%BA%D9%8A%D8%B1%D8%A9-?redirect=%2Fmedia-center-news-detail",
  },
  moetCompanies: {
    label: "UAE Ministry of Economy and Tourism, Commercial Companies Law update, 2026",
    url: "https://www.moet.gov.ae/en/-/ministry-of-economy-and-tourism-reviews-new-amendments-to-the-commercial-companies-law-and-their-pivotal-role-in-enhancing-competitiveness-of-the-uae-s-business-environment",
  },
  pdpl: {
    label: "UAE Government, Data Protection Laws: Federal Decree Law No. 45 of 2021",
    url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws",
  },
  pdplLaw: {
    label: "UAE Legislation, Federal Decree by Law No. 45 of 2021, Personal Data Protection",
    url: "https://www.uaelegislation.gov.ae/en/legislations/1972/download",
  },
  telemarketing: {
    label: "UAE Government, Consumer Protection and telemarketing rules; Cabinet Resolutions 56 and 57 of 2024",
    url: "https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection",
  },
  telemarketingLaw: {
    label: "UAE Legislation, Cabinet Resolution No. 56 of 2024, Telemarketing Regulations",
    url: "https://uaelegislation.gov.ae/en/legislations/2519/download",
  },
  ecommerceLaw: {
    label: "UAE Legislation, Federal Decree-Law No. 14 of 2023, Modern Technology-Based Trade",
    url: "https://uaelegislation.gov.ae/en/legislations/2150",
  },
  consumer: {
    label: "UAE Government, Consumer Protection",
    url: "https://u.ae/en/information-and-services/justice-safety-and-the-law/consumer-protection",
  },
  aiMicrosoft: {
    label: "Microsoft AI Economy Institute, Global AI Adoption in 2025 and Q1 2026",
    url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2026/01/Microsoft-AI-Diffusion-Report-2025-H2.pdf",
  },
  aiWam: {
    label: "Emirates News Agency, Microsoft reports UAE AI adoption at 70.1%, 8 May 2026",
    url: "https://www.wam.ae/en/article/c03y6ol-microsoft-uae-ranks-first-globally-adoption",
  },
  aiWork: {
    label: "PwC, Middle East Workforce Hopes and Fears Survey 2025: UAE findings",
    url: "https://www.pwc.com/m1/en/issues/pdf/hopes-and-fears-uae-2025.pdf",
  },
  retail2027: {
    label: "Dubai Festivals and Retail Establishment, 2027 Retail Calendar, published by WAM 4 December 2026",
    url: "https://www.wam.ae/en/article/c3kz7md-dubai-unveils-its-2027-retail-calendar",
  },
  dsf2027: {
    label: "Dubai Shopping Festival 2026–27, published by WAM 23 November 2026",
    url: "https://www.wam.ae/en/article/c3efg2m-dubai-shopping-festival-unveils-45-day-programme",
  },
  holidays2027: {
    label: "Embassy of India, Abu Dhabi, 2027 holiday list (Islamic dates subject to government announcement)",
    url: "https://www.indembassyuae.gov.in/content/Holidays_2027.pdf",
  },
  population: {
    label: "UAE Government, The Seven Emirates",
    url: "https://u.ae/en/about-the-uae/the-seven-emirates",
  },
};

const uae: CountryPageData = {
  slug: "uae",
  country: "United Arab Emirates",

  seo: {
    title: "Digital Agency in UAE | Websites, Marketing & Automation | Bixeltek",
    description:
      "We build websites and online stores, bring the right customers to your business and automate follow-up across the UAE. Arabic and English experiences, built around your market.",
    canonical: "https://bixeltek.com/uae",
    locale: "en_AE",
    hreflang: "en-AE",
    keywords: [
      "digital agency UAE",
      "digital marketing agency UAE",
      "website development UAE",
      "ecommerce website development UAE",
      "marketing automation UAE",
      "Arabic website development UAE",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Arab Emirates", href: "/uae" },
    ],
    schema: { name: "Bixeltek", areaServed: "United Arab Emirates", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | UNITED ARAB EMIRATES",
    h1: "Let's build a business UAE customers choose first.",
    highlight: "UAE customers choose first.",
    lead:
      "We help you build a website or online store customers can use confidently in Arabic and English, attract people already looking for what you offer, and turn more enquiries into customers through better follow-up and automation.",
    body: [
      "Your website, marketing and business systems should not operate as separate projects. A polished website needs the right people reaching it. Campaigns need a clear path from interest to enquiry. And every enquiry needs an owner and a timely response. We bring those pieces together in one plan built around your business.",
      "Whether you run a retail brand in Dubai, a professional services firm in Abu Dhabi, a clinic in Sharjah or a supplier in Ras Al Khaimah, tell us where you are today. We’ll show you what we would improve first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "uae-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "AED 349", from: "via Apple Pay on your store" },
      chat: { name: "New enquiry", greetings: ["مرحباً", "Hello", "أهلاً"], reply: "مرحباً! هل هذا متوفر؟" },
      search: { query: "dentist in Dubai", result: "Your clinic", meta: "Services · Reviews · Book" },
      reminder: { title: "Follow-up sent", text: "Your appointment is confirmed for tomorrow at 5:00 PM" },
      note: "",
    },
  },

  /* 2 · UAE RIGHT NOW */
  now: {
    eyebrow: "The UAE, right now",
    h2: "The UAE isn't moving towards a digital future. It's already operating in one.",
  highlight: "It's already operating in one.",
    stats: [
      { value: 99, suffix: "%", caption: "of the UAE population used the internet at the end of 2026, representing approximately 11.5 million people.", source: SRC.datareportal2027 },
      { value: 42.2, suffix: "", unit: "billion AED", caption: "UAE e-commerce market value in 2025, up from AED 17.6 billion in 2020.", source: SRC.ecommerce2025 },
      { value: 80, suffix: "%", caption: "of payments in the UAE were made digitally, according to Visa’s 2026 report.", source: SRC.visa2026 },
      { value: 1.33, suffix: "", unit: "million", caption: "SMEs operating in the UAE, representing nearly 95% of all companies and more than 85% of private-sector jobs.", source: SRC.moetSme },
    ],
    body:
      "These numbers describe the market you already sell into. People are connected, online shopping is a substantial part of retail, and digital payments are part of everyday life. At the same time, the UAE has a large and active business community. The useful question is how well your business is set up to be discovered, trusted and chosen. The next sections show where gaps tend to appear.",
  },

  /* 3 · PROBLEMS */
  problems: {
    eyebrow: "Sound familiar?",
    h2: "Good businesses lose opportunities through small digital gaps.",
    intro:
      "From missed enquiries to wasted ad spend and repetitive work, we help you fix the gaps that keep your business from moving forward.",
    items: [
      {
        quote: "Local customers find your competitors instead of you.",
        icon: "map-pin",
        tone: "violet",
        solution:
          "We improve your Google visibility, local SEO and customer reviews so more nearby customers can discover and contact your business.",
      },
      {
        quote: "Enquiries come in, but follow-ups get missed.",
        icon: "message",
        tone: "mint",
        solution:
          "We organize your WhatsApp enquiries, set up automated replies and reminders, and help your team turn more conversations into customers.",
      },
      {
        quote: "Your ads get attention, but not enough customers.",
        icon: "megaphone",
        tone: "peach",
        solution:
          "We build focused ad campaigns, conversion-ready landing pages and tracking that show where your marketing budget goes.",
      },
      {
        quote: "People visit your website but don't take action.",
        icon: "gauge",
        tone: "blue",
        solution:
          "We create fast, mobile-friendly websites with clear messaging and simple ways for visitors to call, enquire or buy.",
      },
      {
        quote: "Your website doesn't speak your customers' language.",
        icon: "languages",
        tone: "rose",
        solution:
          "We create relevant multilingual website experiences that help customers understand your offer and take the next step confidently.",
      },
      {
        quote: "Your team spends too much time on repetitive work.",
        icon: "sheet",
        tone: "violet",
        solution:
          "We connect your business tools and automate routine tasks, follow-ups, reporting and workflows to save your team time.",
      },
      {
        quote: "Getting views, but hardly any clicks?",
        icon: "megaphone",
        tone: "peach",
        solution:
          "We improve your content, ad creatives, targeting and calls to action to turn attention into genuine interest.",
      },
      {
        quote: "Getting clicks, but no calls or enquiries?",
        icon: "gauge",
        tone: "blue",
        solution:
          "We improve your landing pages, website experience and enquiry journey so visitors know exactly what to do next.",
      },
      {
        quote: "Bookings scattered across calls, messages and spreadsheets?",
        icon: "calendar",
        tone: "violet",
        solution:
          "We set up an organized booking system with availability, confirmations, reminders and appointment management.",
      },
      {
        quote: "A messy WhatsApp catalogue and enquiries you can't keep track of?",
        icon: "message",
        tone: "mint",
        solution:
          "We organize your WhatsApp Business catalogue, product information, quick replies, labels and follow-ups.",
      },
      {
        quote: "Customers want to buy, but there's no easy way to pay?",
        icon: "credit-card",
        tone: "rose",
        solution:
          "We integrate secure payment gateways, online checkout and payment confirmations into your website or store.",
      },
      {
        quote: "Your team is still managing everything manually?",
        icon: "workflow",
        tone: "violet",
        solution:
          "We connect your tools and automate repetitive tasks, lead assignments, follow-ups, reports and daily workflows.",
      },
    ],
    outro: "If you recognised one of these problems, tell us which one. It is a practical place to start.",
    cta: { label: "Tell us about your business", source: "uae-problems", href: "#start" },
  },

  /* 4 · BUILD. GROW. AUTOMATE. */
  pillars: {
    eyebrow: "Build. Grow. Automate.",
    h2: "Three things. Done properly. Working together.",
    intro: [
      "Build gives your business a digital foundation customers can trust. Grow brings relevant people to it. Automate makes sure enquiries, bookings and customer tasks are handled without depending on someone’s memory. Each stage makes the next one work better.",
      "You do not need all three at once. We start with the stage your business needs most and plan the rest around it.",
    ],
    stages: [
      {
        name: "Build",
        tone: "violet",
        icon: "hammer",
        kicker: "Stage one",
        purpose: "Create a digital foundation that makes your business easy to understand and use.",
        items: [
          "Business websites and ecommerce stores",
          "Arabic RTL and English LTR experiences",
          "Landing pages and conversion-focused content",
          "Checkout, payment gateway and booking integrations",
          "Forms, consent notices and privacy information",
          "Analytics and conversion tracking",
        ],
        connectLabel: "Why it comes first",
        connect: "Everything in Grow sends people to this foundation. Automate also depends on the forms, tracking and customer records we establish here.",
      },
      {
        name: "Grow",
        tone: "peach",
        icon: "trending",
        kicker: "Stage two",
        purpose: "Bring relevant visitors, enquiries and customers to your business.",
        items: [
          "Local SEO and Google Business Profile",
          "Arabic and English search visibility",
          "Google, Meta, TikTok, Snapchat and LinkedIn campaigns",
          "Social content and short-form video",
          "AI-search readiness and useful answer-led content",
          "Seasonal campaign planning",
        ],
        connectLabel: "How it connects",
        connect: "Grow works because Build is in place. Visitors land on pages that explain your offer and capture their details. Those enquiries then flow into Automate, so people are not left waiting.",
      },
      {
        name: "Automate",
        tone: "mint",
        icon: "workflow",
        kicker: "Stage three",
        purpose: "Improve customer follow-up and the repetitive work behind your business.",
        items: [
          "CRM setup and lead routing",
          "WhatsApp Business workflows where permitted",
          "Email and SMS notifications with appropriate consent",
          "AI assistants with a clear human handover",
          "Booking, invoice and payment reminders",
          "Accounting, ecommerce and reporting connections",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer reached through Grow receives a timely reply, a booking or payment step, and relevant follow-up. The information from each stage helps you improve the next one.",
      },
    ],
    example: {
      label: "For example, a UAE-based home services company",
      steps: [
        { stage: "Build", text: "creates service pages for each emirate it covers, with clear pricing guidance and a quote request form in Arabic and English." },
        { stage: "Grow", text: "reaches people searching for the service through local search and campaigns targeted to the right areas." },
        { stage: "Automate", text: "routes each enquiry to the right coordinator, confirms the site visit and sends a reminder before the appointment." },
      ],
    },
  },

  /* 5 · PRIVACY, TELEMARKETING AND E-COMMERCE RULES */
  dpdp: {
    eyebrow: "Customer data and responsible communication",
    h2: "What the UAE’s privacy and marketing rules mean for your business.",
    body: [
      "The UAE’s federal Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) sets rules for how many organisations collect, use, store and share personal data. It includes requirements around lawful processing, consent in relevant cases, data-subject rights, security and cross-border transfers. The federal law has exclusions and separate regimes apply in financial free zones such as DIFC and ADGM, so your legal adviser should confirm which framework applies to your business.",
      "Customer communication is regulated too. Cabinet Resolution No. 56 of 2024 sets requirements for telemarketing calls, while consumer-protection and modern technology-based trade rules govern important parts of online selling. A compliant website is not just a legal document in the footer: the way you collect details, advertise, call, message, invoice and handle complaints all matter.",
    ],
    phasesIntro: "Key rules already in force",
    phases: [
      { date: "2 Jan 2022", iso: "2022-01-02", title: "Federal PDPL issued", text: "Federal Decree-Law No. 45 of 2021 established the UAE’s federal framework for personal data protection." },
      { date: "27 Aug 2024", iso: "2024-08-27", title: "Telemarketing regulations effective", text: "Cabinet Resolution No. 56 of 2024 introduced requirements for companies conducting telemarketing, with a separate resolution setting administrative penalties." },
      { date: "13 Dec 2025", iso: "2025-12-13", title: "Modern technology-based trade penalty schedule effective", text: "Cabinet Resolution No. 200 of 2025 established an administrative-violations and penalties schedule under the 2023 modern technology-based trade law." },
    ],
    penaltiesIntro: "The consequences depend on the rule and the facts",
    penalties: [
      { amount: "Up to AED 2 million", text: "is the maximum fine stated on the UAE Government consumer-protection page for specified serious consumer-protection violations, alongside possible imprisonment." },
      { amount: "Administrative penalties", text: "apply to violations of the UAE telemarketing regulations and modern technology-based trade rules. The applicable amount depends on the specific violation and current schedule." },
    ],
    penaltyNote: "These are not a summary of every possible penalty. The relevant law, regulator, free-zone regime and facts determine what applies.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear privacy notices and appropriately designed consent on enquiry forms, bookings and sign-ups",
      "Separate enquiry handling from optional marketing subscriptions",
      "Access controls and sensible data handling across your website, CRM and connected tools",
      "A record of where customer information is stored and which service providers can access it",
      "Telemarketing and messaging workflows reviewed against the rules that apply to your business",
      "A simple internal checklist for handling data requests, complaints and suspected incidents",
    ],
    disclaimer: "We build and configure digital systems. We are not a law firm, and your legal adviser should confirm which laws, regulators and free-zone rules apply.",
    cta: { label: "Review my customer data", source: "uae-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find and evaluate businesses",
    h2: "AI is becoming part of how the UAE works. Is your business ready to be understood?",
    body: [
      "People still use Google to find businesses, but AI tools are increasingly part of research, comparison and everyday work. Microsoft’s AI Economy Institute reported that 70.1% of the UAE working-age population had used generative AI in the first quarter of 2026. That is a measure of AI adoption among working-age people, not the percentage of shoppers using AI to find a business.",
      "A customer might ask an AI assistant to compare clinics in Abu Dhabi, find a fit-out contractor in Dubai or shortlist suppliers in Sharjah. The answer depends on the information those systems can find and interpret across your website and other credible sources.",
      "Does your website clearly explain what you do, who you serve, where you operate, what makes your offer different and how someone can contact you, in the languages your customers use?",
    ],
    testTitle: "See how AI describes your business.",
    steps: [
      "Open ChatGPT, Gemini, Copilot or another AI assistant.",
      "Ask a question a potential customer might ask, such as 'Which Google Ads and Meta Ads agencies serve Dubai?' Try both Arabic and English if your customers use both.",
      "Check whether your business appears and whether its services, location and details are accurate.",
    ],
    whatWeDo:
      "We make your business easier to discover and understand across search engines and AI-powered discovery tools. We organise service and location pages around real customer questions, keep your business information consistent, strengthen relevant references and structure content so platforms can interpret your services, locations and expertise more accurately.",
    mock: {
      prompt: "Which Google Ads and Meta Ads agencies serve Dubai?",
      answers: [
        "Businesses with clear service and location information",
        "Businesses with consistent details and credible references",
        "Check whether your business appears and is described accurately",
      ],
    },
    disclaimer:
      "No agency can guarantee a position in an AI-generated answer. We can strengthen the information and online presence that help these systems understand your business.",
    cta: { label: "Check my online visibility", source: "uae-ai-search", href: "#start" },
  },

  /* 7 · SEASONAL CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Plan around the moments that move the UAE market.",
    intro:
      "The UAE’s commercial calendar is shaped by Ramadan and the Eids, the Dubai Shopping Festival, summer promotions, back-to-school demand, major exhibitions, tourism seasons and year-end campaigns. The right moments depend on what you sell and who you serve. A retailer, hotel, clinic and B2B supplier will not share the same campaign calendar.",
    scope: {
      label: "Key dates and retail moments for 2027",
      text: "Dubai Shopping Festival runs from 4 December 2026 to 17 January 2027. Dubai’s published 2027 Retail Calendar includes Chinese New Year celebrations from 29 January to 7 February; Ramadan and Eid in Dubai programming from 8 February to 14 March; Dubai Esports and Games Festival from 9 to 25 April; Eid in Dubai for Eid Al Adha from 13 to 23 May; Dubai Summer Surprises from 1 July to 29 August; Back to School from 2 to 29 August; Dubai K-Fest from 30 September to 10 October; Dubai Home Festival from 7 to 24 October; Festival of Lights from 21 to 31 October; Dubai Fitness Challenge from 30 October to 28 November; and Eid Al Etihad celebrations from 29 November to 3 December. Ramadan and Eid dates are subject to official confirmation and moon sighting.",
      source: SRC.retail2027,
    },
    insights: [
      {
        value: 42.2,
        suffix: "",
        label: "AED billion in UAE e-commerce sales in 2025, with the market forecast to reach AED 67.2 billion by 2030 (EZDubai and Euromonitor, 2026)",
        visual: "basket",
        meaningTitle: "Make the online store ready before demand arrives",
        meaning: "Check mobile checkout, delivery details, product availability, customer support and payment options before a major sale or retail festival begins.",
      },
      {
        value: 19,
        suffix: "%",
        label: "compound annual growth in UAE e-commerce between 2020 and 2025 (EZDubai and Euromonitor, 2026)",
        visual: "growth",
        meaningTitle: "Treat every campaign as a complete customer journey",
        meaning: "A promotion needs more than an ad. Prepare the landing page, stock or service capacity, payment journey, customer replies and post-purchase follow-up together.",
      },
    ],
    caveat: "The e-commerce figures describe the UAE market overall, not a forecast for an individual business. Islamic dates can shift with moon sighting, and Dubai’s retail calendar is not a calendar for every emirate or industry.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose the moments that fit.", text: "We look at your sales, enquiries, customers and service capacity, then select the campaigns worth preparing for." },
      { phase: "Before", title: "Prepare the customer journey.", text: "We check pages, offers, stock or appointment capacity, payment steps and follow-up messages." },
      { phase: "During", title: "Run and monitor.", text: "Campaigns and content go live, while someone is responsible for incoming enquiries and customer questions." },
      { phase: "After", title: "Follow up and learn.", text: "We review leads, sales and campaign costs, then use what happened to plan the next season." },
    ],
    note: "Not every event belongs in every business plan. We choose dates based on your customers, sector, emirate and operating capacity.",
    cta: { label: "Plan my next campaign", source: "uae-calendar", href: "#start" },
  },

  /* 8 · EMIRATES AND REGIONAL REACH */
  metros: {
    eyebrow: "Across the seven emirates",
    h2: "The UAE is one country, but your market changes from emirate to emirate.",
    tiers: [],
    cod: {
      value: 7,
      label: "emirates, each with its own mix of customers, industries and local search behaviour",
      body: "Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah are not interchangeable markets. A hospitality business targeting visitors in Dubai has different customer journeys from an industrial supplier in Abu Dhabi, a family clinic in Sharjah or a tourism operator in Ras Al Khaimah. We do not use an invented emirate-by-emirate market-share chart. We start with your actual service areas, customer data and demand.",
      source: SRC.population,
    },
    approach:
      "We plan location pages and campaigns around where you can genuinely serve customers. That may mean one emirate, several neighbouring emirates or the whole country. We make the service area clear instead of creating near-duplicate pages that only swap the place name. Built for the UAE, next, explains how local payments, language and customer expectations shape the experience.",
    cta: { label: "Plan my UAE service areas", source: "uae-regions", href: "#start" },
  },

  /* 9 · BUILT FOR THE UAE */
  local: {
    eyebrow: "Built for the UAE",
    h2: "Built around how customers discover, pay and do business in the UAE.",
    intro: "A plan copied from another market misses important details. Here is what we account for, and how.",
    leftLabel: "In the UAE...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Cards and digital wallets are widely used, and customers expect a checkout that feels quick and familiar.", soWe: "We plan for major card networks, Apple Pay, Google Pay and supported local payment options through your chosen licensed gateway. Visa reported that 80% of UAE payments were digital in its 2026 study, while Worldpay’s 2026 report estimates digital wallets at 35% of ecommerce transaction value in 2025. We check gateway eligibility, settlement currency, fees and supported business activity before selecting an integration." },
      { icon: "credit-card", inCountry: "Buy now, pay later is part of the ecommerce mix, while cash on delivery has not disappeared.", soWe: "We assess whether Tabby, Tamara or another BNPL provider is available for your business and whether the fees and settlement terms make commercial sense. We can also plan COD confirmation and delivery workflows where your courier and customer base support it. We do not assume every store needs every payment option." },
      { icon: "message", inCountry: "WhatsApp is a familiar customer-service channel, but business messaging is still subject to platform and legal rules.", soWe: "We structure WhatsApp Business with clear ownership, approved templates where required, useful quick replies and a route to a human. We connect CRM or automation only where the workflow complies with WhatsApp’s policies and applicable UAE rules. We do not use personal chat lists as an unconsented marketing database." },
      { icon: "languages", inCountry: "Arabic is the official language, while English is widely used in business and across the UAE’s diverse resident population.", soWe: "We plan Arabic and English as complete user experiences, not a single page with machine-translated text. Arabic requires right-to-left layout, correct typography, form alignment and natural copy. We confirm native writing, translation review and ongoing content capability before committing to a language scope. Consumer-facing ecommerce information and invoices have specific Arabic-language requirements; your adviser confirms how these apply." },
      { icon: "shield", inCountry: "Customers need to know who they are buying from, what they are paying for and how their information is handled.", soWe: "We make your business identity, licence details where required, contact information, service terms, delivery or booking conditions, refund policy and privacy information easy to find. We keep data collection proportionate and explain what happens after a customer submits a form." },
      { icon: "receipt", inCountry: "Prices, VAT, invoices and consumer terms need to be clear before a customer commits.", soWe: "We configure AED pricing and the relevant VAT display and invoice details with your accountant’s guidance. We make fees, delivery charges, cancellation terms and product or service details visible before checkout. We do not hide mandatory charges or use misleading discount claims." },
      { icon: "scale", inCountry: "The UAE has federal rules as well as separate regimes in financial free zones and individual emirates.", soWe: "We identify the business location and activity before configuring forms, data flows or customer communications. Federal PDPL, DIFC or ADGM data-protection rules may apply differently. Your legal adviser confirms the correct framework; we implement the agreed website and workflow requirements." },
      { icon: "smartphone", inCountry: "Customers move between search, social platforms, maps, messaging and mobile checkout.", soWe: "We keep business details consistent across your website, Google Business Profile and relevant directories. We build mobile-first pages with clear call, WhatsApp, directions, booking or checkout actions, and measure which routes generate qualified enquiries." },
      { icon: "megaphone", inCountry: "Telemarketing calls are regulated, and promotional communication must respect consent, channel and timing requirements.", soWe: "We do not build campaigns around unsolicited calling. We review the applicable telemarketing requirements, including company approvals, local-number and Do Not Call Registry obligations where relevant, permitted calling windows and record keeping. Email, SMS and WhatsApp campaigns are planned separately around consent, platform rules and the rules that apply to your activity." },
      { icon: "calendar", inCountry: "Selling seasons include Ramadan, the Eids, Dubai retail festivals, summer promotions, back-to-school and major trade events.", soWe: "We plan around the dates that matter to your sector and customers. A retailer may prepare for Ramadan, Eid and the Dubai Shopping Festival; a B2B supplier may plan around exhibitions and procurement cycles; a tourism business may prepare for visitor seasons. We confirm dates each year rather than relying on a static calendar." },
    ],
  },

  /* 10 · WHO WE WORK WITH */
 
personas: {
  eyebrow: "Industries we serve",
  h2: "Digital solutions for the businesses we work with.",
  intro:
    "From retail and hospitality to industrial and professional services, we help UAE businesses attract customers, simplify operations and build better digital experiences.",

  items: [
    {
      icon: "store",
      who: "Retailers, showrooms and local businesses",
      start: "Improve local visibility, showcase your products and turn more enquiries into customers.",
    },
    {
      icon: "shopping-bag",
      who: "Ecommerce and D2C brands",
      start: "Build high-converting online stores, simplify checkout and encourage repeat purchases.",
    },
    {
      icon: "stethoscope",
      who: "Clinics, dental practices and wellness businesses",
      start: "Attract more patients, simplify appointment bookings and manage enquiries.",
    },
    {
      icon: "building-2",
      who: "Real estate, construction and fit-out companies",
      start: "Showcase projects, capture qualified enquiries and organize property or site visits.",
    },
    {
      icon: "factory",
      who: "Industrial suppliers, distributors and B2B companies",
      start: "Present your products, reach business buyers and streamline quotation requests.",
    },
    {
      icon: "graduation-cap",
      who: "Education, training and professional development",
      start: "Promote programmes, generate enrolment enquiries and simplify admissions.",
    },
    {
      icon: "utensils",
      who: "Restaurants, cafés and hospitality groups",
      start: "Improve local discovery, enable direct bookings and ordering, and bring customers back.",
    },
    {
      icon: "plane",
      who: "Tourism, travel and experience businesses",
      start: "Showcase experiences, reach international travellers and simplify enquiries and bookings.",
    },
    {
      icon: "briefcase-business",
      who: "Consultants, agencies and professional services",
      start: "Communicate your expertise, strengthen your online presence and attract relevant clients.",
    },
  ],

  footnote: {
    stat: "95%",
    text: "SMEs account for nearly 95% of companies operating in the UAE, according to the Ministry of Economy and Tourism.",
    source: SRC.moetSme,
    close:
      "Whether you're a growing business or an established company, we focus on building what your business actually needs.",
  },
},


  /* 11 · HOW WE WORK */
  process: {
    eyebrow: "How we work",
    h2: "Our Proven Five-Step Process for Business Growth",
    steps: [
      { title: "Discuss", text: "We start with your business: who your customers are, how they find you, where they drop off and what you want to improve.", get: "A short summary of what we heard, so you can correct us." },
      { title: "Plan", text: "You get a practical plan: what we recommend, in what order, what it costs and how we will measure progress.", get: "A written scope and quote in AED, with third-party costs listed separately." },
      { title: "Build", text: "We build the agreed foundation: your website, tracking, integrations and customer workflows.", get: "Progress updates and a chance to review the work before it goes live." },
      { title: "Grow and automate", text: "We bring relevant people to your business and improve how enquiries, bookings and routine tasks are handled.", get: "Working campaigns and workflows, with clear owners for each." },
      { title: "Optimize", text: "We review what worked, what did not and what should change next, using the numbers that matter to your business.", get: "A monthly report and a review conversation, as agreed in the project scope." },
    ],
  },

  /* 12 · WHY CHOOSE US */
  whyChooseUs: {
    eyebrow: "Why businesses choose us",
    h2: "You need more than separate people handling separate digital tasks.",
    intro:
      "Your website, campaigns and customer follow-up affect one another. When different teams work without a shared plan, gaps appear between the click, the enquiry and the sale. We bring the work together and build around the way your business actually operates.",
    items: [
      { title: "One team. Connected execution.", description: "Your website, marketing and automation are planned as connected parts of the customer journey, not unrelated deliverables." },
      { title: "Strategy before execution.", description: "We understand your customers, goals, existing systems and operating constraints before recommending what to build or improve." },
      { title: "Designed for the UAE market.", description: "We account for Arabic and English experiences, AED pricing, regional payment options, local search, WhatsApp workflows and the rules that affect customer communication." },
      { title: "Technology that works together.", description: "Your website, CRM, marketing channels and business workflows should exchange information where it is useful and secure." },
      { title: "Clear ownership and transparency.", description: "Your domain, website, advertising accounts and business data remain yours. You know what we are working on, what it costs and what is happening." },
      { title: "Focus on outcomes that matter.", description: "We look beyond traffic and impressions to qualified enquiries, bookings, sales, repeat customers and operational improvements." },
    ],
  },

  /* 13 · REAL PROJECTS: existing Bixeltek work, not UAE client case studies */
  projects: {
    eyebrow: "Real projects",
    h2: "Work we have done. Solutions we have delivered.",
    intro:
      "These are real projects from our portfolio, delivered for businesses outside the UAE. They show the type of digital problems we can solve; they are not presented as UAE client results.",
    projects: [
      {
        name: "Guerr",
        industry: "D2C Apparel & Mobile Commerce",
        image: guerrImg,
        imageAlt: "Guerr mobile commerce storefront and admin platform",
        challenge: "Guerr needed a custom direct-to-consumer commerce platform with mobile checkout, abandoned-cart recovery and an admin sales dashboard.",
        approach: "We built Android and iOS apps on a custom Medusa commerce backend with OTP-secured checkout, Razorpay payments, affiliate workflows and a custom admin panel.",
        services: ["Custom Medusa Backend", "Android & iOS Apps", "Razorpay + OTP Checkout", "Affiliate Workflows"],
        caseStudyHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        name: "OMA Computer Systems",
        industry: "IT Hardware & Retail Ecommerce",
        image: omaImg,
        imageAlt: "OMA Computer Systems WooCommerce storefront",
        challenge: "OMA Computer Systems needed to bring a 2,000+ product hardware catalogue online with structured navigation and reliable product discovery.",
        approach: "We built a scalable WooCommerce foundation with clean category architecture, attribute filtering and fast product lookup across the catalogue.",
        services: ["WooCommerce Store", "2,000+ Product Architecture", "Product Discovery UX", "WordPress Foundation"],
        caseStudyHref: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
      {
        name: "Cloud Upskill",
        industry: "EdTech & Technical Training",
        image: cloudUpskillImg,
        imageAlt: "Cloud Upskill WordPress website for course discovery",
        challenge: "Cloud Upskill needed to organise a technical training portfolio into a clearer digital experience that guides prospective learners to enquire.",
        approach: "We structured its course catalogue, learner-support content and direct enquiry paths on a clean, fast WordPress website.",
        services: ["WordPress Website", "Course Discovery Architecture", "Enquiry Path Optimisation"],
        caseStudyHref: "/case-studies/cloud-upskill-wordpress-website-case-study",
      },
    ],
  },

  /* 14 · STANDARD */
  standard: {
    eyebrow: "Our promises",
    h2: "The Bixeltek standard.",
    points: [
      { title: "Plain language.", description: "If we cannot explain it simply, we have not understood it well enough." },
      { title: "Honest numbers.", description: "We report what happened, including the parts that did not work." },
      { title: "Your business, your assets.", description: "Your ad accounts, domain, data and content are set up in your name and belong to you." },
      { title: "Dirhams, clearly.", description: "Quotes in AED, with VAT and third-party costs identified clearly where applicable. Ad spend, domains, hosting, gateway and messaging charges are listed separately." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We will not guarantee rankings or revenue. Nobody can, and we would rather tell you that before work begins." },
    ],
  },

  /* 15 · PROOF: hidden until permissioned UAE case studies exist */
  proof: { enabled: false },

  /* 16 · EMIRATES / CITIES */
  cities: {
    eyebrow: "Across the United Arab Emirates",
    h2: "Your emirate, your customers, your market.",
    intro: "We plan around the places you serve and the customers you want to reach. These are target markets, not claimed office locations.",
    clusters: [
      { region: "Dubai", cities: ["Dubai", "Deira", "Business Bay", "Jumeirah", "Dubai Silicon Oasis"], languages: ["Arabic", "English"], text: "Retail, hospitality, real estate, professional services, technology and ecommerce operate in a highly competitive, internationally connected market. We focus on clear differentiation, local discovery, mobile conversion and efficient enquiry handling." },
      { region: "Abu Dhabi", cities: ["Abu Dhabi", "Al Ain", "Khalifa City", "Mussafah"], languages: ["Arabic", "English"], text: "Government-linked sectors, energy, construction, healthcare, education, professional services and local retail create varied B2B and consumer journeys. We build service and sector pages that explain capability clearly and route enquiries to the right team." },
      { region: "Sharjah", cities: ["Sharjah", "Al Majaz", "Muwaileh", "Industrial Area"], languages: ["Arabic", "English"], text: "Education, manufacturing, logistics, retail and family services serve customers across the emirate and neighbouring markets. We focus on practical local visibility, product or service information and mobile-first enquiries." },
      { region: "Ajman", cities: ["Ajman", "Al Jurf", "Al Nuaimiya"], languages: ["Arabic", "English"], text: "Local services, retail, property, education and light industry benefit from clear service-area information and a simple route from search to contact." },
      { region: "Ras Al Khaimah", cities: ["Ras Al Khaimah", "Al Hamra", "Al Marjan Island"], languages: ["Arabic", "English"], text: "Tourism, hospitality, real estate, manufacturing and local services have different seasonal and location needs. We plan content and campaigns around the actual audience and service capacity." },
      { region: "Fujairah", cities: ["Fujairah", "Dibba Al-Fujairah"], languages: ["Arabic", "English"], text: "Port-related business, logistics, tourism, hospitality and local services need clear location information and enquiry paths for residents, businesses and visitors." },
      { region: "Umm Al Quwain", cities: ["Umm Al Quwain"], languages: ["Arabic", "English"], text: "We plan for the real service area and customer base, whether the business serves local residents, visitors or customers across the northern emirates." },
    ],
    note: "These are markets we can plan content and campaigns for, not representations of Bixeltek offices or staffed local branches.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Do you work with businesses across all seven emirates?", a: "We can plan digital projects for businesses serving Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. The service area, meeting arrangements and project scope are agreed before work begins. These are service markets, not claims that we have offices in each emirate." },
      { q: "Will you build my website in Arabic and English?", a: "We can plan bilingual experiences with separate Arabic RTL and English LTR layouts. Before confirming the scope, we will agree who provides and reviews the Arabic copy, which pages need both languages and how ongoing updates will be handled." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you integrate cards, Apple Pay, Google Pay and BNPL?", a: "We can integrate supported payment gateways and methods such as cards and digital wallets, and assess providers such as Tabby or Tamara where your business is eligible. Availability depends on your licence, activity, provider approval, settlement requirements and fees. We confirm those details before recommending a setup." },
      { q: "Can you connect WhatsApp to my website or CRM?", a: "Yes, where the workflow and account are eligible under WhatsApp Business policies. We can plan enquiry routing, approved templates, reminders and CRM connections. Promotional messaging and telemarketing must also follow the UAE rules that apply to your business." },
      { q: "Can you help with UAE data-protection requirements?", a: "We can build privacy notices, consent flows, access controls and agreed data-handling workflows into your website and systems. The federal PDPL does not apply identically to every entity, and DIFC and ADGM have separate regimes. We are not legal advisers, so we work from requirements confirmed by your counsel." },
      { q: "Can you help with VAT and invoicing?", a: "We can configure store tax settings and connect invoicing tools based on requirements supplied by your accountant. Your accountant confirms VAT registration, rates, invoice fields and any industry-specific obligations." },
      { q: "Do you only work with large companies?", a: "No. A project can start with one clear issue, such as an outdated website, poor local visibility or enquiries that are not followed up. We recommend the smallest useful scope rather than adding services you do not need." },
      { q: "How soon will I see results?", a: "Some improvements, such as fixing a broken form or setting up an enquiry notification, can be delivered quickly. Search visibility and campaign performance need time and depend on the market, offer, competition and budget. We agree what to measure before work starts." },
      { q: "How much does a website or digital marketing project cost?", a: "It depends on the scope, integrations, languages and ongoing support required. After understanding your business, we provide a written quote in AED and identify third-party costs separately." },
      { q: "Will I own my website, domain and advertising accounts?", a: "Yes. Your domain, website, advertising accounts and business data should be set up under your ownership, with access and responsibilities agreed in writing." },
      { q: "Do you have UAE client case studies?", a: "The projects shown on this page are real Bixeltek work delivered for clients outside the UAE. They are not UAE client case studies. We will only publish UAE-specific results when we have permissioned work and evidence to support them." },
      { q: "What do you need from me to get started?", a: "A conversation about your business, customers, service areas and goals. If you already have a website, Google Business Profile, ad accounts or CRM, we can review those. If you are starting from scratch, we will help define the first practical step." },
      { q: "I already have an agency. Why should I speak to Bixeltek?", a: "A second opinion can help identify gaps between your website, campaigns and follow-up. We will explain what we would improve and why. You can decide whether it makes sense to work together." },
    ],
  },

  /* 18 · FINAL CTA */
  finalCta: {
    eyebrow: "Your next step",
    h2: "Let’s build what’s next.",
    body:
      "Tell us about your business. We’ll review what you share and come back with three things: where customers or enquiries may be slipping, what we would improve first and what that would involve. If we are not the right fit, we will say so. No pitch deck, no pressure.",
    returns: [
      "Where we think customers or enquiries are slipping",
      "What we would fix first",
      "What that would involve",
    ],
    fields: {
      name: "Your name",
      whatsapp: "Best number to reach you",
      whatsappHint: "Include your country code, e.g. +971",
      business: "Business name",
      city: "Emirate or city",
      helpLabel: "What would you like help with?",
      helpOptions: [
        "A new website or online store",
        "More customers and qualified enquiries",
        "Better Google and AI visibility",
        "Arabic and English website experience",
        "WhatsApp, CRM and automation",
        "Not sure yet",
      ],
    },
    consent:
      "I agree that Bixeltek may contact me by phone, WhatsApp or email about this enquiry. Bixeltek will use my details to respond to this request. I can ask Bixeltek to stop contacting me about this enquiry by writing to hello@bixeltek.com.",
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll be in touch soon.",
    privacyLine: "We use your details to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Add hreflang ar-AE only when a complete Arabic page exists with RTL layout, native-reviewed copy, translated metadata, forms and consent text. Confirm the Arabic content production capability first." },
    { where: "hero / problems / pillars / local / faq", note: "Confirm that Bixeltek can genuinely deliver Arabic copy, native review, RTL design, bilingual support and Arabic-language project communication. Do not publish a blanket bilingual promise until this is confirmed." },
    { where: "now", note: "99% internet penetration and 11.5m users are DataReportal Digital 2027 estimates for late 2026, not a UAE government census. 42.2bn AED e-commerce value is EZDubai/Euromonitor 2025 data released 28 Sep 2026. Visa 80% digital payment figure is a consumer survey finding; do not describe it as an audited share of all national payment transactions. 1.33m SMEs / 95% companies / 85% private-sector jobs are Ministry of Economy and Tourism statements. Recheck source definitions before launch." },
    { where: "now / local", note: "Payment data has different denominators: Visa says 80% of payments are digital and 68% of consumers are largely non-cash; EZDubai/Euromonitor says 93% of survey respondents used cards for online shopping and 53% used digital wallets in 2024; Worldpay estimates 2025 transaction-value shares. Do not combine these into one payment-share claim. COD share is not stated as a headline number." },
    { where: "problems / pillars", note: "Confirm Google Business Profile management, Arabic/English copy and review, WhatsApp Business onboarding and API capabilities, approved message-template handling, CRM integrations, ad-platform coverage, AI assistant scope, payment gateway integrations and accounting integrations." },
    { where: "dpdp", note: "Legal review required. Federal PDPL has exclusions and does not govern DIFC/ADGM in the same way; financial free zones have separate data-protection laws. Confirm current executive regulations, competent authority, cross-border transfer wording, breach notification duties and any amendments before launch. Do not show a single penalty number for PDPL without a verified provision." },
    { where: "dpdp", note: "Telemarketing: Cabinet Resolution 56/2024 and Resolution 57/2024 are active. The UAE Government summary and official legislation should be reviewed by counsel for exact requirements on company registration/approval, local numbers, Do Not Call Registry screening, calling windows, call frequency, recording and penalties. The page deliberately avoids publishing a simplified checklist as legal advice." },
    { where: "dpdp / local", note: "Consumer Protection Law and Federal Decree-Law 14/2023 on Modern Technology-Based Trade apply to relevant ecommerce activity. The UAE Government page says ecommerce businesses must provide licensing-entity details and Arabic product/service information, terms, payment and warranty details. Confirm the current executive regulations and 2025 penalty schedule with counsel." },
    { where: "aiSearch", note: "70.1% AI adoption is Microsoft's Q1 2026 working-age population measure, reported by WAM on 8 May 2026. It is not the share of consumers using AI to find businesses. PwC's 2025 survey reports 72% used AI at work in the prior 12 months and 44% used GenAI monthly. Keep the metric definition explicit and verify the newest Microsoft release before launch." },
    { where: "calendar", note: "Dubai's 2027 Retail Calendar was announced by DFRE and published by WAM on 4 Dec 2026. Dates in scope are Dubai event dates, not UAE-wide public holidays. Ramadan/Eid dates remain subject to moon sighting and official announcement. New Year and Eid Al Etihad fixed dates should be checked against the official UAE public holiday resolution." },
    { where: "calendar", note: "The 2027 calendar includes DSF 4 Dec 2026–17 Jan 2027; Chinese New Year 29 Jan–7 Feb; Ramadan/Eid in Dubai 8 Feb–14 Mar; Dubai Esports and Games Festival 9–25 Apr; Eid in Dubai 13–23 May; Dubai Summer Surprises 1 Jul–29 Aug; Back to School 2–29 Aug; K-Fest 30 Sep–10 Oct; Dubai Home Festival 7–24 Oct; Festival of Lights 21–31 Oct; Dubai Fitness Challenge 30 Oct–28 Nov; Eid Al Etihad 29 Nov–3 Dec. Confirm the live DFRE calendar before launch." },
    { where: "metros", note: "The seven emirates list is factual. No comparable official emirate-level share of all UAE SMEs or customers was found for this draft. The `tiers` array is intentionally empty because no comparable official emirate-level business or customer shares were verified. Confirm that the component handles an empty array gracefully; otherwise adjust the component to show a non-quantitative emirate list rather than inventing proportions." },
    { where: "local", note: "Confirm acquiring/payment providers and eligibility for cards, Apple Pay, Google Pay, Jaywan, Tabby, Tamara and COD. Worldpay 2026 estimates UAE 2025 ecommerce transaction-value shares: wallets 35%, credit cards 27%, debit cards 15%, account-to-account 10%, cash 7%, others 6%. EZDubai survey 2024 respondent shares differ and should not be mixed." },
    { where: "local", note: "Confirm WhatsApp Business Platform scope, approved provider, template categories, opt-in records and platform policy. WhatsApp is a common channel but do not promise bulk promotional automation or use scraped/personal contact lists." },
    { where: "local / faq", note: "Confirm VAT configuration, invoice fields, payment settlement, refunds, shipping integrations, ecommerce licences and business-activity eligibility with the client's accountant, payment provider and legal adviser." },
    { where: "personas / cities", note: "Industry and emirate descriptions are editorial market context, not sourced market-share claims. Confirm the actual target locations Bixeltek can serve and do not imply a local office, local employees or local client portfolio." },
    { where: "process / standard", note: "Confirm quote currency, VAT treatment, reporting cadence, meeting availability, support hours, named project contact, asset ownership terms and any response-time commitment before publishing." },
    { where: "projects", note: "The three projects shown are real Bixeltek projects for clients outside the UAE. Confirm case-study permissions, claims, imagery and live URLs. Do not imply UAE client experience. Replace with permissioned UAE work when available." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "finalCta", note: "Legal review of the contact consent text against the applicable UAE privacy, telemarketing and direct-marketing requirements. Confirm the contact email, privacy notice, response process and whether WhatsApp contact is operationally supported." },
    { where: "proof", note: "Hidden until real, permissioned UAE case studies and measurable results exist." },
  ],
};

export default uae;
