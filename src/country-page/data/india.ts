// data/india.ts
// Source: "Bixeltek India Country Page Content v2" (Draft 2, 9 December 2026), Part A.
// Copy is used as written. The only edits: "see Section N" pointers became named
// pointers ("Built for India, below") because section numbers don't exist on the web.
// Every [VERIFY] item from the doc is listed in `flags` and logged in dev.
// Bracketed placeholders such as [X working days] are intentionally left visible.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  iamai2025: {
    label: "IAMAI, Internet in India Report 2025, reported 29 January 2026",
    url: "https://www.businesstoday.in/technology/news/story/indias-internet-user-base-tops-950-million-as-rural-growth-ai-drive-adoption-513353-2026-01-29",
  },
  npci: {
    label: "NPCI data, 1 December 2026",
    url: "https://www.businesstoday.in/latest/trends/photo/upi-in-november-about-9500-payments-every-second-and-a-record-824-million-a-day-570538-2026-12-01",
  },
  iamai2024: {
    label: "IAMAI and Kantar, Internet in India Report 2024, reported 16 January 2025",
    url: "https://www.business-standard.com/india-news/india-s-internet-users-to-exceed-900-mn-in-2025-driven-by-indic-languages-125011600835_1.html",
  },
  udyam: {
    label: "Ministry of MSME, reported 26 November 2026",
    url: "https://knnindia.co.in/news/newsdetails/msme//udyam-portal-assist-platform-cross-10-crore-msme-registrations-govt",
  },
  unicommerce: {
    label: "Unicommerce festive report, reported 6 November 2026",
    url: "https://www.medianews4u.com/85-of-diwali-2026-festive-orders-valued-below-%E2%82%B91000-unicommerce-report/",
  },
  clickpost: {
    label: "ClickPost, published October 2025",
    url: "https://www.clickpost.ai/blog/tier-2-and-3-ecommerce-statistics-india",
  },
  techcrunch: {
    label: "TechCrunch, 15 February 2026",
    url: "https://www.techcrunch.com/2026/02/15/india-has-100m-weekly-active-chatgpt-users-sam-altman-says/",
  },
  ibef: {
    label: "Ministry of MSME data via IBEF, August 2026",
    url: "https://www.ibef.org/uploads/industry/Infrographics/large/MSME-Infographic-August-2026.pdf",
  },
};

