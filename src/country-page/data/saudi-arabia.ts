// data/saudi-arabia.ts
// Same shape as data/india.ts. Researched 9 and 10 December 2026.
// Every figure carries a source and date in SRC below. Items that could not be traced
// to a source were left out or written without a number, and are listed in `flags`.
// Section pointers use names ("Built for Saudi Arabia, below"), not numbers.
// Bracketed placeholders such as [confirm ...] are intentionally left visible.
//
// Notes for the developer:
// - `metros.cod` is reused as the regional callout (the slot holds one sourced stat).
//   Saudi Arabia has no sourced cash on delivery share, so none is shown.
// - `dpdp` holds the Saudi PDPL content under the same key so the section component is reused.
// - The page needs a right to left Arabic version before hreflang ar-SA is added.
// - `projects` reuses the real projects from the India page. See the flag before launch.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";
import dentalImg from "@/assets/dental-clinic.jpg";
import medicalImg from "@/assets/medical-clinics-overview.jpg";
import physiotherapyImg from "@/assets/physiotherapy-overview.jpg";
import pharmaImg from "@/assets/pharma-healthcare-overview.jpg";
import hvacImg from "@/assets/hvac.jpg";
import plumbingImg from "@/assets/plumbing-overview.jpg";
import landscapingImg from "@/assets/landscaping-overview.jpg";
import realEstateImg from "@/assets/real-estate-overview.jpg";
import constructionImg from "@/assets/constructing-overview.jpg";
import legalImg from "@/assets/legal-overview.jpg";
import retailImg from "@/assets/retail-overview.jpg";
import fashionImg from "@/assets/fashion-overview.jpg";
import foodImg from "@/assets/food-beverage-overview.jpg";
import techImg from "@/assets/technology-overview.jpg";
import manufacturingImg from "@/assets/manufacturing-overview.jpg";
import oilGasImg from "@/assets/oil-gas-overview.jpg";
import automotiveImg from "@/assets/automative-overview.jpg";
import telecomImg from "@/assets/web-and-mobile-overview.jpg";
import hospitalityImg from "@/assets/hospitality-overview.jpg";
import travelImg from "@/assets/travel-overview.jpg";
import nonProfitImg from "@/assets/non-profit-overview.jpg";
import governmentImg from "@/assets/consulting-overview.jpg";

const SRC = {
  gastat2026: {
    label: "GASTAT, ICT Access and Usage Survey 2026, reported 1 November 2026",
    url: "https://www.arabnews.pk/business/saudi-arabias-internet-penetration-hits-996-gastat-3005803",
  },
  sama2025: {
    label: "SAMA, e-payments share of retail payments in 2025, published 2026",
    url: "https://www.sama.gov.sa/en-us/mediacenter/news/pages/news-1139.aspx",
  },
  moc: {
    label: "Ministry of Commerce, Business Sector Bulletin Q2 2026, reported 15 July 2026",
    url: "https://www.arabnews.com/node/2650981",
  },
  mocRegions: {
    label: "Ministry of Commerce, Business Sector Bulletin Q2 2026, via Qoyod",
    url: "https://www.qoyod.com/en/reports/saudi-commercial-registers-q2-2026/",
  },
  obg: {
    label: "Oxford Business Group with the Social Development Bank, reported 5 January 2026",
    url: "https://en.sharikatmubasher.com/news/article/21526889/saudi-msmes-contribute-287-of-gdp-as-freelancer-economy-expands?lang=en",
  },
  cstAi: {
    label: "CST, Saudi Internet Report (fifth edition), reported 9 August 2026",
    url: "https://english.aawsat.com/node/5305043",
  },
  redseer: {
    label: "Redseer, 30 July 2025",
    url: "https://redseer.com/articles/bnpl-a-key-growth-engine-for-online-retail-in-ksa/",
  },
  ramadan: {
    label: "Khaleej Times, citing the UAE Astronomy Centre, 2026",
    url: "https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates",
  },
};

