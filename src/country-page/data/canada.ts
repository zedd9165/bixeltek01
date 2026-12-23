// data/canada.ts
// Same shape as data/india.ts and data/saudi-arabia.ts. Researched 10 December 2026.
// Every figure carries a source and date in SRC below. Items that could not be traced
// to a source were left out or written without a number, and are listed in `flags`.
// Section pointers use names ("Built for Canada, below"), not numbers.
// Bracketed placeholders such as [confirm ...] are intentionally left visible.
//
// Notes for the developer:
// - `metros.cod` is reused as the regional callout (the slot holds one sourced stat).
//   Cash on delivery is not a meaningful payment method in Canada, so none is shown.
// - `dpdp` holds the Canadian privacy and anti-spam content (PIPEDA, Quebec Law 25, CASL,
//   and the proposed Bill C-36) under the same key so the section component is reused.
// - `finalCta.fields.whatsapp` is reused for "phone or email", because WhatsApp is not the
//   default channel in Canada. Consider renaming the field to `contact` in the type.
// - Quebec: French is a legal requirement for commercial websites aimed at Quebec consumers.
//   Build a real French page (and add hreflang fr-CA) before promoting the page in Quebec.
// - This page deliberately has no countdowns or scarcity cues. The Competition Bureau treats
//   false urgency as a deceptive marketing risk, and it would undermine the page's trust.
// - `projects` reuses the real projects from the India page. See the flag before launch.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  cira2026: {
    label: "CIRA, 2026 Canadian Internet Trends report, published 28 July 2026",
    url: "https://www.cira.ca/en/resources/news/state-of-internet/new-cira-internet-trends-report-reveals-canadians-are-putting-trust-before-convenience/",
  },
  ciraBuyCanadian: {
    label: "CIRA, Buy Canadian movement alive and well online, 2026",
    url: "https://www.cira.ca/en/resources/news/state-of-internet/buy-canadian-movement-alive-and-well-online/",
  },
  ciraAi: {
    label: "CIRA, Canadians are using AI more, but do we trust it?, 2026",
    url: "https://www.cira.ca/en/resources/news/state-of-internet/canadians-are-using-ai-more-but-do-we-trust-it/",
  },
  paymentsCanada: {
    label: "Payments Canada, Canadian Payment Methods and Trends Report, released 6 October 2026",
    url: "https://www.payments.ca/canadian-payment-transactions-total-more-12-trillion-2025-real-time-payments-appeal-over-half",
  },
  bocMop: {
    label: "Bank of Canada, 2025 Methods-of-Payment Survey Report, published July and August 2026",
    url: "https://www.bankofcanada.ca/2026/08/staff-analytical-paper-2026-36/",
  },
  statcanBusiness: {
    label: "Statistics Canada, Canadian business counts, December 2025, The Daily, 13 February 2026",
    url: "https://www150.statcan.gc.ca/n1/daily-quotidien/260213/dq260213c-eng.htm",
  },
  ised: {
    label: "ISED, Key Small Business Statistics 2025 (data as of December 2024), updated April 2026",
    url: "https://ised-isde.canada.ca/site/sme-research-statistics/en/key-small-business-statistics/key-small-business-statistics-2025",
  },
  rcc: {
    label: "Retail Council of Canada and Leger, 2026 Holiday Shopping Survey, 19 and 20 October 2026",
    url: "https://retailcouncil.org/research/retail-council-of-canada-releases-its-9th-annual-rcc-x-leger-2026-holiday-shopping-survey",
  },
  deloitte: {
    label: "Deloitte Canada, 2026 Holiday Retail Outlook, 14 October 2026",
    url: "https://www.deloitte.com/ca/en/about/press-room/holiday-retail-outlook-reveals-spending-on-gifts-is-expected-to-drop-5-percent.html",
  },
  casl: {
    label: "ISED, Canada’s anti-spam legislation: understanding consent",
    url: "https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/node/7",
  },
  caslPenalties: {
    label: "BDC, Canada’s anti-spam legislation: your questions answered",
    url: "https://www.bdc.ca/en/articles-tools/marketing-sales-export/marketing/anti-spam-legislation-questions-answered",
  },
  law25: {
    label: "Fasken, Doing e-commerce in Canada: here’s what you need to know, May 2025",
    url: "https://www.fasken.com/en/knowledge/2025/05/doing-ecommerce-in-canada-heres-what-you-need-to-know",
  },
  billC36: {
    label: "DLA Piper, Canada tables Bill C-36, June 2026",
    url: "https://www.dlapiper.com/en/insights/publications/2026/06/canada-tables-bill-c36-the-protecting-privacy-and-consumer-data-act",
  },
  competition: {
    label: "Competition Bureau Canada, Drip pricing",
    url: "https://www.competitionbureau.gc.ca/eic/site/cb-bc.nsf/eng/04673.html",
  },
  influencer: {
    label: "Competition Bureau Canada, Influencer marketing and the Competition Act",
    url: "https://ic.gc.ca/eic/site/cb-bc.nsf/eng/04512.html",
  },
  aoda: {
    label: "Ontario.ca, How to make websites accessible",
    url: "https://ontario.ca/page/how-make-websites-accessible",
  },
  census: {
    label: "Statistics Canada, 2021 Census: language, The Daily, 17 August 2022",
    url: "https://www150.statcan.gc.ca/daily-quotidien/220817/dq220817a-eng.htm",
  },
  cfib: {
    label: "CFIB, Canada Post survey (conducted 26 June to 10 July 2025), published 21 July 2025",
    url: "https://www.cfib-fcei.ca/en/media/nearly-two-in-three-small-businesses-may-permanently-drop-canada-post-if-strike-resumes-following-vote?hs_amp=true",
  },
  ramadan: {
    label: "Khaleej Times, citing the UAE Astronomy Centre, 2026",
    url: "https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates",
  },
};

