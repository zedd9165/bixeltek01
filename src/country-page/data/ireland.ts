// data/ireland.ts
// Same shape as the updated data/uk.ts and data/usa.ts. Researched 10 and 11 December 2026.
// Every figure carries a source and date in SRC below. Items that could not be traced
// to a source were left out or written without a number, and are listed in `flags`.
// Section pointers use names ("Built for Ireland, below"), not numbers.
// Bracketed placeholders such as [confirm ...] are intentionally left visible.
// Spelling is British and Irish English (enquiry, organisation, optimise, centre).
//
// What follows the updated UK format:
// - Country-specific H1 and the "Talk to an expert" hero CTA.
// - `problems.items` are short statements with a single `solution` line (12 cards).
// - `personas` is the "Industries we serve" section: icon, who, start (no `thinking`).
// - `process` uses Discuss, Plan, Build, Grow and automate, Optimise.
//
// Notes for the developer:
// - This page is for the Republic of Ireland (euro, EU law). Northern Ireland is part of the
//   UK and is covered on the UK page. Cross-border selling is mentioned only where it affects
//   delivery, currency and tax.
// - `metros.cod` is reused as the regional callout (the slot holds one sourced stat).
//   Cash on delivery is not a payment method in Ireland, so none is shown.
// - No sourced regional business counts were found for Ireland, so `metros.tiers` uses the
//   split between cities and suburbs and the rest of the State (Census 2022). See the flag.
// - `dpdp` holds the Irish data, marketing and consumer-law content (GDPR, the ePrivacy
//   Regulations 2011, consumer law and the European Accessibility Act) under the same key so
//   the section component is reused.
// - `finalCta.fields.whatsapp` is reused for "phone or email". Consider renaming it `contact`.
// - This page deliberately has no countdowns or scarcity cues.
// - `projects` reuses the real projects from the India page. See the flag before launch.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  csoDigital: {
    label: "Central Statistics Office, Household Digital Consumer Behaviour 2025 (ICT Household Survey, Q2 2025), released 5 December 2025",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-isshdcb/householddigitalconsumerbehaviour2025/keyfindings",
  },
  csoAi: {
    label: "Central Statistics Office, Household Digital Consumer Behaviour 2025: generative AI, released 5 December 2025",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-isshdcb/householddigitalconsumerbehaviour2025/generativeai",
  },
  csoInternet: {
    label: "Central Statistics Office, Internet Coverage and Usage in Ireland 2025 (ICT Household Survey, first half of 2025), released 7 November 2025",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-isshict/internetcoverageandusageinireland2025/keyfindings",
  },
  bpfi: {
    label: "Banking and Payments Federation Ireland, Payments Monitor, published 19 February 2026 (covering 2025)",
    url: "https://bpfi.ie/publications/bpfi-payments-monitor-february-2026/",
  },
  csoBusiness: {
    label: "Central Statistics Office, Business in Ireland 2023: Insights on the Lifecycle of Businesses, released 15 December 2025",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-biiilb/businessinireland2023-insightsonthelifecycleofbusinesses/keyfindings",
  },
  pwcBlackFriday: {
    label: "PwC Ireland, Black Friday survey 2026 (2,000 Irish consumers, September to October 2026), 16 November 2026",
    url: "https://www.pwc.ie/media-centre/press-releases/2026/black-friday-2026.html",
  },
  csoIrish: {
    label: "Central Statistics Office, Census 2022 Profile 8: The Irish Language and Education",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-cpp8/censusofpopulation2022profile8-theirishlanguageandeducation/keyfindings/",
  },
  csoPopulation: {
    label: "Central Statistics Office, Census of Population 2022: summary results and population distribution",
    url: "https://www.cso.ie/en/releasesandpublications/ep/p-cpp1/censusofpopulation2022profile1-populationdistributionandmovements/populationdistribution/",
  },
  ccpcEaa: {
    label: "Competition and Consumer Protection Commission, European Accessibility Act becomes law in Ireland on 28 June 2025",
    url: "https://www.ccpc.ie/business/european-accessibility-act-becomes-law-in-ireland-on-28-june-2025/",
  },
  vat: {
    label: "European Commission, SME VAT rules: Ireland (thresholds effective 1 January 2025)",
    url: "https://sme-vat-rules.ec.europa.eu/national-vat-rules/ireland-sme-rules_en",
  },
  gdprFines: {
    label: "Baker McKenzie, Global Data and Cyber Handbook: Ireland, regulators, enforcement priorities and penalties",
    url: "https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/ireland/topics/regulators-enforcement-priorities-and-penalties",
  },
  dpcMarketing: {
    label: "Data Protection Commission, What rules apply to electronic direct marketing? (ePrivacy Regulations, S.I. 336 of 2011)",
    url: "https://dataprotection.ie/en/faqs/direct-marketing/what-rules-apply-electronic-direct-marketing",
  },
  consumerEnforcement: {
    label: "McCann FitzGerald, Increasing enforcement in the consumer protection sphere",
    url: "https://www.mccannfitzgerald.com/knowledge/consumer-law/increasing-enforcement-in-the-consumer-protection-sphere-what-consumer-facing-businesses-should-know",
  },
  consumerBill: {
    label: "A&L Goodbody, Consumer law consultation: could new direct fining powers for the CCPC be imminent (consultation opened 23 December 2025)",
    url: "https://www.algoodbody.com/insights-publications/consumer-law-consultation-process-could-new-direct-fining-powers-for-the-ccpc-be-imminent",
  },
  holidays: {
    label: "OfficeHolidays, Public holidays in Ireland in 2027 (checked against the calendar)",
    url: "https://www.officeholidays.com/countries/ireland/2027",
  },
  ramadan: {
    label: "Khaleej Times, citing the UAE Astronomy Centre, 2026",
    url: "https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates",
  },
};