const saudiArabia: CountryPageData = {
  slug: "saudi-arabia",
  country: "Saudi Arabia",

  seo: {
    title: "Bixeltek Saudi Arabia | Websites, Marketing & Automation",
    description:
      "We build your website or store, bring in the right customers and automate follow-up, in Arabic and English, with mada and Apple Pay built in. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/saudi-arabia",
    locale: "en_SA",
    hreflang: "en-SA",
    keywords: [
      "digital marketing agency Saudi Arabia",
      "website development Saudi Arabia",
      "ecommerce website development Saudi Arabia",
      "marketing automation Saudi Arabia",
      "Arabic SEO Saudi Arabia",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Saudi Arabia", href: "/saudi-arabia" },
    ],
    schema: { name: "Bixeltek", areaServed: "Saudi Arabia", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | SAUDI ARABIA",
    h1: "Your next customer is looking. Will they find you or your competitor?",
    highlight: "find you or your competitor?",
    lead:
      "We help you build a website or online store your customers trust, in Arabic and English, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between WhatsApp chats, spreadsheets and memory.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you run a shop in Riyadh, a clinic in Jeddah or a supply business in the Eastern Province, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "saudi-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "SAR 349", from: "via mada on your store" },
      chat: { name: "New enquiry", greetings: ["مرحباً", "أهلاً", "Hello"], reply: "مرحباً! هل هذا متوفر بمقاس M؟" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 5:00 PM" },
      note: "",
    },
  },

  /* 2 · SAUDI ARABIA RIGHT NOW */
  now: {
    eyebrow: "Saudi Arabia, right now",
    h2: "Your customers are already online, and already paying digitally.",
    highlight: "already paying digitally.",
    stats: [
      { value: 99.6, suffix: "%", caption: "of people aged 15 to 74 used the internet in 2026, and 98.4% of them went online through a mobile phone.", source: SRC.gastat2026 },
      { value: 85, suffix: "%", caption: "of retail payments in 2025 were electronic, up from 79% in 2024.", source: SRC.sama2025 },
      { value: 74.5, suffix: "%", caption: "of internet users bought goods or services online, according to the same 2026 survey.", source: SRC.gastat2026 },
      { value: 1.9, suffix: "", unit: "million+", caption: "active commercial registrations at the end of Q2 2026, so your customer has plenty of businesses to compare.", source: SRC.moc },
    ],
    body:
      "These numbers describe the market you already sell into. Almost everyone is online, on a phone, paying digitally and used to buying online, and there is no shortage of businesses to choose from. The useful question is how well your business is set up for that. The next sections show where we usually find the gaps.",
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
    outro: "If you nodded at even one of these, tell us which one. It’s a good place to start.",
    cta: { label: "Tell us about your business", source: "saudi-problems", href: "#start" },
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
        items: [
          "Fast websites and online stores",
          "Checkout and payments",
          "Landing pages",
          "Arabic and English, designed right to left and left to right",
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
          "Arabic and English search visibility, including AI search",
          "Snapchat, TikTok, Meta, Google and YouTube ads",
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
          "AI assistants with human handover, in Arabic and English",
          "Invoicing, reminders and e-invoicing connections",
          "Plain-language dashboards",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer you reached in Grow gets a quick reply, a booking or a payment link, a reminder, and a reason to come back. The data from each step goes back into your reports, so the next round of Build and Grow decisions rests on what actually happened.",
      },
    ],
    example: {
      label: "For example, a home furniture store",
      steps: [
        { stage: "Build", text: "creates a bilingual catalogue with mada, Apple Pay and instalment options at checkout." },
        { stage: "Grow", text: "brings in people searching for furniture in your city." },
        { stage: "Automate", text: "confirms each order on WhatsApp, sends delivery updates and asks for a review once the sofa has arrived." },
      ],
    },
  },

  /* 5 · PDPL (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "Your customers’ data",
    h2: "What Saudi Arabia’s data protection law means for your business.",
    body: [
      "If your business collects personal data, such as names and phone numbers through an enquiry form, a WhatsApp list or a customer spreadsheet, the Personal Data Protection Law (PDPL) is likely to apply to how you handle it. The Saudi Data and AI Authority (SDAIA) oversees it. Your legal adviser can tell you exactly how it applies to you.",
      "Clear consent and tidy records are good practice, and they help customers feel comfortable sharing their details with you.",
    ],
    phasesIntro: "The law is already in force.",
    phases: [
      { date: "7 Sep 2023", iso: "2023-09-07", title: "Regulations published", text: "The Implementing Regulations were published, and businesses were given a year to prepare." },
      { date: "14 Sep 2024", iso: "2024-09-14", title: "Full enforcement begins", text: "The PDPL became fully enforceable." },
      { date: "Jan 2026", iso: "2026-01-15", title: "Enforcement under way", text: "By mid January 2026, SDAIA had announced 48 enforcement decisions." },
    ],
    penaltiesIntro: "On penalties, the law allows",
    penalties: [
      { amount: "SAR 5 million", text: "as a fine for an organisation that breaches the law, which can be doubled for repeat violations" },
      { amount: "Up to 2 years in prison and SAR 3 million", text: "for an individual who deliberately and unlawfully discloses sensitive personal data" },
    ],
    penaltyNote: "These are upper limits. Penalties can also be a warning, the authority can require the decision to be published, and the outcome depends on the facts of the case.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear notices and consent in Arabic and English on every enquiry form and WhatsApp opt-in",
      "Marketing consent kept separate from enquiry consent, and recorded",
      "Secure storage and sensible access rules for customer data, including knowing whether any of it is sent abroad",
      "A simple breach response checklist your team can follow, built around the 72 hour notification window",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "saudi-pdpl", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might ask an AI before they call you.",
    body: [
      "People still use Google to find businesses. But more of them are also asking ChatGPT, Gemini, HUMAIN Chat and other AI tools for recommendations, comparisons and answers. The Communications, Space and Technology Commission’s Saudi Internet Report, reported in August 2026, found that 45.2% of internet users in Saudi Arabia use AI tools, more than double the previous year’s rate.",
      "When someone asks for the best dentist in Riyadh, a reliable contractor in Dammam or a good supplier in Jeddah, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer, in Arabic and in English?",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini, HUMAIN Chat or another AI assistant.",
      "Ask something your potential customers might ask, such as 'Best mobile app and web development company in Riyadh.' Try it in Arabic and in English, because the answers can differ.",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages in Arabic and English, organise content around customer questions, keep your business name and details consistent in both languages, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best mobile app and web development company in Riyadh",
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
      source: "saudi-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Be ready before the season starts.",
    intro:
      "Ramadan, the two Eids, Founding Day, National Day and White Friday each shape what your customers look for and when they shop. The businesses that prepare early are better placed when customers start asking. Ramadan and the Eids move about 11 days earlier each year, so the plan needs checking every year.",
    scope: {
      label: "Key dates for 2027",
      text: "Ramadan 2027 is expected to begin around 8 February, Eid al-Fitr around 9 or 10 March and Eid al-Adha on 16 or 17 May. Final dates depend on moon sighting and are announced locally.",
      source: SRC.ramadan,
    },
    insights: [
      {
        value: 20,
        suffix: "%+",
        label: "of online retail transaction value was buy now, pay later in 2024, and the share was still growing (Redseer, July 2025)",
        visual: "basket",
        meaningTitle: "Show instalments where they fit",
        meaning: "If your seasonal offers include higher value items, make instalment options visible at checkout, as long as they suit your margins.",
      },
      {
        value: 7,
        suffix: " days",
        label: "is the standard window for returning most online purchases under the Saudi E-Commerce Law, with some exceptions",
        visual: "growth",
        meaningTitle: "Plan returns before the peak",
        meaning: "Busy weeks bring more orders, and returns can follow within days. Have stock, delivery and refund steps ready before the season starts.",
      },
    ],
    caveat: "This depends on what you sell. A fashion retailer’s peak looks different from a clinic’s or a B2B supplier’s.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and enquiries and pick the two or three seasons worth planning for." },
      { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and WhatsApp journeys are ready and tested ahead of time." },
      { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching enquiries as they arrive." },
      { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
    ],
    note: "Dates vary by year, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
    cta: { label: "Plan my next season", source: "saudi-calendar", href: "#start" },
  },

  /* 8 · BEYOND THE BIG THREE REGIONS */
  metros: {
    eyebrow: "Beyond the big cities",
    h2: "Your next customers may not be where you’re looking.",
    tiers: [
      { label: "Riyadh region", value: 34.7, tone: "violet" },
      { label: "Makkah region", value: 20.7, tone: "blue" },
      { label: "Eastern Province", value: 15.7, tone: "peach" },
    ],
    cod: {
      value: 29,
      label: "of active commercial registrations are outside Riyadh, Makkah and the Eastern Province",
      body: "At the end of Q2 2026, Riyadh held 34.7% of active commercial registrations, Makkah 20.7% and the Eastern Province 15.7%. Qassim, Asir and Madinah each held about 5%, and the remaining regions about 14% between them. These are business registrations, so they show where businesses are, not where every customer lives.",
      source: SRC.mocRegions,
    },
    approach:
      "We don’t assume that a business in Abha buys, searches or messages like one in Riyadh. We look at your own orders, enquiries and Google data to see where your customers really are, then plan around what we find. Built for Saudi Arabia, next, explains how payments, delivery, WhatsApp and language shape that plan.",
    cta: { label: "Help me reach beyond my city", source: "saudi-regions", href: "#start" },
  },

  /* 9 · BUILT FOR SAUDI ARABIA */
  local: {
    eyebrow: "Built for Saudi Arabia",
    h2: "Built around how your customers buy in Saudi Arabia.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In Saudi Arabia...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Most retail payments are now electronic.", soWe: "We set up the payment methods your customers use, such as mada, Apple Pay, cards and wallets like STC Pay, and add buy now, pay later options such as Tabby or Tamara where your products and margins suit them. We keep checkout short on a phone and show the full price, including VAT, before payment." },
      { icon: "truck", inCountry: "Some customers still prefer cash on delivery.", soWe: "Where cash on delivery makes sense for your product, we offer it with an order confirmation message before dispatch, clear delivery windows and a visible returns policy, so refused parcels are easier to manage. Where it doesn’t make sense, we steer customers to prepaid options such as mada or instalments." },
      { icon: "message", inCountry: "For many businesses, WhatsApp is the front desk.", soWe: "We build catalogues, quick replies and follow-ups where your customers already message you, and hand each conversation to the right person. We send marketing messages only to people who have agreed to receive them, and we keep a record of that consent, in line with the PDPL and Saudi rules on unsolicited messages." },
      { icon: "languages", inCountry: "Your customers read, search and decide in Arabic and English.", soWe: "We design Arabic and English versions separately instead of translating one into the other: right to left layouts, Arabic typography, forms and prices that read naturally, and Arabic content written by native writers. We choose the main language with you, based on your customers, then add the second properly." },
      { icon: "shield", inCountry: "A new customer needs a reason to trust you.", soWe: "We put proof near the top: real photos, genuine reviews, your commercial registration and VAT number where relevant, and clear delivery and return terms. If you have a Maroof profile, we link to it. We never write or buy reviews." },
      { icon: "scale", inCountry: "The E-Commerce Law sets rules for online stores.", soWe: "We build stores that show your business details, the full price including fees and taxes, delivery and payment terms, and the return rights the law gives customers, including the standard seven day window and its exceptions. Your legal adviser confirms the rules for your products." },
      { icon: "smartphone", inCountry: "Almost everyone browses on a phone.", soWe: "We design for phones first, keep pages light, and make calling, messaging and paying one tap away. We test on a range of phones, not only the newest ones." },
      { icon: "receipt", inCountry: "Running a business here means VAT, e-invoicing and data protection.", soWe: "We show your business details clearly and set up invoices with the fields VAT requires. ZATCA brings taxpayers into e-invoicing integration in waves and notifies each business at least six months ahead. The 25th wave, for example, covers businesses with VAT-subject revenue above SAR 187,500 in any year from 2022 to 2025, with an integration deadline of 1 February 2027. Where it applies to you, we help connect your systems. We also build consent and privacy notices that match the PDPL requirements explained above. Your accountant and legal adviser confirm the rules that apply to you." },
      { icon: "megaphone", inCountry: "Paid advertising on social media has licensing rules.", soWe: "If we work with influencers or creators on your campaigns, we check that they hold the licence the General Commission for Audiovisual Media requires for paid advertising, and we label ads clearly." },
      { icon: "calendar", inCountry: "Your selling seasons follow the Hijri calendar and the national calendar, and your working week isn’t ours.", soWe: "We plan around Ramadan, the two Eids, Founding Day, National Day and White Friday, and around how business hours change in each, using your own sales history. We schedule replies and campaigns around the Saudi working week and holidays, and we recheck the dates every year." },
    ],
  },

  /* 10 · WHO WE WORK WITH */
  