const canada: CountryPageData = {
  slug: "canada",
  country: "Canada",

  seo: {
    title: "Bixeltek Canada | Websites, Digital Marketing & Automation",
    description:
      "We build your website or store, bring in the right customers and automate follow-up. English and French, Interac and Apple Pay included. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/canada",
    locale: "en_CA",
    hreflang: "en-CA",
    keywords: [
      "digital marketing agency Canada",
      "website development Canada",
      "ecommerce website development Canada",
      "marketing automation Canada",
      "local SEO Canada",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Canada", href: "/canada" },
    ],
    schema: { name: "Bixeltek", areaServed: "Canada", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | CANADA",
    h1: "Let's give Canadian customers a reason to choose your business.",
highlight: "a reason to choose your business.",
    lead:
      "We help you build a website or online store your customers trust, in English and French where it matters, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between inboxes, text messages and spreadsheets.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you run a shop in Halifax, a clinic in Mississauga or a contracting business in Calgary, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "canada-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "CAD 149", from: "via Apple Pay on your store" },
      chat: { name: "New enquiry", greetings: ["Hello", "Bonjour", "Hi"], reply: "Hi! Do you have this in a medium?" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 5:00 PM" },
      note: "",
    },
  },

  /* 2 · CANADA RIGHT NOW */
  now: {
  eyebrow: "Canada, right now",
  h2: "Canada’s customers are online. Its businesses are competing in a digital-first market.",
  highlight: "Its businesses are competing in a digital-first market.",
  stats: [
    { value: 86, suffix: "%", caption: "of Canadian internet users made an online purchase in the past 12 months.", source: SRC.cira2026 },
    { value: 68, suffix: "%", caption: "of payment transactions in 2025 were made with credit or debit cards, up from 63% five years earlier.", source: SRC.paymentsCanada },
    { value: 65, suffix: "%", caption: "say they prefer to buy online from Canadian retailers when they have a choice.", source: SRC.cira2026 },
    { value: 1.37, suffix: "", unit: "million", caption: "employer businesses in December 2025, plus 3.67 million without employees and with revenues above $30,000, so your customer has plenty of choice.", source: SRC.statcanBusiness },
  ],
  body:
    "These numbers describe the market you already sell into. Most Canadians shop online, cards and tap payments are the norm, and many prefer to buy from a Canadian business. There is also no shortage of competitors. The useful question is how well your business is set up for that. The next sections show where gaps tend to appear.",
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
    cta: { label: "Tell us about your business", source: "canada-problems", href: "#start" },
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
          "English and French versions, designed separately",
          "Accessible design that follows WCAG",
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
          "English and French search visibility, including AI search",
          "Google, Meta, YouTube and TikTok ads",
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
          "Email and text automation, with recorded consent",
          "AI assistants with human handover, in English and French",
          "Invoicing, reminders and accounting connections",
          "Plain-language dashboards",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer you reached in Grow gets a quick reply, a booking or a payment link, a reminder, and a reason to come back. The data from each step goes back into your reports, so the next round of Build and Grow decisions rests on what actually happened.",
      },
    ],
    example: {
      label: "For example, a home renovation company",
      steps: [
        { stage: "Build", text: "creates service and area pages with a simple quote request form and photos of past work." },
        { stage: "Grow", text: "brings in homeowners searching for renovators in your city, through local search and well-aimed ads." },
        { stage: "Automate", text: "confirms each request by text, books the site visit, sends a reminder and asks for a review once the job is finished." },
      ],
    },
  },

  /* 5 · PRIVACY AND ANTI-SPAM (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "Your customers’ data and messages",
    h2: "What Canada’s privacy and anti-spam rules mean for your business.",
    body: [
      "If your business collects personal information, such as names, email addresses and phone numbers through a form, a booking tool or a mailing list, Canadian privacy law is likely to apply. For most private businesses that is the federal PIPEDA, overseen by the Office of the Privacy Commissioner, or a provincial law such as Quebec’s Law 25. Marketing by email or text is covered separately by Canada’s Anti-Spam Legislation (CASL), which the CRTC enforces. Your legal adviser can tell you exactly how these apply to you.",
      "Clear consent and tidy records are good practice, and they matter to customers. In CIRA’s 2026 survey, 74% of Canadians said they had taken action to protect their data because of privacy concerns.",
    ],
    phasesIntro: "Most of this is already law, and one change is proposed.",
    phases: [
      { date: "1 Jul 2014", iso: "2014-07-01", title: "CASL in force", text: "Commercial email and text messages need consent, clear sender identification and a working unsubscribe." },
      { date: "22 Sep 2023", iso: "2023-09-22", title: "Quebec’s Law 25 mostly in force", text: "Stricter consent, privacy impact assessments and more. The law was phased in between September 2022 and September 2024." },
      { date: "15 Jun 2026", iso: "2026-06-15", title: "Bill C-36 introduced", text: "It would replace the privacy part of PIPEDA with a new Act. At the time of writing it had not become law, and PIPEDA stays in force until it does." },
    ],
    penaltiesIntro: "On penalties, the rules allow",
    penalties: [
      { amount: "Up to C$10 million per violation", text: "for an organisation that breaks CASL, and up to C$1 million for an individual" },
      { amount: "Up to C$25 million or 4% of worldwide turnover", text: "as the upper limit of penal fines under Quebec’s Law 25, whichever is greater. Administrative penalties go up to C$10 million or 2%" },
    ],
    penaltyNote: "These are upper limits. What a regulator actually imposes depends on the facts of the case.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear privacy notices and consent on every form, booking tool and sign-up, in English and French where you serve Quebec",
      "Marketing consent kept separate from enquiry consent, recorded, with a working unsubscribe that is honoured within 10 business days",
      "Cookie and tracking banners that match Quebec’s rules where they apply",
      "Knowing where customer data is stored, including whether any of it leaves Canada",
      "A simple breach response checklist your team can follow",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "canada-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might ask an AI before they call you.",
    body: [
      "People still use Google to find businesses. But more of them are also asking ChatGPT, Gemini, Copilot and other AI tools for recommendations, comparisons and answers. CIRA’s 2026 Canadian Internet Trends report found that 46% of Canadian internet users used a generative AI tool in the past year, up from 33% in 2025 and 16% in 2024.",
      "When someone asks for the best dentist in Mississauga, a reliable roofer in Calgary or a good accountant in Halifax, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer, in English and, where you serve Quebec, in French?",
      "Canadians are cautious. 56% say they are concerned about generative AI, and only 19% always verify what it tells them. Google remains where a lot of research starts: in Deloitte’s 2026 holiday survey, 64% named it as a leading source for shopping research. Being easy to find in both places is the safest plan.",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini, Copilot or another AI assistant.",
      "Ask something your potential customers might ask, such as 'Best Google Ads and web development agency in Toronto.' If you serve Quebec, try it in French as well, because the answers can differ.",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages in English and French where you need them, organise content around customer questions, keep your business name and details consistent everywhere you are listed, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best Google Ads and web development agency in Toronto",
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
      source: "canada-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Be ready before the season starts.",
    intro:
      "Black Friday, Boxing Day, Easter, Mother’s Day, Canada Day and back to school each shape what your customers look for and when they shop. So do Lunar New Year, Ramadan and the Eids, Vaisakhi and Diwali for the communities that celebrate them, and in Quebec the Fête nationale and moving day on 1 July. The businesses that prepare early are better placed when customers start asking. Many of these dates move from year to year, so the plan needs checking every year.",
    scope: {
      label: "Key dates for 2027",
      text: "Lunar New Year is 6 February. Ramadan is expected to begin around 8 February, Eid al-Fitr around 9 or 10 March and Eid al-Adha on 16 or 17 May, depending on moon sighting. Easter is 28 March, Mother’s Day 9 May, Victoria Day 24 May, Canada Day 1 July, Labour Day 6 September and Thanksgiving 11 October. Black Friday is 26 November and Boxing Day 26 December. Diwali falls in October or November.",
      source: SRC.ramadan,
    },
    insights: [
      {
        value: 42,
        suffix: "%",
        label: "of holiday shopping budgets were expected to be spent online in 2026, up from 39%, with stores still taking 58% (Retail Council of Canada and Leger, October 2026)",
        visual: "basket",
        meaningTitle: "Make your local details work online",
        meaning: "Many customers research online and then buy in a store. Keep your opening hours, stock notes and directions accurate on Google, and make sure your website says what you sell and where.",
      },
      {
        value: 29,
        suffix: "%",
        label: "of holiday budgets were expected to be spent on Black Friday, and about the same again over Cyber Monday and Cyber Week (Retail Council of Canada and Leger, 2026)",
        visual: "growth",
        meaningTitle: "Be ready before late November",
        meaning: "Check stock, delivery cut-offs and your returns steps before the peak, and make sure every advertised price is a price people can actually pay.",
      },
    ],
    caveat: "This depends on what you sell. A retailer’s peak looks different from a roofer’s or a dentist’s, and some businesses are busiest in spring and summer. Budgets are tight too: the same survey found Canadians planned to spend an average of $911 in 2026, down from $975, so clear value matters.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and enquiries and pick the two or three seasons worth planning for." },
      { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and follow-up messages are ready and tested ahead of time." },
      { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching enquiries as they arrive." },
      { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
    ],
    note: "Dates vary by year, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
    cta: { label: "Plan my next season", source: "canada-calendar", href: "#start" },
  },

  /* 8 · BEYOND THE BIG THREE PROVINCES */
  metros: {
    eyebrow: "Beyond the big cities",
    h2: "Your next customers may not be where you’re looking.",
    tiers: [
      { label: "Ontario", value: 38.0, tone: "violet" },
      { label: "Quebec", value: 21.2, tone: "blue" },
      { label: "British Columbia", value: 15.8, tone: "peach" },
    ],
    cod: {
      value: 25,
      label: "of employer businesses are outside Ontario, Quebec and British Columbia",
      body: "At the end of 2024, Ontario held 38.0% of Canada’s 1.10 million employer businesses, Quebec 21.2% and British Columbia 15.8%. Alberta held 12.7%, Manitoba and Saskatchewan about 6.2% between them, and the four Atlantic provinces about 5.8%. These are employer businesses, so they show where businesses are, not where every customer lives.",
      source: SRC.ised,
    },
    approach:
      "We don’t assume that a business in Saskatoon buys, searches or pays like one in Toronto. We look at your own orders, enquiries and Google data to see where your customers really are, then plan around what we find. Built for Canada, next, explains how payments, delivery, language and privacy rules shape that plan.",
    cta: { label: "Help me reach beyond my city", source: "canada-regions", href: "#start" },
  },

  /* 9 · BUILT FOR CANADA */
  local: {
    eyebrow: "Built for Canada",
    h2: "Built around how your customers buy in Canada.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In Canada...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Cards lead, and Interac is part of everyday payments.", soWe: "We set up the payment methods your customers use: credit and debit cards, Apple Pay and Google Pay, Interac Debit where your payment provider supports it online, and Interac e-Transfer for deposits and invoices. In the Bank of Canada’s 2025 survey, 41% of Canadians had used mobile payments and just over half had used Interac e-Transfer. We add buy now, pay later options such as Afterpay, Klarna or Affirm only where your margins and customers suit them, and we keep checkout short on a phone." },
      { icon: "truck", inCountry: "Delivery cost, delivery time and carrier disruptions affect whether people complete an order.", soWe: "We show delivery time, cost and your returns policy before checkout, set up more than one carrier where it makes sense, and add a clear notice if a carrier is disrupted. CFIB found that 73% of small businesses mostly rely on private couriers for packages, so a backup to Canada Post is common practice." },
      { icon: "message", inCountry: "Email and text marketing needs permission first.", soWe: "We collect and record consent, identify your business and add a working unsubscribe to every marketing message, as CASL requires. Unsubscribe requests must be honoured within 10 business days. We choose channels from your own enquiries: phone, text, email, Instagram, Facebook Messenger, web chat and WhatsApp can all matter, and we never assume one." },
      { icon: "languages", inCountry: "Canada is officially bilingual, Quebec has French language rules, and many communities use other languages at home.", soWe: "In Quebec, 77.5% of people spoke only French most often at home in the 2021 Census, and the Charter of the French Language requires commercial websites and promotional material aimed at Quebec to be available in French. We design English and French versions separately, with Quebec French written by native writers, and set up French forms, consent banners and invoices. Elsewhere, we choose languages from your customers. After English and French, Mandarin and Punjabi were the most widely spoken home languages in 2021, with more than half a million people each, and the leading language differs by city. Your legal adviser confirms what applies to you." },
      { icon: "shield", inCountry: "Canadians favour Canadian businesses, and they are careful about who they trust online.", soWe: "In CIRA’s 2026 survey, 73% of Canadians felt comfortable buying on Canadian retail websites, against 42% for U.S. retail sites. We make it easy to see that you are Canadian: your Canadian address and phone number, prices in Canadian dollars, Canadian delivery and, where it suits you, a .ca domain. We put proof near the top: real photos, genuine reviews and clear terms. We never write or buy reviews." },
      { icon: "receipt", inCountry: "Prices must be honest, and sales tax varies by province.", soWe: "Under the Competition Act, an advertised price must be one people can actually pay, apart from government taxes, so we show shipping, booking and service fees up front. The Competition Bureau also treats false scarcity cues as a risk, so we don’t use fake countdown timers or invented stock warnings. We set up GST, HST, PST or QST in your store by customer location and show the tax clearly at checkout. Your accountant confirms the registrations and rates that apply to you." },
      { icon: "scale", inCountry: "Accessibility is a legal duty for some organisations and good practice for everyone else.", soWe: "In Ontario, businesses and non-profits with 50 or more employees must make public websites meet WCAG 2.0 Level AA under the AODA, and other provinces and federal rules may apply too. We design for keyboard access, readable contrast, text alternatives for images and clear forms on every site, and we aim for a newer WCAG level than the legal minimum. Your legal adviser confirms what applies to you." },
      { icon: "smartphone", inCountry: "People often research online and then buy in a store, and plenty of them are watching their data costs.", soWe: "E-commerce was 6.1% of total retail sales in 2025, and 62% of holiday shoppers in 2026 said they would shop in store to see and touch products. So we keep your Google profile, hours and directions accurate, and we keep pages light and fast on a phone, because 31% of Canadians in CIRA’s survey say home internet and mobile costs are still unaffordable." },
      { icon: "megaphone", inCountry: "Paid partnerships and influencer posts must be clearly disclosed.", soWe: "If we work with influencers or creators on your campaigns, we make sure every paid or gifted post clearly discloses the relationship, as the Competition Bureau and Ad Standards expect, and we label ads clearly." },
      { icon: "calendar", inCountry: "Your selling seasons follow the Canadian calendar, your community’s calendar and the weather.", soWe: "We plan around Black Friday and Boxing Day, Easter, Mother’s Day, Canada Day and back to school, and around Lunar New Year, Ramadan and the Eids, Vaisakhi and Diwali where your customers celebrate them. In Quebec we also account for the Fête nationale and moving day. If your trade follows the seasons, such as landscaping, roofing or tourism, we plan around that, using your own sales history." },
    ],
  },

  