const india: CountryPageData = {
  slug: "india",
  country: "India",

  seo: {
    title: "Bixeltek India | Websites, Marketing & Automation",
    description:
      "We build your website, bring in the right customers and automate follow-up, with UPI, WhatsApp and Indian languages designed in. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/india",
    locale: "en_IN",
    hreflang: "en-IN",
    keywords: [
      "digital marketing agency India",
      "website development India",
      "marketing automation India",
      "WhatsApp marketing India",
      "local SEO India",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "India", href: "/india" },
    ],
    schema: { name: "Bixeltek", areaServed: "India", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | INDIA",
    h1: "Let's build a business that takes you to the next level.",
    highlight: "takes you to the next level.",
    lead:
      "We help you build a website or online store your customers trust, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between WhatsApp chats, spreadsheets and memory.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you are starting out or already running a team, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "india-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "UPI payment received", amount: "₹1,499", from: "via payment link on WhatsApp" },
      chat: { name: "New enquiry", greetings: ["नमस्ते", "నమస్కారం", "வணக்கம்", "Hello"], reply: "Hi! Is this available in size M?" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 11:00" },
      note:''
    },
  },

  /* 2 · INDIA RIGHT NOW */
  now: {
    eyebrow: "India, right now",
    h2: "India isn’t getting ready for digitalization. It’s already there.",
    highlight: "It’s already there.",
    stats: [
      { value: 958, suffix: "", unit: "million", caption: "active internet users in India in 2025, with about 548 million of them in rural India.", source: SRC.iamai2025 },
      { value: 824, suffix: "", unit: "million", caption: "UPI transactions a day on average in November 2026, a record.", source: SRC.npci },
      { value: 98, suffix: "%", caption: "of internet users accessed content in Indian languages.", source: SRC.iamai2024 },
      { value: 10, suffix: "", unit: "crore+", caption: "business registrations across the Udyam portal and the Udyam Assist platform, a milestone crossed on 30 October 2026.", source: SRC.udyam },
    ],
    body:
      "These numbers describe the market you already sell into. People are online, they pay by phone, they use their own languages, and there is no shortage of businesses for them to choose from. The useful question is how well your business is set up for that. The next sections show where we usually find the gaps.",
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

  outro:
    "You don't need to fix everything at once. Let's find the gap that's costing your business the most.",
  cta: {
    label: "Tell us about your business",
    source: "india-problems",
    href: "#start",
  },
},

  /* 4 · BUILD. GROW. AUTOMATE. */
  pillars: {
    eyebrow: "Build. Grow. Automate.",
    h2: "Three things. Done properly. Working together.",
    intro: [
      "Think of Build, Grow and Automate as three stages of one plan. Build gives your business a foundation customers can trust. Grow brings relevant people to it. Automate makes sure every enquiry and customer is followed up without depending on anyone’s memory. Each stage makes the next one work better, and each one is weaker without the one before it.",
      "You don’t need all three at once. We start with the stage your business needs most and plan the rest around it.",
    ],
    stages: [
      {
        name: "Build",
        tone: "violet",
        icon: "hammer",
        kicker: "Stage one",
        purpose: "Create the digital foundation. A presence your customers trust quickly.",
        // Short names on the card (user request). Full doc wording: see content v2, Section 4.
        items: [
          "Fast websites and online stores",
          "Checkout and payments",
          "Landing pages",
          "Content in your customers’ languages",
          "Conversion and analytics tracking",
          "Forms, consent and privacy pages",
        ],
        connectLabel: "Why it comes first",
        connect: "Everything in Grow sends people to this foundation, and everything in Automate relies on the forms, tracking and customer records we set up here.",
      },
      {
        name: "Grow",
        tone: "peach",
        icon: "trending",
        kicker: "Stage two",
        purpose: "Bring relevant visitors, enquiries and customers.",
        items: [
          "Local SEO and Google Business Profile",
          "Search and AI search visibility",
          "Meta, Google and YouTube ads",
          "Short video and social content",
          "Seasonal campaign planning",
        ],
        connectLabel: "How it connects",
        connect: "Grow works because Build is in place. Visitors land on pages that load, explain and capture their details. What Grow brings in then flows straight into Automate, so new enquiries are handled, not left waiting.",
      },
      {
        name: "Automate",
        tone: "mint",
        icon: "workflow",
        kicker: "Stage three",
        purpose: "Improve follow-up, operations and customer management.",
        items: [
          "CRM and lead routing",
          "WhatsApp Business automation",
          "AI assistants with human handover",
          "Invoicing, reminders and GST invoices",
          "Plain-language dashboards",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer you reached in Grow gets a quick reply, a booking or a payment link, a reminder, and a reason to come back. The data from each step goes back into your reports, so the next round of Build and Grow decisions rests on what actually happened.",
      },
    ],
    example: {
      label: "For example, a clinic",
      steps: [
        { stage: "Build", text: "creates a clear appointment page." },
        { stage: "Grow", text: "brings in people searching nearby." },
        { stage: "Automate", text: "confirms each booking on WhatsApp, sends a reminder and records who didn’t turn up." },
      ],
    },
  },

  /* 5 · DPDP */
  dpdp: {
    eyebrow: "Your customers’ data",
    h2: "What India’s data protection law means for your business.",
    body: [
      "If your business collects personal data digitally, such as names and phone numbers through an enquiry form, a WhatsApp list or a customer spreadsheet, the Digital Personal Data Protection Act, 2023 (DPDP Act) is likely to apply to how you handle it. Your legal adviser can tell you exactly how it applies to you.",
      "You don’t have to wait for a deadline to do this well. Clear consent and tidy records are good practice, and they help customers feel comfortable sharing their details with you.",
    ],
    phasesIntro: "The rules are being introduced in phases.",
    phases: [
      { date: "14 Nov 2025", iso: "2025-11-14", title: "Rules notified", text: "Some provisions, such as those setting up the Data Protection Board, took effect straight away." },
      { date: "13 Nov 2026", iso: "2026-11-13", title: "Consent managers", text: "The rules for consent managers apply." },
      { date: "13 May 2027", iso: "2027-05-13", title: "Most business duties", text: "Notices, security safeguards, reporting a data breach, deleting data you no longer need and handling requests from individuals are scheduled to apply." },
    ],
    penaltiesIntro: "On penalties: the Act sets maximum penalties of",
    penalties: [
      { amount: "₹250 crore", text: "for failing to maintain reasonable security safeguards" },
      { amount: "₹200 crore", text: "for failing to report a data breach or for breaching obligations about children’s data" },
      { amount: "₹50 crore", text: "for other violations" },
    ],
    penaltyNote: "These are upper limits, and the Data Protection Board decides any penalty after looking at the facts of the case.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear notices and consent on every enquiry form and WhatsApp opt-in",
      "Secure storage and sensible access rules for customer data",
      "A simple breach response checklist your team can follow",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "india-dpdp", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might find you through an AI answer.",
    body: [
      "People still use Google to find businesses. But they're also asking ChatGPT, Gemini and other AI tools for recommendations, comparisons and answers before deciding who to contact.",
      "When someone asks for the best dentist in Pune, a reliable software company in Hyderabad or a good manufacturer in Mumbai, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer?",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini or another AI assistant.",
      "Search for something your potential customers might ask, such as 'Best web development, Google Ads and Meta Ads agency in Hyderabad.'",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages, organise content around customer questions, keep important business information consistent, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best web development, Google Ads and Meta Ads agency in Hyderabad",
      answers: [
        "Businesses with clear service information",
        "Businesses with consistent details and genuine reviews",
        "Check whether your business appears",
      ],
    },
    disclaimer:
      "There is no guaranteed position in an AI-generated recommendation. What we can do is strengthen the information, content and online presence that help these platforms understand your business.",
    cta: {
      label: "Check My Online Visibility",
      source: "india-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
  eyebrow: "Seasonal selling",
  h2: "Be ready before the season starts.",
  intro:
    "Whether it is Diwali, Christmas, Eid or a wedding season, the businesses that prepare early are better placed when customers start asking.",
  scope: {
    label: "What the data covers",
    text: "Unicommerce’s report on Diwali 2026 looked at orders processed through its platform between 6 October and 4 November 2026.",
    source: SRC.unicommerce,
  },
  insights: [
    {
      value: 21,
      suffix: "%",
      label: "growth in order volumes compared with the same period in 2025",
      visual: "growth",
      meaningTitle: "Be ready before the rush",
      meaning: "Seasonal campaigns work best when pages, offers and WhatsApp journeys are ready before the season starts.",
    },
    {
      value: 85,
      suffix: "%",
      label: "of orders were worth less than ₹1,000",
      visual: "basket",
      meaningTitle: "Make small baskets count",
      meaning: "Offers work best when they make sense for small baskets as well as large ones.",
    },
  ],
  caveat: "This depends on what you sell. A jeweller’s festive season looks different from a snack brand’s.",
  planTitle: "How we plan a season",
  plan: [
    { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and enquiries and pick the two or three seasons worth planning for." },
    { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and WhatsApp journeys are ready and tested ahead of time." },
    { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching enquiries as they arrive." },
    { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
  ],
  note: "Dates vary by year, state and community, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
  cta: { label: "Plan my next season", source: "india-calendar", href: "#start" },
},

  /* 8 · BEYOND THE METROS */
  metros: {
    eyebrow: "Beyond the metros",
    h2: "Your next customers may not live where you’re looking.",
    tiers: [
      { label: "Tier 3 cities", value: 41, tone: "violet" },
      { label: "Metros and Tier 1", value: 34, tone: "blue" },
      { label: "Tier 2 cities", value: 24, tone: "peach" },
    ],
    cod: {
      value: 52,
      label: "of Tier 3 orders were cash on delivery, Diwali 2025",
      body: "Cash on delivery was also still a large part of the picture. ClickPost’s analysis of 42.5 million shipments found it accounted for 52% of Tier 3 orders during Diwali 2025.",
      source: SRC.clickpost,
    },
    approach:
      "We don’t assume that every customer outside the metros behaves the same way. We look at your own orders, enquiries and Google data to see where your customers really are, then plan around what we find. Built for India, next, explains how payments, delivery, WhatsApp and language change when you sell to customers in smaller cities.",
    cta: { label: "Help me reach beyond my city", source: "india-metros", href: "#start" },
  },

  /* 9 · BUILT FOR INDIA */
  local: {
    eyebrow: "Built for India",
    h2: "Built around how your customers buy in India.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In India...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "UPI is the everyday way to pay.", soWe: "We make UPI the simplest option at checkout, in payment links sent over WhatsApp, and by QR code at your counter. Cards, netbanking, wallets and EMI stay available for larger purchases." },
      { icon: "truck", inCountry: "Many customers still pay cash on delivery.", soWe: "Where COD makes sense for your product, we offer it with an order confirmation message before dispatch, clear delivery timelines and a visible returns policy, so refused parcels and failed deliveries are easier to manage. Where it doesn’t make sense, we offer a small prepaid incentive instead." },
      { icon: "message", inCountry: "For many businesses, WhatsApp is the front desk.", soWe: "We build catalogues, quick replies and follow-ups where your customers already message you, and hand each conversation to the right person. We send marketing messages only to people who have agreed to receive them, and we keep a record of that consent." },
      { icon: "languages", inCountry: "Your customers read, search and decide in different languages.", soWe: "Nearly all internet users access content in Indian languages, but that doesn’t tell us which language your customer wants to buy in. So we ask you, check your enquiries and search data, and start with one or two languages. We write natively, with attention to how people actually speak, and add more languages in stages." },
      { icon: "shield", inCountry: "A new customer has no reason to trust you yet.", soWe: "We put proof near the top: real photos, genuine reviews, your address and contact details, and your GSTIN and Udyam registration where it helps a buyer. We never write or buy reviews." },
      { icon: "smartphone", inCountry: "Customers browse on phones of every price and networks of every quality.", soWe: "We test pages on mid range Android phones and slower connections, keep them light, and make calling, messaging and paying one tap away." },
      { icon: "receipt", inCountry: "Running a business here means GST, and now data protection.", soWe: "We show your business details clearly, set up invoices with the fields GST requires, and build consent and privacy notices that match the DPDP requirements explained above. We build the systems. Your CA and legal adviser confirm the rules that apply to you." },
      { icon: "calendar", inCountry: "Your selling seasons depend on your state, community and customers.", soWe: "We plan around the festivals and seasons your customers actually celebrate, using the selling calendar above and your own sales history, not a generic national calendar." },
    ],
  },

  /* 10 · WHO WE WORK WITH */
  
personas: {
  eyebrow: "Industries we serve",
  h2: "Digital solutions for the businesses we work with.",
  intro:
    "We work across industries, helping businesses attract customers, improve everyday operations and build better digital experiences.",

  items: [
    {
      icon: "store",
      who: "Shops, showrooms and local businesses",
      start: "Get found locally, showcase your products and turn more enquiries into sales.",
    },
    {
      icon: "shopping-bag",
      who: "D2C and online brands",
      start: "Build better online stores, reduce abandoned purchases and bring customers back.",
    },
    {
      icon: "stethoscope",
      who: "Clinics, hospitals and diagnostics",
      start: "Attract more patients, simplify appointment bookings and manage enquiries.",
    },
    {
      icon: "graduation-cap",
      who: "Coaching, schools and training institutes",
      start: "Generate admission enquiries, manage student leads and simplify enrolment.",
    },
    {
      icon: "building-2",
      who: "Real estate and construction",
      start: "Showcase properties, qualify buyer enquiries and organize site visits.",
    },
    {
      icon: "factory",
      who: "Manufacturers and exporters",
      start: "Present your products, reach new buyers and streamline quotation enquiries.",
    },
    {
      icon: "utensils",
      who: "Restaurants, cafés and cloud kitchens",
      start: "Build direct ordering experiences, simplify reservations and bring customers back.",
    },
    {
      icon: "rocket",
      who: "Startups and SaaS",
      start: "Launch credible product experiences, attract users and build scalable systems.",
    },
    {
      icon: "scale",
      who: "CA firms, lawyers and consultants",
      start: "Build professional credibility, attract relevant enquiries and manage client follow-ups.",
    },
  ],

  footnote: {
    stat: "99.3%",
    text: "Registered MSMEs on Udyam are 99.3% micro enterprises, as of 31 January 2026.",
    source: SRC.ibef,
    close:
      "Whether you're a growing small business or an established company, we focus on building what your business actually needs.",
  },
},


  /* 11 · HOW WE WORK */
  process: {
    eyebrow: "How we work",
    h2: "Our Proven Five-Step Process for Business Growth",
    steps: [
      { title: "Discuss", text: "We start with your business, not our menu: who your customers are, how they find you, where they drop off and what you want next.", get: "A short summary of what we heard, so you can correct us." },
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in ₹." },
      { title: "Build", text: "We build the foundation: your site, your tracking, your channels, your systems.", get: "Regular progress updates, and a chance to review work before it goes live." },
      { title: "Grow and automate", text: "We bring the right people in, then set up the systems that handle the repetitive work, so growth doesn’t mean more chaos.", get: "Live campaigns and working follow-up, with clear owners for each." },
      { title: "Optimize", text: "Every month you see what worked, what didn’t and what we’re changing, in plain language with real numbers.", get: "A monthly report and a short call to go through it." },
    ],
  },

  /* 12 · WHY CHOOSE US */
  whyChooseUs: {
    eyebrow: "Why businesses choose us",
    h2: "Your business needs more than another digital agency.",
    intro:
      "You don't need separate teams building your website, running your marketing and managing your follow-ups without knowing what the others are doing. You need a team that understands how these pieces affect each other and builds them around the way your business operates.",
    items: [
      {
        title: "One team. Connected execution.",
        description:
          "Your website, marketing and automation work together. We plan them as connected parts of your business rather than isolated services.",
      },
      {
        title: "Strategy before execution.",
        description:
          "We understand your customers, goals and existing challenges before recommending what to build, where to invest and what to improve first.",
      },
      {
        title: "Built around Indian customers.",
        description:
          "From UPI and WhatsApp to regional languages, COD and mobile-first experiences, we account for how your customers discover, evaluate and buy.",
      },
      {
        title: "Technology that works together.",
        description:
          "Your website, CRM, marketing channels and business workflows should exchange information. We connect the systems that help your team work more efficiently.",
      },
      {
        title: "Clear ownership and transparency.",
        description:
          "Your domain, website, advertising accounts and business data remain yours. You know what we're working on, what it costs and what is happening.",
      },
      {
        title: "Focus on outcomes that matter.",
        description:
          "We look beyond traffic and impressions. We want to understand enquiries, qualified leads, conversions, sales and the operational improvements our work creates.",
      },
    ],
  },

  /* 13 · REAL PROJECTS */
  projects: {
    eyebrow: "Real projects",
    h2: "Work we've done. Solutions we've delivered.",
    intro:
      "Every business comes with a different challenge. Explore how we've approached real projects, built digital solutions and helped businesses move forward.",
    projects: [
      {
        name: "Guerr",
        industry: "D2C Apparel & Mobile Commerce",
        image: guerrImg,
        imageAlt: "Guerr mobile commerce storefront and admin platform",
        challenge:
          "Guerr needed a custom direct-to-consumer commerce platform with secure mobile checkout, abandoned-cart recovery, and an admin sales dashboard.",
        approach:
          "We built Android and iOS apps on a custom Medusa commerce backend with OTP-secured checkout, Razorpay payments, affiliate workflows, and a custom admin panel.",
        services: ["Custom Medusa Backend", "Android & iOS Apps", "Razorpay + OTP Checkout", "Affiliate Workflows"],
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
    eyebrow: "Our promises",
    h2: "The Bixeltek standard.",
    points: [
      { title: "Plain language.", description: "If we can’t explain it simply, we haven’t understood it well enough." },
      { title: "Honest numbers.", description: "We report what happened, including the parts that didn’t work." },
      { title: "Your business, your assets.", description: "Your ad accounts, domain, data and content are set up in your name and belong to you." },
      { title: "Rupees, clearly.", description: "Quotes in ₹, with GST shown separately. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 13 · PROOF (hidden until real) */
  proof: { enabled: false },

  /* 14 · CITIES */
  cities: {
    eyebrow: "Wherever you are in India",
    h2: "Your city has its own rules. We learn them.",
    intro: "Your city, your language and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "North", cities: ["Delhi NCR", "Noida", "Gurugram", "Jaipur", "Lucknow", "Chandigarh"], languages: ["Hindi", "Punjabi"], text: "A wide mix of retail, education, healthcare, jewellery and handicraft businesses. We focus on reviews, clear local details and enquiries that get answered quickly. Hindi and Punjabi content where it helps.", href: "/india/delhi" },
      { region: "West", cities: ["Mumbai", "Ahmedabad", "Surat", "Nagpur"], languages: ["Marathi", "Hindi", "Gujarati"], text: "Dense competition across retail, services, finance and D2C brands. We focus on local search visibility and fast, organised follow-up on every enquiry.", href: "/india/mumbai" },
      { region: "South", cities: ["Hyderabad"], languages: ["Telugu"], text: "Pharma, IT services, healthcare, real estate and trade. We focus on local search and enquiry handling, with Telugu content where it helps.", href: "/india/hyderabad" },
      { region: "South", cities: ["Bengaluru"], languages: ["Kannada"], text: "Software, services, startups and education. We focus on clear service pages, search visibility and lead qualification, with Kannada content where your customers need it.", href: "/india/bangalore" },
      { region: "South", cities: ["Chennai", "Kochi", "Coimbatore", "Visakhapatnam"], languages: ["Tamil", "Malayalam", "Telugu"], text: "Manufacturing, textiles, engineering, SaaS and exports. We focus on catalogue sites, quote enquiries and local-language content for regional customers.", href: "/india/chennai" },
      { region: "Central & East", cities: ["Pune", "Kolkata", "Indore", "Bhopal"], languages: ["Marathi", "Bengali", "Hindi"], text: "Manufacturing, automotive, IT services, education and real estate. We focus on local search visibility, structured service pages and organised enquiry follow-up.", href: "/india/pune" },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 15 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. Many projects start with one clear problem and a modest budget, such as an unanswered WhatsApp inbox or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Will you build in Hindi, Telugu, Tamil and other Indian languages?", a: "Tell us which languages your customers use and we’ll plan content with you, starting with the ones that matter most. Built for India, above, explains how we choose." },
      { q: "Can you set up UPI and payment gateways?", a: "Yes. We set up the payment methods your customers use, such as UPI, cards, netbanking, wallets and EMI, plus cash on delivery with order confirmation where it makes sense. Which gateway suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with DPDP compliance?", a: "We build consent, notices and secure data handling into your website, forms, WhatsApp flows and systems. We’re not a law firm, so we work alongside your legal adviser on how the law applies to you. The data protection section above explains the timeline." },
      { q: "Do you only work with businesses in big cities?", a: "No. We work with businesses across India, including smaller cities and towns. Beyond the metros, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, a WhatsApp auto-reply. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in ₹, with GST shown separately and third party costs listed on their own." },
      { q: "Do I own my website, ad accounts and data?", a: "Yes. They’re your business assets, set up in your name." },
      { q: "What do I need to give you to get started?", a: "A conversation about your business and access to what you already have, such as your Google profile, website, ad accounts and customer enquiries. If you don’t have these yet, we’ll help you set them up." },
      { q: "I already have an agency. Why would I talk to you?", a: "A second opinion costs you nothing. We’ll look at what you have and tell you where we think the leaks are, whether or not you work with us." },
    ],
  },

  /* 16 · FINAL CTA */
  finalCta: {
    eyebrow: "Your next step",
    h2: "Let’s build what’s next.",
    body:
      "Tell us about your business in two minutes. We’ll read what you send and come back with three things. If we’re not the right fit, we’ll say so. No pitch deck, no pressure.",
    returns: [
      "Where we think customers or enquiries are slipping",
      "What we’d fix first",
      "What that would involve",
    ],
    fields: {
      name: "Your name",
      whatsapp: "WhatsApp number",
      whatsappHint: "e.g. +91 98765 43210",
      business: "Business name",
      city: "City",
      helpLabel: "What would you like help with?",
      helpOptions: [
        "A new website or store",
        "More customers and enquiries",
        "Better Google and AI visibility",
        "WhatsApp and automation",
        "Not sure yet",
      ],
    },
    consent:
      "I agree that Bixeltek may contact me on WhatsApp or by phone about this enquiry. Bixeltek will use my details only to respond to it, and I can withdraw my consent at any time by writing to hello@bixeltek.com.",
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // doc: include only if Bixeltek sends marketing messages
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll message you on WhatsApp soon.",
    privacyLine: "We use your details only to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Part B of the doc, condensed. Logged to the console in development. */
  flags: [
    { where: "hero / seo", note: "Confirm hreflang languages Bixeltek can deliver before adding hi-IN, te-IN, etc." },
    { where: "now", note: "98% Indian-language figure is from the 2024 report. Check whether IAMAI 2025 updates it." },
    { where: "now", note: "Refresh UPI (Nov 2026) and Udyam figures in launch week." },
    { where: "problems", note: "Confirm GBP + review process, WhatsApp Business scope, page speed testing, native language delivery, integrations." },
    { where: "pillars", note: "Confirm every Build / Grow / Automate service line, platforms, CRM tools, WhatsApp API provider status, the clinic example." },
    { where: "dpdp", note: "Legal review of dates, penalty wording and scope. Check whether MeitY shortened timelines (Jan 2026 consultation)." },
    { where: "aiSearch", note: "Confirm the AI visibility check is offered. Refresh or remove the Feb 2026 ChatGPT figure." },
    { where: "calendar", note: "Verify festival windows against a 2027 calendar. No lead-time promises." },
    { where: "metros", note: "Look for a Diwali 2026 COD figure to replace the 2025 ClickPost number." },
    { where: "local", note: "Confirm payment gateways, COD setup, WhatsApp policy compliance, native writers, review policy, GST invoice fields (CA)." },
    { where: "personas", note: "Confirm each starting point; legal review of healthcare, real estate (RERA) and professional services wording." },
    { where: "process / standard", note: "Confirm progress updates, monthly report + call, ownership terms, billing practice, response time [X working days]." },
    { where: "cities", note: "Confirm each cluster is served. Page must not imply offices." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "finalCta", note: "Fill [X working days] and hello@bixeltek.com. Legal review of consent wording. Publish the privacy notice first." },
    { where: "proof", note: "Hidden until real, permissioned case studies exist." },
  ],
};

export default india;