personas: {
  eyebrow: "Industries we serve",
  h2: "Digital solutions for the businesses we work with.",
  intro:
    "From retail and hospitality to healthcare and industrial businesses, we help companies across Saudi Arabia attract customers, simplify operations and build better digital experiences.",

  items: [
    {
      icon: "stethoscope",
      who: "Dental Clinics",
      image: dentalImg,
      start: "Attract more cosmetic, implant, and general dentistry patients with bilingual pages and seamless appointment bookings.",
    },
    {
      icon: "stethoscope",
      who: "Medical Clinics",
      image: medicalImg,
      start: "Turn local Arabic and English searches into booked patient consultations with clear specialist profiles and WhatsApp follow-up.",
    },
    {
      icon: "stethoscope",
      who: "Physiotherapy",
      image: physiotherapyImg,
      start: "Help patients find the right rehabilitation and therapy services nearby and book sessions without friction.",
    },
    {
      icon: "shield",
      who: "Pharma & Healthcare",
      image: pharmaImg,
      start: "Build clinical authority, meet regulatory expectations, and connect healthcare buyers and providers to your capabilities.",
    },
    {
      icon: "hammer",
      who: "HVAC",
      image: hvacImg,
      start: "Capture urgent cooling and maintenance requests with local search visibility and instant tap-to-call or WhatsApp dispatch.",
    },
    {
      icon: "hammer",
      who: "Plumbing",
      image: plumbingImg,
      start: "Get your plumbing business found in local map packs and convert urgent mobile searches into booked service calls.",
    },
    {
      icon: "map-pin",
      who: "Landscaping",
      image: landscapingImg,
      start: "Showcase residential and commercial landscaping projects and capture quote requests across Saudi neighborhoods.",
    },
    {
      icon: "building-2",
      who: "Real Estate",
      image: realEstateImg,
      start: "Showcase properties and developments in Arabic and English, qualify buyer enquiries, and schedule viewings faster.",
    },
    {
      icon: "building",
      who: "Construction",
      image: constructionImg,
      start: "Present contracting capabilities and completed projects to win more infrastructure and commercial tender enquiries.",
    },
    {
      icon: "scale",
      who: "Legal",
      image: legalImg,
      start: "Establish professional credibility, highlight practice areas clearly, and turn corporate and individual searches into consultations.",
    },
    {
      icon: "store",
      who: "Retail",
      image: retailImg,
      start: "Connect local showroom discovery with online shopping, mada and Apple Pay checkout, and WhatsApp customer support.",
    },
    {
      icon: "shopping-bag",
      who: "Fashion & Apparel",
      image: fashionImg,
      start: "Build fast mobile storefronts with Tabby and Tamara instalments, seasonal campaigns, and automated repeat-buyer flows.",
    },
    {
      icon: "utensils",
      who: "Food & Beverage",
      image: foodImg,
      start: "Drive direct online orders, simplify WhatsApp reorders, and turn first-time diners into loyal repeat customers.",
    },
    {
      icon: "rocket",
      who: "Technology & SaaS",
      image: techImg,
      start: "Clarify complex product value, capture qualified B2B demo requests, and automate lead nurturing into your CRM.",
    },
    {
      icon: "factory",
      who: "Manufacturing",
      image: manufacturingImg,
      start: "Structure searchable product catalogues and technical specifications so procurement buyers can request quotes faster.",
    },
    {
      icon: "trending",
      who: "Oil, Gas & Energy",
      image: oilGasImg,
      start: "Build high-trust bilingual B2B portals for energy suppliers and route RFQ enquiries straight to your sales team.",
    },
    {
      icon: "truck",
      who: "Automotive",
      image: automotiveImg,
      start: "Attract buyers searching for vehicles, parts, and service centres with localized campaigns and instant booking flows.",
    },
    {
      icon: "smartphone",
      who: "Telecom",
      image: telecomImg,
      start: "Simplify enterprise and consumer plan discovery, capture service enquiries, and automate customer onboarding.",
    },
    {
      icon: "map-pin",
      who: "Hospitality",
      image: hospitalityImg,
      start: "Showcase rooms, dining, and guest experiences in Arabic and English and increase direct bookings without middleman fees.",
    },
    {
      icon: "plane",
      who: "Travel & Tourism",
      image: travelImg,
      start: "Reach domestic and international visitors with curated itineraries, bilingual landing pages, and instant WhatsApp booking.",
    },
    {
      icon: "users",
      who: "Non-profit",
      image: nonProfitImg,
      start: "Communicate impact clearly, grow community engagement, and make donor and volunteer sign-ups effortless.",
    },
    {
      icon: "briefcase-business",
      who: "Government",
      image: governmentImg,
      start: "Deliver accessible, bilingual digital portals and public-service communications built for clarity, speed, and trust.",
    },
  ],

  footnote: {
    stat: "87.1%",
    text: "Micro and small enterprises make up 87.1% of registered businesses in Saudi Arabia.",
    source: SRC.obg,
    close:
      "Whether you're running a small team or an established company, we focus on building what your business actually needs.",
  },
},


  /* 11 · HOW WE WORK */
  process: {
    eyebrow: "How we work",
    h2: "Our Proven Five-Step Process for Business Growth",
    steps: [
      { title: "Discuss", text: "We start with your business, not our menu: who your customers are, how they find you, where they drop off and what you want next.", get: "A short summary of what we heard, so you can correct us." },
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in SAR, with VAT shown separately." },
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
        title: "Built around Saudi customers.",
        description:
          "From mada, Apple Pay and instalments to Arabic right to left design, WhatsApp and VAT ready invoicing, we account for how your customers discover, evaluate and buy.",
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

  /* 13 · REAL PROJECTS (real Bixeltek work, not Saudi projects. See flags.) */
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
      { title: "Riyals, clearly.", description: "Quotes in SAR, with VAT shown separately. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 15 · PROOF (hidden until real, permissioned Saudi case studies exist) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Wherever you are in the Kingdom",
    h2: "Your city has its own rules. We learn them.",
    intro: "Your city, your language and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "Central", cities: ["Riyadh"], languages: ["Arabic", "English"], text: "The capital, and the region with the largest share of active commercial registrations in the Kingdom.", href: "/saudi-arabia/riyadh" },
      { region: "West", cities: ["Jeddah"], languages: ["Arabic", "English"], text: "Makkah region commercial, retail, trade, logistics, hospitality and services hub.", href: "/saudi-arabia/jeddah" },
      { region: "East", cities: ["Dammam", "Al Khobar", "Dhahran", "Jubail", "Al Hofuf", "Al Ahsa"], languages: ["Arabic", "English"], text: "Eastern Province energy, industrial supply, construction, healthcare and retail.", href: "/saudi-arabia/eastern-province" },
      { region: "West", cities: ["Medina", "Mecca", "Taif", "Yanbu"], languages: ["Arabic", "English"], text: "Hospitality, retail, healthcare and services for residents and visitors." },
      { region: "North", cities: ["Qassim", "Ha'il", "Tabuk"], languages: ["Arabic"], text: "Agriculture, trade, retail and regional services." },
      { region: "South", cities: ["Abha", "Jazan", "Khamis Mushait", "Najran", "Al Bahah"], languages: ["Arabic"], text: "Tourism, hospitality, trade, retail and local services." },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. Many projects start with one clear problem and a modest budget, such as an unanswered WhatsApp inbox or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Will you build in Arabic and English?", a: "Yes. We design the Arabic and English versions separately, with right to left layouts and Arabic content written by native writers, rather than translating one into the other. We’ll agree the main language with you, based on your customers. Built for Saudi Arabia, above, explains how." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you set up mada, Apple Pay and Tabby or Tamara?", a: "Yes. We set up the payment methods your customers use, such as mada, Apple Pay, cards and wallets, plus buy now, pay later options and cash on delivery with order confirmation where they make sense. Which gateway suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with PDPL compliance?", a: "We build consent, notices and secure data handling into your website, forms, WhatsApp flows and systems. We’re not a law firm, so we work alongside your legal adviser on how the law applies to you. The data protection section above explains the timeline." },
      { q: "Can you connect my store to ZATCA e-invoicing?", a: "Where e-invoicing integration applies to your business, we help connect your store and systems to compliant invoicing tools. Your accountant confirms whether and when it applies to you, because ZATCA notifies each business by wave." },
      { q: "Do you only work with businesses in Riyadh and Jeddah?", a: "No. We work with businesses across the Kingdom, including Eastern Province, Madinah, Qassim and Asir. Beyond the big cities, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, a WhatsApp auto-reply. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in SAR, with VAT shown separately and third party costs listed on their own." },
      { q: "Do I own my website, ad accounts and data?", a: "Yes. They’re your business assets, set up in your name." },
      { q: "What do I need to give you to get started?", a: "A conversation about your business and access to what you already have, such as your Google profile, website, ad accounts and customer enquiries. If you don’t have these yet, we’ll help you set them up." },
      { q: "I already have an agency. Why would I talk to you?", a: "A second opinion costs you nothing. We’ll look at what you have and tell you where we think the leaks are, whether or not you work with us." },
    ],
  },

  /* 18 · FINAL CTA */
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
      whatsappHint: "e.g. +966 50 123 4567",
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
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // include only if Bixeltek sends marketing messages, and keep it separate
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll message you on WhatsApp soon.",
    privacyLine: "We use your details only to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Add hreflang ar-SA only when a real right to left Arabic page exists. Confirm Arabic content capability and who writes it." },
    { where: "now", note: "Refresh in launch week. GASTAT 99.6% and 74.5% were read through news coverage (Arab News, 1 Nov 2026), not the GASTAT PDF. Check the primary report. SAMA 85% page date is unclear (shows 4/12/2026): confirm the publication date." },
    { where: "now", note: "1.9 million registrations is the Ministry of Commerce Q2 2026 bulletin (1,918,512 total), read via Arab News and Qoyod. Check the bulletin." },
    { where: "problems / pillars", note: "Confirm every Build / Grow / Automate line: Arabic RTL design, native Arabic writers, GBP in Arabic, Snapchat and TikTok ads, WhatsApp Business scope, e-invoicing connections, CRM tools, AI assistants in Arabic, the furniture store example." },
    { where: "dpdp", note: "Legal review. Dates: Implementing Regulations 7 Sep 2023 and full enforcement 14 Sep 2024 (IAPP 19 Oct 2023; Clyde & Co 30 Mar 2026). 48 enforcement decisions by mid Jan 2026 is from Clyde & Co. Fines (SAR 5m, doubled for repeat), 2 years and SAR 3m for sensitive data, and the 72 hour breach window were read in IAPP (Oct 2023) and Clyde & Co. Check the law as amended, the current regulations and who the competent authority is today." },
    { where: "dpdp / local", note: "Marketing consent: IAPP reads the Implementing Regulation as requiring consent for direct marketing with no exemption for prior contact. Confirm with counsel, and confirm CST anti-spam rules for WhatsApp and SMS." },
    { where: "aiSearch", note: "45.2% AI tool usage: CST Saudi Internet Report, 5th edition, reported by Asharq Al-Awsat on 9 Aug 2026 (https://english.aawsat.com/node/5305043). The reference year was not stated in the article, so check the report. Confirm the AI visibility check is offered. HUMAIN Chat is named as a real Saudi assistant: re-check it is still live." },
    { where: "calendar", note: "Ramadan 8 Feb, Eid al-Fitr 9 or 10 Mar, Eid al-Adha 16 or 17 May 2027 are UAE astronomy projections (Khaleej Times; The National, 9 Sep 2026). Saudi dates follow its own sighting and can differ by a day. Confirm Founding Day (22 Feb), National Day (23 Sep) and White Friday timing against the 2027 calendar. No lead time promises." },
    { where: "calendar", note: "BNPL over 20% of online retail value is 2024 data (Redseer, 30 Jul 2025). The 7 day return window is from a CMS 2019 article and Salla's help centre, not the current regulation text. Verify both. The cash on delivery share was not found in a credible source, so no number is shown." },
    { where: "metros", note: "Regional shares are the Q2 2026 Ministry of Commerce bulletin (issue 14) as reproduced by Qoyod. The 29% is derived (100 minus 71.1) and counts registrations, not customers. Check the bulletin." },
    { where: "local", note: "Confirm payment gateways (mada, Apple Pay, STC Pay, Tabby, Tamara), COD setup, WhatsApp policy compliance, review policy and native writers. Maroof: confirm what it covers and whether we link to it. Confirm E-Commerce Law summary with counsel: the Executive Regulations text (commercial register, Maroof, penalties up to SAR 1 million) could not be opened, and the CMS summary predates the final regulations." },
    { where: "local", note: "ZATCA 25th wave: VAT-subject revenue above SAR 187,500 in any of 2022 to 2025, integration deadline 1 Feb 2027, selection criteria published 24 Jul 2026 (KPMG, 29 Jul 2026). This is dated copy. Check ZATCA for newer waves in launch week, or replace with a general statement. Confirm the VAT rate and fields with an accountant." },
    { where: "local", note: "Influencer licence: GCAM's Mawthooq licence is for individuals advertising on social media (Clyde & Co, Sep 2022). Check current rules and whether they changed." },
    { where: "personas", note: "Confirm each starting point. Legal review for healthcare, real estate (the regulator's advertising licence rules), hospitality and professional services wording. 87.1% micro and small share is from Oxford Business Group via Sharikat Mubasher (5 Jan 2026): prefer a Monsha'at or GASTAT figure if available." },
    { where: "process / standard", note: "Confirm progress updates, monthly report and call, ownership terms, billing in SAR with VAT shown separately, response time, and which language the account team can work in." },
    { where: "cities", note: "Confirm each cluster is served. Sector descriptions are general knowledge and not from a source. The page must not imply offices." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "projects", note: "These are real Bixeltek projects for Indian clients (one mentions Razorpay). Decide whether to show them on the Saudi page, and replace them with Saudi projects when permissioned ones exist." },
    { where: "finalCta", note: "Fill the privacy contact and response time. Legal review of consent wording against the PDPL. Publish the privacy notice first. Confirm hello@bixeltek.com is the right address for this market." },
    { where: "proof", note: "Hidden until real, permissioned Saudi case studies exist." },
  ],
};

export default saudiArabia;