/* 10 · INDUSTRIES WE SERVE */
personas: {
  eyebrow: "Industries we serve",
  h2: "Digital solutions for the businesses we work with.",
  intro:
    "From local businesses and online brands to professional services and manufacturers, we help Canadian businesses attract customers, improve operations and build better digital experiences.",

  items: [
    {
      icon: "store",
      who: "Shops, showrooms and local businesses",
      start: "Improve local visibility, showcase your products and turn nearby searches into calls and visits.",
    },
    {
      icon: "shopping-bag",
      who: "Online stores and direct-to-consumer brands",
      start: "Build better online stores, simplify checkout and bring more customers back.",
    },
    {
      icon: "stethoscope",
      who: "Clinics, dental offices and wellness practices",
      start: "Attract more patients, simplify appointment bookings and manage enquiries.",
    },
    {
      icon: "graduation-cap",
      who: "Training centres, tutors and private schools",
      start: "Promote programmes, generate student enquiries and simplify registrations.",
    },
    {
      icon: "building-2",
      who: "Trades, construction and real estate",
      start: "Showcase your work, generate quote requests and organize site visits and viewings.",
    },
    {
      icon: "map-pin",
      who: "Tourism, hotels, outfitters and event businesses",
      start: "Reach more travellers, showcase experiences and simplify bookings and reservations.",
    },
    {
      icon: "utensils",
      who: "Restaurants, cafés and food producers",
      start: "Build direct ordering experiences, encourage repeat purchases and strengthen customer relationships.",
    },
    {
      icon: "factory",
      who: "Manufacturers, suppliers and exporters",
      start: "Showcase your products, reach new buyers and streamline quotation enquiries.",
    },
    {
      icon: "scale",
      who: "Accountants, lawyers and consultants",
      start: "Communicate your expertise, build professional credibility and attract relevant clients.",
    },
  ],

  footnote: {
    stat: "98.2%",
    text: "Small businesses make up 98.2% of Canada's employer businesses, and 59.1% have between one and four employees.",
    source: SRC.ised,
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
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in Canadian dollars, with GST or HST and any provincial tax shown separately." },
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
        title: "Built around Canadian customers.",
        description:
          "From cards, Apple Pay and Interac to English and French sites, accessible design and the consent rules for email and text, we account for how your customers discover, evaluate and buy, and for the rules you have to follow.",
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

  /* 13 · REAL PROJECTS (real Bixeltek work, not Canadian projects. See flags.) */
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
      { title: "Canadian dollars, clearly.", description: "Quotes in CAD, with GST or HST and any provincial tax shown separately. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 15 · PROOF (hidden until real, permissioned Canadian case studies exist) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Wherever you are in Canada",
    h2: "Your province has its own rules. We learn them.",
    intro: "Your city, your language and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "Ontario", cities: ["Toronto", "Mississauga", "Brampton", "Hamilton", "Kitchener-Waterloo"], languages: ["English", "Community languages"], text: "Ontario has the largest share of employer businesses in the country. Retail, health care, construction, professional services and technology compete for attention in a very diverse market. We focus on local search, clear service pages and, where your customers use them, community languages.", href: "/canada/toronto" },
      { region: "Capital region", cities: ["Ottawa", "Gatineau"], languages: ["English", "French"], text: "A bilingual market that spans two provinces and two sets of language rules. We focus on properly separate English and French pages, local search in both languages and consent wording that fits the province you operate in." },
      { region: "Quebec", cities: ["Montréal", "Québec City", "Laval", "Sherbrooke"], languages: ["French", "English"], text: "French comes first. We design the French experience properly, from forms and checkout to consent banners and invoices, with English as the second language where your customers need it, and we follow Quebec’s privacy and language rules." },
      { region: "British Columbia", cities: ["Vancouver", "Surrey", "Victoria", "Kelowna"], languages: ["English", "Punjabi"], text: "Tourism, trades, technology, retail and services across a wide geography. We focus on local search, seasonal planning, and the community languages your customers use. Punjabi, for instance, is the leading language after English in several BC cities.", href: "/canada/vancouver" },
      { region: "Alberta", cities: ["Calgary", "Edmonton"], languages: ["English", "Punjabi"], text: "Energy, construction, trades, retail and professional services. We focus on lead capture and quotes for service businesses and fast local search for consumer businesses." },
      { region: "Prairies", cities: ["Winnipeg", "Saskatoon", "Regina"], languages: ["English", "Tagalog"], text: "Agriculture, trade, retail and local services. We focus on Google visibility, clear delivery information and, where it helps, community languages: Tagalog is the leading home language after English in Winnipeg, Saskatoon and Regina." },
      { region: "Atlantic Canada", cities: ["Halifax", "Moncton", "St. John’s", "Charlottetown"], languages: ["English", "French"], text: "Tourism, hospitality, fisheries, retail and local services, with French an important language in New Brunswick. We focus on search visibility for visitors and residents, accurate listings and simple online booking." },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. Many projects start with one clear problem and a modest budget, such as an inbox nobody owns or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Will you build in English and French?", a: "Yes. We design the French and English versions separately, with French written by native writers rather than translated from English, and we carry French through forms, checkout and consent banners. Quebec law requires French for commercial websites aimed at Quebec, and your legal adviser confirms how it applies to you. Built for Canada, above, explains how." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you set up Interac, Apple Pay and buy now, pay later?", a: "Yes. We set up the payment methods your customers use, such as cards, Apple Pay, Google Pay, Interac where your provider supports it online and Interac e-Transfer for deposits, plus instalment options where they suit your margins. Which provider suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with CASL, PIPEDA and Quebec’s Law 25?", a: "We build consent, notices and secure data handling into your website, forms, email and text flows and systems. We’re not a law firm, so we work alongside your legal adviser on how the rules apply to you. The privacy section above explains the timeline, including the proposed Bill C-36." },
      { q: "Will my website be accessible?", a: "We design for keyboard access, readable contrast, image text alternatives and clear forms on every site, and we aim for a newer WCAG level than the legal minimum. If you’re in Ontario with 50 or more employees, the AODA requires WCAG 2.0 Level AA. Your legal adviser confirms what applies to you." },
      { q: "Can you set up GST, HST, PST and QST on my store?", a: "We configure your store to calculate the tax for each customer’s location and show it clearly at checkout. Your accountant confirms the registrations, rates and invoice details that apply to you." },
      { q: "Do you only work with businesses in Toronto and Vancouver?", a: "No. We work with businesses across the country, including Quebec, Alberta, the Prairies and Atlantic Canada. Beyond the big cities, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, an automatic reply to new enquiries. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in Canadian dollars, with GST or HST and any provincial tax shown separately and third party costs listed on their own." },
      { q: "Do I own my website, ad accounts and data?", a: "Yes. They’re your business assets, set up in your name." },
      { q: "Should I use a .ca domain?", a: "If you sell to Canadians, a .ca can help show you’re a Canadian business. CIRA, which runs .ca, found in earlier research that 86% of Canadians prefer .ca sites when supporting Canadian business. CIRA has an interest in .ca, so treat that as one input. You can also have both, and we’ll decide with you." },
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
      whatsapp: "Best way to reach you",
      whatsappHint: "Phone number or email address",
      business: "Business name",
      city: "City and province",
      helpLabel: "What would you like help with?",
      helpOptions: [
        "A new website or store",
        "More customers and enquiries",
        "Better Google and AI visibility",
        "Email, text and automation",
        "Not sure yet",
      ],
    },
    consent:
      "I agree that Bixeltek may contact me by phone, text message or email about this enquiry. Bixeltek will use my details only to respond to it, and I can withdraw my consent at any time by writing to hello@bixeltek.com.",
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // include only if Bixeltek sends marketing messages. Keep it separate, optional and unticked, and record it, because CASL requires express consent for marketing messages.
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll be in touch soon.",
    privacyLine: "We use your details only to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Add hreflang fr-CA only when a real French page exists. A French version is needed before promoting this page in Quebec. Confirm French content capability and who writes it." },
    { where: "now", note: "Refresh in launch week. 86% online purchase and 65% prefer Canadian retailers: CIRA 2026 Canadian Internet Trends (28 Jul 2026), read via CIRA's release and blog posts. The full survey PDF could only be partly read, so check the exact wording. 68% cards (up from 63%): Payments Canada release of 6 Oct 2026. 1.37 million employer businesses and 3.67 million non-employer businesses with revenue above $30,000: Statistics Canada, The Daily, 13 Feb 2026 (December 2025 data)." },
    { where: "problems / pillars", note: "Confirm every Build / Grow / Automate line: French as a separately designed version with native Quebec writers, GBP management, Google, Meta, YouTube and TikTok ads, unified inbox tooling, email and text automation with recorded consent, e-commerce and accounting connections, CRM tools, AI assistants in French and English, WCAG work, the home renovation example." },
    { where: "problems (Quebec)", note: "Fasken (May 2025) says Quebec language rules require promotional material, including websites and social media, to be in French. Have a Quebec lawyer confirm exactly what is required for each client type before the Quebec problem card and French promise go live." },
    { where: "dpdp", note: "Legal review for the whole section. CASL: consent, identification, unsubscribe within 10 business days (ISED and CRTC guidance); penalties up to $10 million for organisations and $1 million for individuals (BDC). Law 25: AMPs up to $10 million or 2% and penal fines up to $25 million or 4% (Fasken, others). The 22 Sep 2023 date is the main phase per secondary sources, and full phase-in ended in September 2024: confirm the exact dates. Bill C-36 was introduced 15 Jun 2026 (DLA Piper); reports in Oct 2026 put it at second reading. Check LegisInfo for the current status in launch week and change the phase text if it has passed. Confirm that BC and Alberta provincial laws are described accurately if you add them." },
    { where: "dpdp / local", note: "CASL consent for replying to an enquiry versus marketing messages, and the form consent line, need counsel's confirmation. The marketing consent line is left commented out on purpose." },
    { where: "aiSearch", note: "46%, 33% and 16% AI use, 56% concerned and 19% always verify: CIRA 2026 (Canadians are using AI more, but do we trust it?). 64% Google as a leading source for holiday research: Deloitte Canada, 14 Oct 2026. Confirm the AI visibility check is offered. Re-check that the named tools (ChatGPT, Gemini, Copilot) are still current." },
    { where: "calendar", note: "Ramadan 8 Feb, Eid al-Fitr 9 or 10 Mar and Eid al-Adha 16 or 17 May 2027 are UAE astronomy projections (Khaleej Times). Canadian communities follow local sighting or calculation and dates can differ by a day. Lunar New Year (6 Feb), Easter (28 Mar), Mother's Day (9 May), Victoria Day (24 May), Canada Day, Labour Day (6 Sep), Thanksgiving (11 Oct), Black Friday (26 Nov) and Boxing Day were worked out from the calendar, not read from a source: verify against an official 2027 calendar. Diwali and Vaisakhi dates are left general. Fête nationale (24 Jun) and Quebec moving day (1 Jul) are general knowledge." },
    { where: "calendar", note: "42% online, 58% stores, 29% Black Friday and 29% Cyber Monday and Week, $911 versus $975 average budget: RCC and Leger 2026 Holiday Shopping Survey (19 and 20 Oct 2026), also reported by Retail Insider and CTV. Check the RCC release wording. No lead time promises are made." },
    { where: "metros", note: "Regional shares come from ISED Key Small Business Statistics 2025, Table 1 (employer businesses, December 2024; total 1,099,521). Ontario 418,322, Quebec 233,235, BC 173,246, Alberta 139,514. The 25% is derived (100 minus 75.0) and counts businesses, not customers. These are 2024 counts, whereas Section 2 uses a 2025 figure from Statistics Canada: both are labelled by date." },
    { where: "local", note: "Confirm payment providers (cards, Apple Pay, Google Pay, Interac online, Interac e-Transfer, Afterpay, Klarna, Affirm), carrier setup, WhatsApp and Messenger scope, review policy and native writers. 41% mobile payments and just over half Interac e-Transfer: Bank of Canada 2025 Methods-of-Payment Survey, read through NCFA's summary (20 Aug 2026). Read the paper to confirm. The paper itself warns that some earlier mobile figures were measured differently." },
    { where: "local", note: "73% comfortable on Canadian retail sites versus 42% on U.S. sites: CIRA, Buy Canadian movement alive and well online (2026). 86% prefer .ca sites comes from earlier CIRA research cited in the same post, and CIRA runs .ca, so it has a commercial interest: used only in the FAQ with that caveat. Check .ca presence requirements before recommending a .ca domain." },
    { where: "local", note: "73% of small businesses mostly rely on private couriers: CFIB survey, 26 Jun to 10 Jul 2025 (2,317 respondents), published 21 Jul 2025. Check whether Canada Post disruptions changed this and confirm the current situation in launch week." },
    { where: "local", note: "Competition Act: drip pricing was codified in June 2022 (Competition Bureau); the Federal Court of Appeal dismissed Cineplex's appeal on 21 Jan 2026. Government taxes are excluded from the price rule. The Bureau's scarcity cues guidance is in its Deceptive Marketing Practices Digest, as reported by Stikeman Elliott. Have a lawyer confirm the wording, and confirm how you describe reviews and fake scarcity." },
    { where: "local", note: "AODA: public websites for organisations with 50 or more employees must meet WCAG 2.0 Level AA (Ontario.ca). The page says other provinces and federal rules may apply and does not name them. Confirm before naming the Accessible Canada Act or other provincial acts. Confirm that we can build to a newer WCAG level." },
    { where: "local", note: "77.5% French only at home in Quebec, and Mandarin and Punjabi as the most widely spoken home languages after English and French (more than half a million each): Statistics Canada, 2021 Census (The Daily, 17 Aug 2022). Tagalog leads in Winnipeg, Saskatoon and Regina, and Punjabi in several BC and Alberta cities: StatCan language infographic. 2021 data: check for newer figures." },
    { where: "local", note: "6.1% e-commerce share of total retail sales (2025): Payments Canada release of 6 Oct 2026. 62% would shop in store to see and touch: RCC and Leger 2026. 31% say internet and mobile costs are still unaffordable: CIRA 2026." },
    { where: "local", note: "Influencer disclosure: Competition Bureau guidance and Ad Standards' Influencer Marketing Disclosure Guidelines (updated October 2025). Confirm current wording." },
    { where: "personas", note: "Confirm each starting point. Legal review for health (provincial health privacy laws such as Ontario's PHIPA may apply), real estate and trades licensing, and professional services advertising rules. 98.2% small and 59.1% with 1 to 4 employees: ISED KSBS 2025 (December 2024)." },
    { where: "process / standard", note: "Confirm progress updates, monthly report and call, ownership terms, billing in CAD with GST or HST and provincial tax shown separately, response time, and which languages the account team can work in." },
    { where: "cities", note: "Confirm each cluster is served and which languages we can actually write in. Sector descriptions are general knowledge and not from a source. The page must not imply offices. Language leaders by city come from StatCan's 2021 Census infographic." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "projects", note: "These are real Bixeltek projects for Indian clients (one mentions Razorpay). Decide whether to show them on the Canadian page, and replace them with Canadian projects when permissioned ones exist." },
    { where: "finalCta", note: "Fill the privacy contact and response time. Legal review of consent wording against PIPEDA, Law 25 and CASL. Publish the privacy notice first. Confirm hello@bixeltek.com is the right address for this market. Provide a French version of the form for Quebec." },
    { where: "proof", note: "Hidden until real, permissioned Canadian case studies exist." },
  ],
};

export default canada;