const ireland: CountryPageData = {
  slug: "ireland",
  country: "Ireland",

  seo: {
    title: "Bixeltek Ireland | Websites, Digital Marketing & Automation",
    description:
      "We build your website or online store, bring in the right customers and automate follow-up. Apple Pay, GDPR and ePrivacy covered. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/ireland",
    locale: "en_IE",
    hreflang: "en-IE",
    keywords: [
      "digital marketing agency Ireland",
      "website development Ireland",
      "ecommerce website development Ireland",
      "marketing automation Ireland",
      "local SEO Ireland",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Ireland", href: "/ireland" },
    ],
    schema: { name: "Bixeltek", areaServed: "Ireland", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | IRELAND",
    h1: "Website visitors, but no customers? Let's fix that.",
    highlight: "Let's fix that.",
    lead:
      "We help you build a website or online store your customers trust, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between inboxes, texts and spreadsheets.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you run a shop in Galway, a clinic in Cork or a building firm in Limerick, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "ireland-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "EUR 149", from: "via Apple Pay on your store" },
      chat: { name: "New enquiry", greetings: ["Hello", "Dia duit", "Hi"], reply: "Hi! Do you have this in a medium?" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 5pm" },
      note: "",
    },
  },

  /* 2 · IRELAND RIGHT NOW */
  now: {
    eyebrow: "Ireland, right now",
    h2: "The numbers behind Ireland's digital-first economy.",
    highlight: "Ireland's digital-first economy.",
    stats: [
      { value: 85, suffix: "%", caption: "of internet users aged 16 and over in Ireland shopped online in 2025, the same share as the year before.", source: SRC.csoDigital },
      { value: 95, suffix: "%", caption: "of households had internet access in the first half of 2025, and 95% of people online used it daily.", source: SRC.csoInternet },
      { value: 88.7, suffix: "%", caption: "of card payments at the till in 2025 were contactless, and 62.4% of those were made with a phone or watch.", source: SRC.bpfi },
      { value: 401, suffix: "", unit: "thousand", caption: "active businesses in Ireland in 2023 (401,359), 99.8% of them SMEs, so your customer has plenty of choice.", source: SRC.csoBusiness },
    ],
    body:
      "These numbers describe the market you already sell into. Most people are online every day, most online adults shop online, and tapping a phone at the till is the normal way to pay. There is also no shortage of competitors. The useful question is how well your business is set up for that. The next sections show where gaps tend to appear.",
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
          "We bring calls, texts, emails and form submissions into one view, set up automated replies and reminders, and help your team turn more conversations into customers.",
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
        quote: "Customers across the border or in the UK can't tell if you deliver to them?",
        icon: "languages",
        tone: "rose",
        solution:
          "We make delivery areas, currency, VAT and returns clear for customers in Ireland, Northern Ireland and Britain, so nobody leaves checkout wondering what they will pay.",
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
        quote: "Bookings scattered across calls, texts and spreadsheets?",
        icon: "calendar",
        tone: "violet",
        solution:
          "We set up an organised booking system with availability, confirmations, reminders and appointment management.",
      },
      {
        quote: "Texts, DMs and reviews arriving everywhere, and no way to keep track?",
        icon: "message",
        tone: "mint",
        solution:
          "We organise your text messages, Instagram and Facebook messages and Google Business messages, with quick replies, labels and follow-ups in one place.",
      },
      {
        quote: "Customers want to buy, but there's no easy way to pay?",
        icon: "credit-card",
        tone: "rose",
        solution:
          "We integrate secure checkout with cards, Apple Pay, Google Pay and payment confirmations into your website or store.",
      },
      {
        quote: "Leads get stuck between whoever answers and whoever follows up?",
        icon: "workflow",
        tone: "violet",
        solution:
          "We set up lead assignment, reminders and handovers so every enquiry has an owner, a next step and a record of what happened.",
      },
    ],
    outro: "If you nodded at even one of these, tell us which one. It’s a good place to start.",
    cta: { label: "Tell us about your business", source: "ireland-problems", href: "#start" },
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
          "Checkout and payments, in euro and where needed sterling",
          "Landing pages",
          "Irish language versions, designed separately where your customers use them",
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
          "Search visibility, including AI search",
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
          "AI assistants with human handover",
          "Invoicing, reminders and accounting connections",
          "Plain-language dashboards",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer you reached in Grow gets a quick reply, a booking or a payment link, a reminder, and a reason to come back. The data from each step goes back into your reports, so the next round of Build and Grow decisions rests on what actually happened.",
      },
    ],
    example: {
      label: "For example, a guesthouse or holiday rental",
      steps: [
        { stage: "Build", text: "creates room and area pages, clear prices in euro and a simple booking form with photos of the place." },
        { stage: "Grow", text: "brings in visitors searching for somewhere to stay near the places they want to see, through local search and well-aimed ads." },
        { stage: "Automate", text: "confirms each booking by email or text, sends directions and check-in details before arrival, and asks for a review after the stay." },
      ],
    },
  },

  /* 5 · DATA, MARKETING AND CONSUMER RULES (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "Your customers’ data and messages",
    h2: "What Irish and EU data, marketing and consumer rules mean for your business.",
    body: [
      "In Ireland, several sets of rules shape how you collect data, contact customers and sell online. The EU’s GDPR and the Data Protection Act 2018 cover how you handle personal data, and the Data Protection Commission (DPC) enforces them. The ePrivacy Regulations 2011 (S.I. 336 of 2011) cover marketing by email, text and phone, and cookies, and sit alongside GDPR. Consumer law, enforced by the Competition and Consumer Protection Commission (CCPC), covers pricing, reviews and online selling. And since 28 June 2025 the European Accessibility Act applies to online shops. Your legal adviser can tell you exactly how these apply to you.",
      "Clear consent and tidy records are good practice, and they save you trouble when rules change, which they keep doing.",
    ],
    phasesIntro: "The rules have moved recently, and more change is planned.",
    phases: [
      { date: "28 Jun 2025", iso: "2025-06-28", title: "Accessibility law applies to online shops", text: "The European Accessibility Act became law in Ireland. The CCPC is the compliance authority for e-commerce, so online shops and other covered services need to be accessible." },
      { date: "27 Sep 2026", iso: "2026-09-27", title: "New rules on environmental claims apply", text: "EU measures to empower consumers for the green transition began to apply, so green and sustainability claims in your marketing need to be backed up." },
      { date: "Planned, Q4 2026", iso: "2026-10-01", title: "Direct fines for consumer law are planned", text: "The Government has set a Q4 2026 target for giving the CCPC power to impose financial sanctions itself instead of going to court. The Bill was still in consultation at the last check." },
    ],
    penaltiesIntro: "On penalties, the rules allow",
    penalties: [
      { amount: "Up to €20 million or 4% of worldwide turnover", text: "in administrative fines for serious breaches of GDPR, whichever is higher" },
      { amount: "Up to 4% of annual Irish turnover", text: "in court-imposed fines for widespread or cross-border breaches of consumer law under the Consumer Rights Act 2022" },
      { amount: "Up to €60,000 and 18 months in prison", text: "on conviction on indictment for offences under the Consumer Protection Act 2007, with lower limits on summary conviction" },
      { amount: "Typically under €10,000", text: "in fines after DPC prosecutions for unwanted marketing messages under the ePrivacy Regulations, with the possibility of a conviction on the record" },
    ],
    penaltyNote: "These are upper limits or typical amounts, and what actually applies depends on the facts and the size of the business. Rules and enforcement powers continue to change, so check the current position with your legal adviser.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear privacy notices and consent on every form, booking tool and sign-up",
      "Marketing consent for email and text kept separate, recorded against each person, with a working unsubscribe or STOP option",
      "Cookie and tracking choices that are genuine, with non-essential cookies set only after consent",
      "Knowing where customer data is stored, who can see it and whether it leaves the EU",
      "A simple breach response checklist your team can follow",
      "Accessible forms, checkout and pages that follow WCAG",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "ireland-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might ask an AI before they call you.",
    body: [
      "People still use Google to find businesses. But more of them are also asking ChatGPT, Gemini, Copilot and other AI tools for recommendations, comparisons and answers. The Central Statistics Office found that 42% of internet users aged 16 and over in Ireland had used a generative AI tool in the three months before its 2025 survey. And in PwC Ireland’s 2026 Black Friday survey, 25% of shoppers said they use AI to compare prices, and 23% would let an AI shopping assistant complete a purchase for them.",
      "When someone asks for the best dentist in Cork, a reliable electrician in Galway or a good accountant in Limerick, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer?",
      "Don’t overcorrect. More than half of internet users had not used these tools when the CSO asked in 2025, so Google, reviews and word of mouth still matter. Being easy to find in both places is the safest plan.",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini, Copilot or another AI assistant.",
      "Ask something your potential customers might ask, such as 'Best web design and Google Ads agency in Dublin.' Try a few versions, because the answers can differ.",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages, organise content around customer questions, keep your business name and details consistent everywhere you are listed, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best web design and Google Ads agency in Dublin",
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
      source: "ireland-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Be ready before the season starts.",
    intro:
      "St Brigid’s Day, Valentine’s Day, Mother’s Day, St Patrick’s Day, Easter, the May, June, August and October bank holidays, Father’s Day, the summer holidays, back to school, Halloween, Black Friday, Cyber Monday and Christmas each shape what your customers look for and when they shop. So do Lunar New Year, Ramadan and Eid, and Diwali for the communities that celebrate them, and local rhythms such as the tourist season, the school year and wedding season. The businesses that prepare early are better placed when customers start asking. Many of these dates move from year to year, so the plan needs checking every year.",
    scope: {
      label: "Key dates for 2027",
      text: "St Brigid’s Day is Monday 1 February, Lunar New Year 6 February and Valentine’s Day 14 February. Ramadan is expected to begin around 8 February, Eid al-Fitr around 9 or 10 March and Eid al-Adha on 16 or 17 May, depending on moon sighting. Mother’s Day is Sunday 7 March and St Patrick’s Day is Wednesday 17 March. Easter Sunday is 28 March, with Good Friday on 26 March (not a public holiday, though banks close) and Easter Monday on 29 March. The May bank holiday is 3 May, the June bank holiday 7 June and the August bank holiday 2 August. Father’s Day is 20 June. The October bank holiday is 25 October and Halloween is 31 October. Black Friday is 26 November and Cyber Monday 29 November. Christmas Day and St Stephen’s Day fall on a Saturday and a Sunday in 2027, so check which days off apply. Diwali falls in October or November.",
      source: SRC.holidays,
    },
    insights: [
      {
        value: 65,
        suffix: "%",
        label: "of Irish shoppers expect to make their Black Friday purchases online, including click-and-collect and home delivery, and 35% plan to buy in store (PwC Ireland, November 2026)",
        visual: "basket",
        meaningTitle: "Make delivery and collection easy to see",
        meaning: "Most seasonal shoppers will decide on a screen. Show delivery dates, click-and-collect options and your returns policy before checkout, and make sure your checkout works in one hand, with Apple Pay or Google Pay ready.",
      },
      {
        value: 94,
        suffix: "%",
        label: "of Irish shoppers check whether Black Friday discounts are genuine, and average planned spend of at least €325 is up 15% on last year (PwC Ireland, November 2026)",
        visual: "growth",
        meaningTitle: "Show honest before and after prices",
        meaning: "Shoppers are spending more and checking more. Keep your offers clear, your previous prices real and every advertised price one customers can actually pay.",
      },
    ],
    caveat: "This depends on what you sell. A retailer’s peak looks different from a guesthouse’s or an accountant’s, and some businesses are busiest in spring and summer. The PwC figures are survey answers about intentions, not recorded sales.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and enquiries and pick the two or three seasons worth planning for." },
      { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and follow-up messages are ready and tested ahead of time." },
      { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching enquiries as they arrive." },
      { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
    ],
    note: "Dates vary by year, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
    cta: { label: "Plan my next season", source: "ireland-calendar", href: "#start" },
  },

  /* 8 · BEYOND THE CITIES */
  metros: {
    eyebrow: "Beyond Dublin",
    h2: "Your next customers may not be where you’re looking.",
    tiers: [
      { label: "Cities and suburbs", value: 33, tone: "violet" },
      { label: "Towns, villages and countryside", value: 67, tone: "blue" },
    ],
    cod: {
      value: 67,
      label: "of people in Ireland live outside its cities and suburbs",
      body: "In Census 2022 the State’s population was 5,149,139 and, according to the CSO, about one third of people, 1.7 million, lived in cities and suburbs. That leaves roughly two thirds living in towns, villages and the countryside. These figures show where people live, not where every customer lives, and the split is our own arithmetic from the CSO’s wording.",
      source: SRC.csoPopulation,
    },
    approach:
      "We don’t assume that a business in Ennis buys, searches or pays like one in Dublin. A guesthouse in Kerry, a builder in Mayo and a café in Kilkenny all depend on people finding them when they search for what is close by. We look at your own orders, enquiries and Google data to see where your customers really are, then plan around what we find. Built for Ireland, next, explains how payments, language, data rules and pricing rules shape that plan.",
    cta: { label: "Help me reach beyond my town", source: "ireland-regions", href: "#start" },
  },

  /* 9 · BUILT FOR IRELAND */
  local: {
    eyebrow: "Built for Ireland",
    h2: "Built around how your customers buy in Ireland.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In Ireland...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Tapping a phone or watch is the everyday way to pay.", soWe: "In 2025, 88.7% of card payments at the till were contactless and 62.4% of those used a mobile wallet such as Apple Pay or Google Pay. People spent €2.46 contactless for every €1 withdrawn in cash. We set up cards, Apple Pay and Google Pay at checkout, add other payment options only where they suit your margins and customers, and keep checkout short on a phone. In-person and invoice options stay in view for local businesses." },
      { icon: "truck", inCountry: "Delivery cost, delivery speed and easy returns decide whether people finish an order, and some customers are across the border.", soWe: "We show delivery cost, delivery estimates and your returns policy before checkout, set up tracked delivery with order updates by email or text, and make returns easy to find. We use Eircodes for address lookups. If you sell to Northern Ireland or Britain, we show currency, any extra charges and delivery times clearly for those customers, and your accountant and courier confirm the rules." },
      { icon: "message", inCountry: "Marketing by email, text and phone has its own rules.", soWe: "The ePrivacy Regulations 2011, alongside GDPR, govern electronic direct marketing. In practice, marketing emails and texts to individuals generally need clear consent, or must fit a narrow exception for existing customers, and every message needs a simple way to opt out. We keep consent recorded against each person and separate for each channel. We choose channels from your own enquiries: phone, text, email, Instagram, Facebook Messenger, Google Business messages, web chat and, where your customers use it, WhatsApp." },
      { icon: "languages", inCountry: "English is the default, and the Irish language matters to many customers and some entire areas.", soWe: "In Census 2022, 1,873,997 people aged three and over, 40%, said they could speak Irish, and the Gaeltacht has a population of more than 106,000. That is a large audience but not a daily-use one for most people, so we don’t translate by default. We add Irish where it genuinely helps, such as in Gaeltacht areas, for schools and courses, tourism and local-pride brands, and community languages where your area calls for them. Each version is designed separately and reviewed by a fluent writer." },
      { icon: "shield", inCountry: "Reviews drive trust, and consumer law covers how you present them.", soWe: "We put proof near the top: real photos, genuine reviews, clear terms and honest pricing. The CCPC enforces consumer law, and misleading practices such as fake or incentivised reviews that hide the incentive can be unlawful. So we never write or buy reviews, and we ask every customer for a review in the same way, whatever they think." },
      { icon: "receipt", inCountry: "Prices must be clear, and VAT works in a particular way.", soWe: "For every client, we show the full price customers will pay up front, and we don’t use fake countdown timers or invented stock warnings. Prices shown to consumers normally include VAT. Registration is required once turnover passes €42,500 for services or €85,000 for goods (thresholds from 1 January 2025), and we set up your store to show and charge VAT correctly once you are registered. Your accountant confirms registration, rates and rules for selling to other EU countries." },
      { icon: "scale", inCountry: "Online shops have to be accessible, and the law now says so.", soWe: "Since 28 June 2025, the European Accessibility Act has applied to e-commerce in Ireland, and the CCPC is the compliance authority. Smaller businesses can have lighter obligations, and the CCPC has published guidelines for microenterprises, so what applies depends on your size. We design for keyboard access, readable contrast, text alternatives for images and clear forms on every site, and we aim for WCAG 2.2 AA. We can’t promise a site meets every legal requirement, and your legal adviser confirms what applies to you." },
      { icon: "smartphone", inCountry: "Almost every home is online, and phones are how many people pay and browse.", soWe: "95% of households had internet access in 2025, 87% of them with fixed broadband. Irish cardholders made an average of 298 contactless payments in 2025, and 159 of those were with a mobile wallet. So we design phones first: fast, light pages, one tap calling and directions, and wallets at checkout. We test on a range of phones and connections, not only the newest ones." },
      { icon: "megaphone", inCountry: "Environmental claims and paid partnerships need to be honest and clearly labelled.", soWe: "New EU rules on environmental claims began to apply on 27 September 2026, so we only use green or sustainability claims you can support. If we work with influencers or creators on your campaigns, we make sure every paid or gifted post is clearly labelled, and we label our own ads clearly." },
      { icon: "calendar", inCountry: "Your selling seasons follow the national calendar, the bank holidays and the tourist season.", soWe: "We plan around St Brigid’s Day, Valentine’s Day, Mother’s Day, St Patrick’s Day, Easter, the May, June, August and October bank holidays, Father’s Day, back to school, Halloween, Black Friday, Cyber Monday and Christmas, and around Lunar New Year, Ramadan and Eid and Diwali where your customers celebrate them. If your trade follows the tourist season, the school year or the weather, we plan around that, using your own sales history." },
    ],
  },

  /* 10 · INDUSTRIES WE SERVE */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Digital solutions for the businesses we work with.",
    intro:
      "From local businesses and online brands to professional services and food producers, we help Irish businesses attract customers, improve operations and build better digital experiences.",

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
        who: "Clinics, dental practices and wellness practices",
        start: "Attract more patients, simplify appointment bookings and manage enquiries with patient privacy in mind.",
      },
      {
        icon: "graduation-cap",
        who: "Training centres, tutors and language schools",
        start: "Promote programmes, generate student enquiries and simplify registrations.",
      },
      {
        icon: "building-2",
        who: "Trades, construction and property",
        start: "Showcase your work, generate quote requests and organise site visits and viewings.",
      },
      {
        icon: "map-pin",
        who: "Tourism, guesthouses, attractions and event businesses",
        start: "Reach more visitors, showcase experiences and simplify bookings and reservations.",
      },
      {
        icon: "utensils",
        who: "Restaurants, cafés, pubs and food producers",
        start: "Build direct ordering experiences, encourage repeat purchases and strengthen customer relationships.",
      },
      {
        icon: "factory",
        who: "Manufacturers, suppliers and exporters",
        start: "Showcase your products, reach new buyers and streamline quotation enquiries.",
      },
      {
        icon: "scale",
        who: "Accountants, solicitors and consultants",
        start: "Communicate your expertise, build professional credibility and attract relevant clients.",
      },
    ],

    footnote: {
      stat: "99.8%",
      text: "SMEs make up 99.8% of active businesses in Ireland, and micro businesses with fewer than 10 employees make up 92.6%.",
      source: SRC.csoBusiness,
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
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in euro, with VAT shown separately where it applies." },
      { title: "Build", text: "We build the foundation: your site, your tracking, your channels, your systems.", get: "Regular progress updates, and a chance to review work before it goes live." },
      { title: "Grow and automate", text: "We bring the right people in, then set up the systems that handle the repetitive work, so growth doesn’t mean more chaos.", get: "Live campaigns and working follow-up, with clear owners for each." },
      { title: "Optimise", text: "Every month you see what worked, what didn’t and what we’re changing, in plain language with real numbers.", get: "A monthly report and a short call to go through it." },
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
        title: "Built around Irish customers.",
        description:
          "From contactless and Apple Pay to accessible design, honest pricing, the Irish language where it fits and the consent rules for email, text and cookies, we account for how your customers discover, evaluate and buy, and for the rules you have to follow.",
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

  /* 13 · REAL PROJECTS (real Bixeltek work, not Irish projects. See flags.) */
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
      { title: "Euro, clearly.", description: "Quotes in euro, with VAT shown separately where it applies. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 15 · PROOF (hidden until real, permissioned Irish case studies exist) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Wherever you are in Ireland",
    h2: "Every county has its own customers. We learn them.",
    intro: "Your town, your customers and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "Dublin and the East", cities: ["Dublin", "Dún Laoghaire", "Swords", "Drogheda", "Dundalk", "Naas"], languages: ["English", "Community languages"], text: "The capital and the counties around it make a crowded, very diverse market for retail, professional services, health care, hospitality and technology. We focus on local search by area, clear service pages, fast follow-up and, where your customers use them, community languages." },
      { region: "Cork and the South", cities: ["Cork", "Kinsale", "Killarney", "Tralee", "Clonakilty"], languages: ["English", "Irish"], text: "Food, tourism, health care, trades and technology across a large region, with Gaeltacht areas in Cork and Kerry. We focus on local search, booking and seasonal planning, with Irish where your customers use it." },
      { region: "Galway and the West", cities: ["Galway", "Westport", "Castlebar", "Ballina", "Clifden"], languages: ["English", "Irish"], text: "Tourism, food, festivals, trades and local services, with large Irish-speaking communities in Galway and Mayo. We focus on local search, bookings and clear seasonal offers, and a properly written Irish version where it helps." },
      { region: "Limerick and the Mid-West", cities: ["Limerick", "Ennis", "Shannon", "Nenagh"], languages: ["English"], text: "Manufacturing, aviation-related services, education, trades and retail. We focus on quote enquiries for suppliers, local search for consumer businesses and organised follow-up." },
      { region: "Waterford and the South East", cities: ["Waterford", "Kilkenny", "Wexford", "Carlow", "Clonmel"], languages: ["English"], text: "Retail, food, tourism, trades and professional services across towns of every size. We focus on local search, clear service pages and simple ways to call or book." },
      { region: "Midlands", cities: ["Athlone", "Tullamore", "Mullingar", "Portlaoise"], languages: ["English"], text: "Logistics, agri-food, trades and retail in towns that serve wide rural areas. We focus on Google visibility, light and fast pages, clear delivery information and simple ways to call or order." },
      { region: "Border and North West", cities: ["Sligo", "Letterkenny", "Cavan", "Monaghan", "Donegal"], languages: ["English", "Irish"], text: "Retail, tourism, trades and food producers, often serving customers on both sides of the border, with Gaeltacht communities in Donegal. We focus on local search, clear currency and delivery information for cross-border customers, and Irish where it fits." },
      { region: "Rural Ireland and the islands", cities: ["Small towns", "Villages", "Islands"], languages: ["English", "Irish"], text: "Small businesses in places where a strong Google listing and a simple website can matter more than anything else. We focus on Google visibility, booking, clear delivery information and simple ways to call or order." },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. 99.8% of active businesses in Ireland are SMEs, and 92.6% have fewer than 10 employees. Many projects start with one clear problem and a modest budget, such as an inbox nobody owns or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Can you build in Irish as well as English?", a: "Yes, where it fits. We design each language version separately, with a fluent writer rather than a straight translation, and we carry it through forms, checkout and consent banners. We’ll agree the languages with you, based on your customers. Built for Ireland, above, explains how." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you set up Apple Pay, Google Pay and cards?", a: "Yes. We set up the payment methods your customers use, such as cards, Apple Pay and Google Pay, plus other options where they suit your margins. Which provider suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with GDPR and marketing rules?", a: "We build consent, notices and secure data handling into your website, forms, email and text flows and systems, including the cookie choices and opt-outs that GDPR and the ePrivacy Regulations expect. We’re not a law firm, so we work alongside your legal adviser on how the rules apply to you. The data section above explains the landscape." },
      { q: "Will my website be accessible?", a: "We design for keyboard access, readable contrast, image text alternatives and clear forms on every site, and we aim for WCAG 2.2 AA. Since 28 June 2025 the European Accessibility Act has applied to e-commerce in Ireland, and the CCPC enforces it. What applies depends on the size of your business, and your legal adviser confirms the detail." },
      { q: "Can you set up VAT on my store?", a: "Yes. Once you’re VAT registered, we configure your store to show prices including VAT to consumers and to produce correct VAT invoices. Registration is required once turnover passes €42,500 for services or €85,000 for goods, and your accountant confirms registration, rates and rules for selling to other EU countries." },
      { q: "Can you help me sell to Northern Ireland and Britain?", a: "Yes. We show currency, delivery times, any extra charges and returns clearly for customers across the border and in Britain, and set up your store to match what your accountant and courier confirm. Rules on customs and tax change, so we won’t guess on those." },
      { q: "Do you only work with businesses in Dublin or one county?", a: "No. We work with businesses across the country, from Dublin to small towns and islands. Beyond Dublin, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, an automatic reply to new enquiries. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in euro, with VAT shown separately where it applies and third party costs listed on their own." },
      { q: "Do I own my website, ad accounts and data?", a: "Yes. They’re your business assets, set up in your name." },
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
      city: "Town and county",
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
      "I agree that Bixeltek may contact me by phone, text message or email about this enquiry. I can reply STOP to opt out of texts. Bixeltek will use my details only to respond to this enquiry, and I can withdraw my consent at any time by writing to hello@bixeltek.com.",
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // include only if Bixeltek sends marketing messages. Keep it separate, optional and unticked, and record it. Marketing emails and texts need clear consent under the ePrivacy Regulations.
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll be in touch soon.",
    privacyLine: "We use your details only to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Confirm the /ireland URL and en-IE hreflang. This page is for the Republic of Ireland. Northern Ireland sits on the UK page. Confirm Irish language capability and who writes it before promising Irish anywhere on the page. The Irish greeting 'Dia duit' in the hero chat visual is a small cultural touch: confirm it is wanted." },
    { where: "now", note: "Refresh in launch week. 85% of internet users aged 16 and over shopped online in 2025, unchanged from 2024; survey Q2 2025; CSO Household Digital Consumer Behaviour, released 5 Dec 2025. 95% of households with internet access (87% fixed broadband) and 95% of internet users online daily: CSO Internet Coverage and Usage 2025, released 7 Nov 2025. 88.7% of POS card payments contactless and 62.4% of contactless via wallets, 1.6 billion payments worth over €30 billion, 298 contactless payments per cardholder of which 159 by wallet, €2.46 contactless per €1 cash withdrawn: BPFI Payments Monitor, 19 Feb 2026 (covering 2025). 401,359 active enterprises, 99.8% SMEs, 92.6% micro: CSO Business in Ireland 2023, released 15 Dec 2025 (reference year 2023, so dated). The page shows 401 thousand for the stat tile: confirm the tile can render 'thousand'. No sourced online share of retail sales for Ireland was found, so none is shown." },
    { where: "problems / pillars", note: "Confirm every Build / Grow / Automate line and every problem-card solution: Irish language versions written by fluent writers, GBP management, Google, Meta, YouTube and TikTok ads, unified inbox tooling for texts and DMs, email and text automation with recorded consent, CRM and booking tools, checkout with Apple Pay and Google Pay, AI assistants with human handover, WCAG work, euro and sterling checkout, the guesthouse example. The cross-border problem card (card 5) replaces the language card used on other pages: confirm we can support euro and sterling." },
    { where: "dpdp", note: "Legal review for the whole section. GDPR fines up to €20m or 4% of worldwide turnover: Baker McKenzie handbook. DPC ePrivacy prosecutions 'typically under €10,000': same source, not a statutory maximum, so confirm the actual limits in S.I. 336/2011 before quoting any figure. Consumer fines: up to 4% of annual Irish turnover (or €2m if turnover unavailable) via the courts for widespread or cross-border breaches under the Consumer Rights Act 2022; Consumer Protection Act 2007 up to €60,000 and 18 months on indictment, €4,000 and 6 months summary; CCPC must go to court for fines: McCann FitzGerald. Planned CCPC administrative sanctions: Government Action Plan target Q4 2026; a consultation on a Consumer Protection, Competition and Enforcement Bill 2026 opened 23 Dec 2025 and closed 27 Feb 2026 (A&L Goodbody). The Bill had not been shown as enacted: recheck the status and amend the third phase before launch. Green claims rules applying from 27 Sep 2026 are from McCann FitzGerald and the CCPC page title only: confirm the exact regulation and wording. EAA in force 28 Jun 2025, CCPC the compliance authority for e-commerce: CCPC." },
    { where: "dpdp / local", note: "ePrivacy consent wording in `local` (consent or a narrow existing-customer exception, opt-out on every message) is general knowledge: the DPC page read only confirmed S.I. 336/2011 governs electronic direct marketing. Have counsel confirm before quoting detail. The DPC's cookie guidance (consent before non-essential cookies) is named from general knowledge: confirm. 'Whether data leaves the EU' is a prompt, not a legal claim." },
    { where: "aiSearch", note: "42% of internet users aged 16 and over used generative AI in the three months before the Q2 2025 survey; of users, about half for work, 28% education, 69% private: CSO, 5 Dec 2025. This is dated, and likely to understate current use. 25% of shoppers use AI to compare prices and 23% would let an AI assistant complete a purchase: PwC Ireland Black Friday survey, 16 Nov 2026 (2,000 Irish consumers, Sept to Oct 2026). 'More than half had not used' is derived (100 minus 42). Confirm the AI visibility check is offered. Re-check that ChatGPT, Gemini and Copilot are still the right names." },
    { where: "calendar", note: "Ramadan 8 Feb, Eid al-Fitr 9 or 10 Mar and Eid al-Adha 16 or 17 May 2027 are UAE astronomy projections (Khaleej Times). Communities in Ireland follow local sighting or calculation and dates can differ by a day. Public holidays come from OfficeHolidays and match the calendar: 1 Feb, 17 Mar, 29 Mar, 3 May, 7 Jun, 2 Aug, 25 Oct. Good Friday is not a public holiday. Christmas Day (Sat) and St Stephen's Day (Sun) 2027: the page gives no substitute days, so none are stated. Mother's Day (7 Mar), Father's Day (20 Jun), Black Friday (26 Nov), Cyber Monday (29 Nov) and Easter (28 Mar) were worked out from the calendar, not read from a source: verify against an official 2027 calendar. St Brigid's Day (1 Feb) is a public holiday from OfficeHolidays. Diwali dates are left general." },
    { where: "calendar", note: "PwC Ireland 2026 Black Friday survey, press release 16 Nov 2026: 87% interested (81% last year), 44% intend to buy and 43% if the deal is good enough, at least €325 planned spend up 15% from €283, 65% expect to buy online and 35% in store, 94% check whether discounts are genuine. These are survey intentions, not sales. No lead time promises are made." },
    { where: "metros", note: "No sourced regional business counts for Ireland (Dublin, Cork, Galway, Limerick and others) were found. The tiers use the CSO's wording 'about one third (1.7 million) live in cities and suburbs' with a State population of 5,149,139 (Census 2022). 33 and 67 are our own arithmetic from 'about one third', so treat them as approximate and replace with a county or regional table from the CSO statistics database (Business Demography) when you can. 'Beyond Dublin' is a framing choice, with no Dublin figure on the page." },
    { where: "local", note: "Confirm payment providers (cards, Apple Pay, Google Pay and any other), carrier setup, WhatsApp and Messenger scope, review policy and fluent writers. Eircode use for address lookup is general knowledge: confirm. Cross-border delivery, customs and tax for Northern Ireland and Britain are deliberately not detailed because no source was read: have an accountant or courier confirm, and decide how much to say." },
    { where: "local", note: "Irish language: 1,873,997 people aged 3 and over could speak Irish in Census 2022 (40%), Gaeltacht population more than 106,000: CSO Census 2022 Profile 8. Daily speakers outside education were not found. 'Not a daily-use one for most people' is our reading of the CSO figures (about 553,965 spoke Irish only in education, almost 473,000 never spoke it): confirm or soften. Gaeltacht areas named in cities cluster text (Cork, Kerry, Galway, Mayo, Donegal) are general knowledge." },
    { where: "local", note: "Consumer-law wording on reviews is hedged on purpose: the sources read did not set out an Irish ban on fake reviews. Have a lawyer confirm the current rule and the CCPC position. VAT: SME thresholds of €42,500 (services) and €85,000 (goods) effective 1 Jan 2025: European Commission SME VAT page. The standard rate is not stated on the page. 'Prices shown to consumers normally include VAT' is general knowledge: confirm. EAA: the page does not describe the microenterprise exemption in detail: the CCPC has microenterprise guidelines developed with the NDA, so confirm what applies to our clients before writing more. WCAG 2.2 AA is our own target: confirm we can build to it." },
    { where: "personas", note: "Confirm each starting point. Legal review for health (patient data), property and trades licensing, and professional services advertising rules (for example solicitors and accountants). 99.8% SMEs and 92.6% micro: CSO Business in Ireland 2023 (reference year 2023)." },
    { where: "process / standard", note: "Confirm progress updates, monthly report and call, ownership terms, billing in euro with VAT shown separately where it applies (confirm Bixeltek's own VAT status for Irish customers), response time, and which languages the account team can work in." },
    { where: "cities", note: "Confirm each cluster is served and which languages we can actually write in. Sector descriptions are general knowledge and not from a source. The page must not imply offices. Town and county lists are examples, not a service area promise." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "projects", note: "These are real Bixeltek projects for Indian clients (one mentions Razorpay, and some copy uses American spellings such as 'organize' and 'catalog'). Decide whether to show them on the Irish page, and replace them with Irish projects when permissioned ones exist. No Irish client logos appeared in the client logo list either." },
    { where: "finalCta", note: "Fill the privacy contact and response time. Legal review of consent wording against GDPR and the ePrivacy Regulations. Publish the privacy notice first. Confirm hello@bixeltek.com is the right address for this market. The US-style 'message and data rates may apply' line was removed for Ireland: confirm. If you add marketing texts, consent must be separate and clear." },
    { where: "proof", note: "Hidden until real, permissioned Irish case studies exist." },
  ],
};

export default ireland;