// data/usa.ts
// Same shape as the updated data/canada.ts. Researched 10 and 11 December 2026.
// Every figure carries a source and date in SRC below. Items that could not be traced
// to a source were left out or written without a number, and are listed in `flags`.
// Section pointers use names ("Built for the United States, below"), not numbers.
// Bracketed placeholders such as [confirm ...] are intentionally left visible.
// Spelling is American English (inquiry, organization, honored, optimize).
//
// What follows the updated Canada format:
// - Country-specific H1 ("Let's give American customers a reason to choose your business.")
//   and the "Talk to an expert" hero CTA.
// - `problems.items` are short statements with a single `solution` line (12 cards).
// - `personas` is the "Industries we serve" section: icon, who, start (no `thinking`).
// - `process` uses Discuss, Plan, Build, Grow and automate, Optimize.
//
// Notes for the developer:
// - `metros.cod` is reused as the regional callout (the slot holds one sourced stat).
//   Cash on delivery is not a meaningful payment method in the United States, so none is shown.
// - `dpdp` holds the US privacy and messaging content (state privacy laws, TCPA, CAN-SPAM,
//   FTC rules) under the same key so the section component is reused. The US has no single
//   federal privacy law, so the section explains the state patchwork instead of one deadline.
// - `finalCta.fields.whatsapp` is reused for "phone or email", because WhatsApp is not the
//   default channel in the US. Consider renaming the field to `contact` in the type.
// - The page needs a real Spanish version (and hreflang es-US) before Spanish is promised.
// - This page deliberately has no countdowns or scarcity cues.
// - `projects` reuses the real projects from the India page. See the flag before launch.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  censusEcom: {
    label: "U.S. Census Bureau, Quarterly Retail E-Commerce Sales, 3rd quarter 2026, released 19 November 2026",
    url: "https://www.census.gov/retail/ecommerce.html",
  },
  pewMobile: {
    label: "Pew Research Center, mobile and internet fact sheets (survey 30 January to 18 June 2026, published October 2026)",
    url: "https://www.pewresearch.org/internet/fact-sheet/mobile/",
  },
  pewPayments: {
    label: "Pew Research Center, From cash to credit: how Americans’ payment methods have changed, 30 September 2026 (Atlanta Fed 2025 Diary of Consumer Payment Choice)",
    url: "https://www.pewresearch.org/short-reads/2026/09/30/from-cash-to-credit-how-americans-payment-methods-have-changed-in-the-past-decade/",
  },
  fedDiary: {
    label: "Federal Reserve Financial Services, 2026 Diary of Consumer Payment Choice, 11 May 2026",
    url: "https://www.frbservices.org/news/press-releases/2026-diary-consumer-payment-choice-consumer-habits-hold-steady-payment-options-grow/",
  },
  sbaFaq: {
    label: "SBA Office of Advocacy, Frequently Asked Questions About Small Business 2026, February 2026 (counts based on 2022 Census data)",
    url: "https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf",
  },
  sbaStates: {
    label: "SBA Office of Advocacy, 2025 Small Business Profiles for the States, Territories, and Nation, 30 June 2025",
    url: "https://advocacy.sba.gov/2025/06/30/2025-small-business-profiles-for-the-states-territories-and-nation",
  },
  sbaMetro: {
    label: "SBA Office of Advocacy, 2025 Small Business Profiles for Major Metropolitan Areas, 28 October 2025",
    url: "https://advocacy.sba.gov/2025/10/28/advocacy-releases-2025-small-business-profiles-for-major-metropolitan-areas/",
  },
  pewAi: {
    label: "Pew Research Center, Americans and AI 2026 (survey 17 to 23 February 2026), published 17 June 2026",
    url: "https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/",
  },
  adobeCyber: {
    label: "Adobe, U.S. Cyber Monday hits record $15.6 billion online, 1 December 2026",
    url: "https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record",
  },
  adobeForecast: {
    label: "Adobe 2026 holiday forecast (September 2026), as reported by Retail TouchPoints, 29 September 2026",
    url: "https://www.retailtouchpoints.com/news/adobe-forecasts-record-275.1-billion-in-u.s.-holiday-online-sales/621583/",
  },
  stateLaws: {
    label: "IAPP US State Privacy Legislation Tracker, as reported by Clym, November 2026",
    url: "https://www.clym.io/blog/us-privacy-law-comparison-map",
  },
  ccpa: {
    label: "Enzuzo, U.S. state privacy laws 2026 tracker (CCPA penalties adjusted for inflation January 2025)",
    url: "https://www.enzuzo.com/blog/us-state-privacy-laws",
  },
  tcpa: {
    label: "Hunton Andrews Kurth, How FCC robocall rules reshape TCPA opt-out compliance",
    url: "https://www.hunton.com/insights/publications/how-fcc-robocall-rules-reshape-tcpa-opt-out-compliance",
  },
  canspam: {
    label: "FTC, CAN-SPAM Act: a compliance guide for business",
    url: "https://www.ftc.gov/business-guidance/resources/CAN-SPAM-act-compliance-guide-business",
  },
  ftcReviews: {
    label: "FTC, warning letters under the Consumer Review Rule, December 2025",
    url: "https://www.ftc.gov/node/327381",
  },
  ftcFees: {
    label: "FTC, Rule on Unfair or Deceptive Fees: FAQs (effective 12 May 2025)",
    url: "https://ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions?guide=booking",
  },
  californiaFees: {
    label: "Bloomberg Law, California’s junk fee laws create overlapping compliance issues",
    url: "https://news.bloomberglaw.com/business-and-practice/californias-junk-fee-laws-create-overlapping-compliance-issues",
  },
  ada: {
    label: "Seyfarth Shaw, ADA Title III mid-year 2026 federal filings",
    url: "https://www.adatitleiii.com/",
  },
  adaStandard: {
    label: "Level Access, web accessibility litigation trends (courts typically use WCAG 2.1 AA)",
    url: "https://www.levelaccess.com/blog/the-prognosis-is-bleak-more-health-care-companies-are-being-sued-for-lack-of-digital-accessibility/",
  },
  language: {
    label: "USAFacts, language spoken at home (Census Bureau American Community Survey, 2025)",
    url: "https://usafacts.org/answers/how-many-people-speak-a-language-other-than-english-at-home/country/united-states/",
  },
  ramadan: {
    label: "Khaleej Times, citing the UAE Astronomy Centre, 2026",
    url: "https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates",
  },
};

const usa: CountryPageData = {
  slug: "usa",
  country: "United States",

  seo: {
    title: "Bixeltek USA | Websites, Digital Marketing & Automation",
    description:
      "We build your website or store, bring in the right customers and automate follow-up. English and Spanish, Apple Pay and cards included. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/usa",
    locale: "en_US",
    hreflang: "en-US",
    keywords: [
      "digital marketing agency USA",
      "website development USA",
      "ecommerce website development USA",
      "marketing automation USA",
      "local SEO USA",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "USA", href: "/usa" },
    ],
    schema: { name: "Bixeltek", areaServed: "United States", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | UNITED STATES",
    h1: "Let's turn the people who notice you into people who choose you.",
    highlight: "people who choose you.",
    lead:
      "We help you build a website or online store your customers trust, in English and Spanish where it matters, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between inboxes, text messages and spreadsheets.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you run a shop in Charlotte, a clinic in Phoenix or a contracting business in Tampa, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "usa-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "USD 149", from: "via Apple Pay on your store" },
      chat: { name: "New inquiry", greetings: ["Hello", "Hola", "Hi"], reply: "Hi! Do you have this in a medium?" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 5:00 PM" },
      note: "",
    },
  },

  /* 2 · THE UNITED STATES RIGHT NOW */
  now: {
    eyebrow: "The United States, right now",
    h2: "America’s customers are online. Its businesses are competing in a digital-first market.",
    highlight: "Its businesses are competing in a digital-first market.",
    stats: [
      { value: 17.9, suffix: "%", caption: "of U.S. retail sales were made online in the third quarter of 2026, up from 17.1% a year earlier.", source: SRC.censusEcom },
      { value: 91, suffix: "%", caption: "of U.S. adults own a smartphone, and 97% use the internet.", source: SRC.pewMobile },
      { value: 65, suffix: "%", caption: "of consumer payments in 2025 were made with a credit or debit card, and cash made up about 1 in 7.", source: SRC.pewPayments },
      { value: 36.2, suffix: "", unit: "million", caption: "small businesses in the United States, 99.9% of all firms, so your customer has plenty of choice.", source: SRC.sbaFaq },
    ],
    body:
      "These numbers describe the market you already sell into. Nearly everyone is online, mostly on a phone, almost a fifth of retail spending happens online, and most payments are on cards. There is also no shortage of competitors. The useful question is how well your business is set up for that. The next sections show where gaps tend to appear.",
  },

  /* 3 · PROBLEMS */
  problems: {
    eyebrow: "Sound familiar?",
    h2: "Good businesses lose opportunities through small digital gaps.",
    intro:
      "From missed inquiries to wasted ad spend and repetitive work, we help you fix the gaps that keep your business from moving forward.",
    items: [
      {
        quote: "Local customers find your competitors instead of you.",
        icon: "map-pin",
        tone: "violet",
        solution:
          "We improve your Google visibility, local SEO and customer reviews so more nearby customers can discover and contact your business.",
      },
      {
        quote: "Inquiries come in, but follow-ups get missed.",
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
          "We create fast, mobile-friendly websites with clear messaging and simple ways for visitors to call, inquire or buy.",
      },
      {
        quote: "Your website doesn't speak your customers' language.",
        icon: "languages",
        tone: "rose",
        solution:
          "We create English and Spanish website experiences, written for your customers rather than machine-translated, so they understand your offer and take the next step confidently.",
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
        quote: "Getting clicks, but no calls or inquiries?",
        icon: "gauge",
        tone: "blue",
        solution:
          "We improve your landing pages, website experience and inquiry journey so visitors know exactly what to do next.",
      },
      {
        quote: "Bookings scattered across calls, texts and spreadsheets?",
        icon: "calendar",
        tone: "violet",
        solution:
          "We set up an organized booking system with availability, confirmations, reminders and appointment management.",
      },
      {
        quote: "Texts, DMs and reviews arriving everywhere, and no way to keep track?",
        icon: "message",
        tone: "mint",
        solution:
          "We organize your text messages, Instagram and Facebook messages and Google Business messages, with quick replies, labels and follow-ups in one place.",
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
          "We set up lead assignment, reminders and handovers so every inquiry has an owner, a next step and a record of what happened.",
      },
    ],
    outro: "If you nodded at even one of these, tell us which one. It’s a good place to start.",
    cta: { label: "Tell us about your business", source: "usa-problems", href: "#start" },
  },

  /* 4 · BUILD. GROW. AUTOMATE. */
  pillars: {
    eyebrow: "Build. Grow. Automate.",
    h2: "Three things. Done properly. Working together.",
    intro: [
      "Think of Build, Grow and Automate as three stages of one plan. Build gives your business a foundation customers can trust. Grow brings relevant people to it. Automate makes sure every inquiry and customer is followed up without depending on anyone’s memory. Each stage makes the next one work better, and each one is weaker without the one before it.",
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
          "English and Spanish versions, designed separately",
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
        purpose: "Bring relevant visitors, inquiries and customers.",
        items: [
          "Local SEO and Google Business Profile",
          "English and Spanish search visibility, including AI search",
          "Google, Meta, YouTube and TikTok ads",
          "Short video and social content",
          "Seasonal campaign planning",
        ],
        connectLabel: "How it connects",
        connect: "Grow works because Build is in place. Visitors land on pages that load, explain and capture their details. What Grow brings in then flows straight into Automate, so new inquiries are handled, not left waiting.",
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
          "AI assistants with human handover, in English and Spanish",
          "Invoicing, reminders and accounting connections",
          "Plain-language dashboards",
        ],
        connectLabel: "How it connects",
        connect: "Automate closes the loop. The customer you reached in Grow gets a quick reply, a booking or a payment link, a reminder, and a reason to come back. The data from each step goes back into your reports, so the next round of Build and Grow decisions rests on what actually happened.",
      },
    ],
    example: {
      label: "For example, a heating and cooling company",
      steps: [
        { stage: "Build", text: "creates service and area pages with a simple quote request form and photos of past work." },
        { stage: "Grow", text: "brings in homeowners searching for repair or installation in your city, through local search and well-aimed ads." },
        { stage: "Automate", text: "confirms each request by text, books the visit, sends a reminder and asks for a review once the job is finished." },
      ],
    },
  },

  /* 5 · PRIVACY AND MESSAGING RULES (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "Your customers’ data and messages",
    h2: "What U.S. privacy and messaging rules mean for your business.",
    body: [
      "The United States has no single federal privacy law for businesses. Instead, you deal with a patchwork: state privacy laws, federal rules on text messages (the TCPA) and marketing email (CAN-SPAM), FTC rules on reviews and pricing, and sector laws such as HIPAA for health information. As of late 2026, about 20 states have a comprehensive privacy law in effect, and four more have been enacted. Whether a state law applies to you depends on your size, the data you handle and where your customers live. Your legal adviser can tell you exactly how these apply to you.",
      "Clear consent and tidy records are good practice, and they save you trouble when rules change, which they do often.",
    ],
    phasesIntro: "The rules keep moving, and more are on the way.",
    phases: [
      { date: "1 Jan 2020", iso: "2020-01-01", title: "California’s privacy law begins", text: "The CCPA was the first comprehensive state privacy law, later expanded in 2023. Other states have followed with their own versions." },
      { date: "1 Jan 2026", iso: "2026-01-01", title: "Three more state laws take effect", text: "Indiana, Kentucky and Rhode Island joined the states with a comprehensive privacy law in effect." },
      { date: "2027 to 2028", iso: "2027-01-01", title: "Four more states are due", text: "Alabama, Louisiana, Oklahoma and Vermont have enacted laws that take effect in 2027 and 2028." },
    ],
    penaltiesIntro: "On penalties, the rules allow",
    penalties: [
      { amount: "$500 to $1,500 per text message", text: "in statutory damages under the TCPA for marketing texts sent without proper consent, with no overall cap" },
      { amount: "Up to $53,088 per violation", text: "in FTC civil penalties, for each marketing email that breaks CAN-SPAM and for fake or paid reviews under the FTC’s review rule" },
      { amount: "Up to $7,988 per violation", text: "under California’s privacy law for an intentional violation, with state penalties elsewhere often between $5,000 and $20,000" },
    ],
    penaltyNote: "These are upper limits or statutory amounts, and they are adjusted over time. The FCC revised its text message consent rules again in late 2026, so details can change. What actually applies depends on the facts and the state.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear privacy notices and consent on every form, booking tool and sign-up, with the state-specific choices your customers are entitled to",
      "Text message consent kept separate from email, recorded against the phone number, with a working STOP option and quiet hours respected",
      "Email opt-outs honored within 10 business days, and a valid postal address in every marketing email",
      "Cookie and tracking choices, including honoring browser opt-out signals where state law requires it",
      "Knowing where customer data is stored and who can see it",
      "A simple breach response checklist your team can follow",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "usa-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might ask an AI before they call you.",
    body: [
      "People still use Google to find businesses. But more of them are also asking ChatGPT, Gemini, Copilot and other AI tools for recommendations, comparisons and answers. Pew Research Center’s 2026 survey found that 49% of U.S. adults use AI chatbots, up from 33% in 2024, and that 42% say they use them to search for information. 60% have read the AI summaries that now appear at the top of search results.",
      "When someone asks for the best dentist in Phoenix, a reliable roofer in Tampa or a good accountant in Columbus, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer, in English and, where it matters, in Spanish?",
      "Don’t overcorrect. 51% of adults still don’t use chatbots, so Google, reviews and word of mouth still matter. But AI is already sending shoppers to stores: Adobe measured AI-referred traffic to retail sites up 91% on Cyber Monday 2026. Being easy to find in both places is the safest plan.",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini, Copilot or another AI assistant.",
      "Ask something your potential customers might ask, such as 'Best Google Ads and Meta Ads agency in New York.' If you serve Spanish-speaking customers, try it in Spanish as well, because the answers can differ.",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages in English and Spanish where you need them, organize content around customer questions, keep your business name and details consistent everywhere you are listed, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best Google Ads and Meta Ads agency in New York",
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
      source: "usa-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Be ready before the season starts.",
    intro:
      "The Super Bowl, Valentine’s Day, Easter, Mother’s Day, Memorial Day, the Fourth of July, back to school, Halloween, Thanksgiving, Black Friday and Cyber Monday each shape what your customers look for and when they shop. So do Lunar New Year, Ramadan and Eid, Cinco de Mayo, Juneteenth and Diwali for the communities that celebrate them, and local rhythms such as tax season, hurricane season and wedding season. The businesses that prepare early are better placed when customers start asking. Many of these dates move from year to year, so the plan needs checking every year.",
    scope: {
      label: "Key dates for 2027",
      text: "Lunar New Year is 6 February and Valentine’s Day 14 February. Ramadan is expected to begin around 8 February, Eid al-Fitr around 9 or 10 March and Eid al-Adha on 16 or 17 May, depending on moon sighting. Easter is 28 March, tax day 15 April, Mother’s Day 9 May, Memorial Day 31 May, Father’s Day 20 June, and the Fourth of July is on a Sunday, observed Monday 5 July. Labor Day is 6 September, Halloween 31 October, Thanksgiving 25 November, Black Friday 26 November and Cyber Monday 29 November. Diwali falls in October or November.",
      source: SRC.ramadan,
    },
    insights: [
      {
        value: 57.4,
        suffix: "%",
        label: "of online holiday spending was forecast to come through mobile devices in 2026, up from 56.4% in 2025 (Adobe forecast, September 2026)",
        visual: "basket",
        meaningTitle: "Check your pages on a phone first",
        meaning: "Most seasonal shoppers will meet you on a phone. Make sure your offer, price and checkout work in one hand, with Apple Pay or Google Pay ready.",
      },
      {
        value: 15.6,
        suffix: " billion",
        label: "US dollars were spent online on Cyber Monday 2026, a record for a single day and up 9.5% on 2025. Thanksgiving and Black Friday grew even faster (Adobe Analytics, 1 December 2026)",
        visual: "growth",
        meaningTitle: "Peaks start before the day itself",
        meaning: "Deals now run well ahead of the date on the calendar. Plan offers, stock and delivery cut-offs for the whole week, and make sure every advertised price is one customers can actually pay.",
      },
    ],
    caveat: "This depends on what you sell. A retailer’s peak looks different from a roofer’s or an accountant’s, and some businesses are busiest in spring and summer. Shoppers are watching value, too: PwC’s 2026 holiday outlook expects average gift spending to dip 2% to $708, so clear value matters.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and inquiries and pick the two or three seasons worth planning for." },
      { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and follow-up messages are ready and tested ahead of time." },
      { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching inquiries as they arrive." },
      { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
    ],
    note: "Dates vary by year, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
    cta: { label: "Plan my next season", source: "usa-calendar", href: "#start" },
  },

  /* 8 · BEYOND THE BIG THREE STATES */
  metros: {
    eyebrow: "Beyond the big states",
    h2: "Your next customers may not be where you’re looking.",
    tiers: [
      { label: "California", value: 12.0, tone: "violet" },
      { label: "Texas", value: 9.7, tone: "blue" },
      { label: "Florida", value: 9.6, tone: "peach" },
    ],
    cod: {
      value: 69,
      label: "of small businesses are outside California, Texas and Florida",
      body: "In the SBA’s 2025 profiles, California had 4.34 million small businesses, Texas 3.52 million and Florida 3.49 million, out of 36.2 million nationally. The New York metro area alone had 2.6 million. These are counts of small businesses, so they show where businesses are, not where every customer lives.",
      source: SRC.sbaStates,
    },
    approach:
      "We don’t assume that a business in Boise buys, searches or pays like one in Boston. Small businesses account for 56.6% of employment in rural areas, against 47.5% in metro areas (SBA, 2022 data), so smaller markets matter. We look at your own orders, inquiries and Google data to see where your customers really are, then plan around what we find. Built for the United States, next, explains how payments, language, privacy and pricing rules shape that plan.",
    cta: { label: "Help me reach beyond my city", source: "usa-regions", href: "#start" },
  },

  /* 9 · BUILT FOR THE UNITED STATES */
  local: {
    eyebrow: "Built for the United States",
    h2: "Built around how your customers buy in the United States.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In the United States...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Cards lead, and wallets and instalment plans are part of checkout.", soWe: "We set up credit and debit cards, Apple Pay and Google Pay, and buy now, pay later options such as Klarna, Afterpay or Affirm only where your margins and customers suit them. Buy now, pay later spending hit a record $1.1 billion on Cyber Monday 2026 (Adobe), but it is not right for every business. We keep checkout short on a phone, and we keep in-person and invoice options in view for local businesses." },
      { icon: "truck", inCountry: "Shipping cost, delivery speed and easy returns decide whether people finish an order.", soWe: "We show shipping cost, delivery estimates and your returns policy before checkout, set up tracked shipping with order updates by email or text, and make returns easy to find. We set free shipping thresholds and delivery cut-offs with your margins in mind." },
      { icon: "message", inCountry: "Text and email marketing each have their own rules.", soWe: "For marketing texts, the TCPA requires prior express written consent, clear sender identification, a working STOP option and messages sent only between 8 a.m. and 9 p.m. in the recipient’s time zone, and some states add stricter rules. For marketing email, CAN-SPAM requires honest sender details, your postal address and an opt-out honored within 10 business days. We choose channels from your own inquiries: phone, text, email, Instagram, Facebook Messenger, Google Business messages, web chat and, where your community uses it, WhatsApp." },
      { icon: "languages", inCountry: "English is the default, and Spanish is part of everyday business in much of the country.", soWe: "74.2 million people, 22.9% of those aged 5 and older, spoke a language other than English at home in 2025, and 44.9 million of them spoke Spanish. More than half of Spanish speakers live in California, Texas or Florida. Chinese (3.8 million) and Tagalog (2.0 million) follow. We choose languages from your customers, not from a checklist: Spanish where it fits, and others where your area calls for them. We design each version separately instead of translating one into the other, and have a fluent writer review it." },
      { icon: "shield", inCountry: "Reviews drive trust, and the FTC polices them.", soWe: "We put proof near the top: real photos, genuine reviews, clear terms and honest pricing. The FTC’s rule on consumer reviews bars fake reviews, bought reviews, undisclosed insider reviews and rewarding only five-star reviews, and it carries civil penalties. So we never write or buy reviews, and we ask every customer for a review in the same way, whatever they think." },
      { icon: "receipt", inCountry: "Prices must be honest, and sales tax varies by state and locality.", soWe: "The FTC’s fees rule requires the total price up front for live-event tickets and short-term lodging, and states such as California require advertised prices to include mandatory fees, apart from taxes and reasonable shipping. For every client, we show mandatory fees up front, and we don’t use fake countdown timers or invented stock warnings. We set up sales tax in your store by customer location, because rules vary by state and sometimes by city or county, and online sellers may have to collect tax in states where they sell. Your accountant confirms the registrations and rates." },
      { icon: "scale", inCountry: "Website accessibility is a litigation risk, even for small businesses.", soWe: "Federal ADA Title III lawsuits, which include website cases, rose 9% to 5,006 in the first half of 2026 (Seyfarth Shaw). The law doesn’t name a technical standard for private websites, but courts and settlements generally point to WCAG 2.1 AA. We design for keyboard access, readable contrast, text alternatives for images and clear forms on every site, and we aim for WCAG 2.2 AA. We can’t promise a site is immune from a claim, and your legal adviser confirms what applies to you." },
      { icon: "smartphone", inCountry: "Almost everyone is online on a phone, and some rely on a phone alone.", soWe: "97% of U.S. adults use the internet, 91% own a smartphone and 16% have a smartphone but no home broadband (Pew, 2026). So we design phones first: fast, light pages, one tap calling and directions, and wallets at checkout. We test on a range of phones and connections, not only the newest ones." },
      { icon: "megaphone", inCountry: "Endorsements and paid partnerships must be clearly disclosed.", soWe: "If we work with influencers or creators on your campaigns, we make sure every paid or gifted post clearly discloses the relationship, as the FTC’s Endorsement Guides expect, and we label ads clearly." },
      { icon: "calendar", inCountry: "Your selling seasons follow the national calendar, your community’s calendar and where you operate.", soWe: "We plan around the Super Bowl, Valentine’s Day, Easter, Mother’s Day, Memorial Day, the Fourth of July, back to school, Halloween, Thanksgiving, Black Friday and Cyber Monday, and around Lunar New Year, Ramadan and Eid, Cinco de Mayo, Juneteenth and Diwali where your customers celebrate them. If your trade follows tax season, hurricane season or the weather, we plan around that, using your own sales history." },
    ],
  },

  /* 10 · INDUSTRIES WE SERVE */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Digital solutions for the businesses we work with.",
    intro:
      "From local businesses and online brands to professional services and manufacturers, we help American businesses attract customers, improve operations and build better digital experiences.",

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
        start: "Attract more patients, simplify appointment bookings and manage inquiries with patient privacy in mind.",
      },
      {
        icon: "graduation-cap",
        who: "Training centers, tutors and private schools",
        start: "Promote programs, generate student inquiries and simplify registrations.",
      },
      {
        icon: "building-2",
        who: "Trades, construction and real estate",
        start: "Showcase your work, generate quote requests and organize site visits and showings.",
      },
      {
        icon: "map-pin",
        who: "Tourism, hotels, outfitters and event businesses",
        start: "Reach more travelers, showcase experiences and simplify bookings and reservations.",
      },
      {
        icon: "utensils",
        who: "Restaurants, cafés and food producers",
        start: "Build direct ordering experiences, encourage repeat purchases and strengthen customer relationships.",
      },
      {
        icon: "factory",
        who: "Manufacturers, suppliers and exporters",
        start: "Showcase your products, reach new buyers and streamline quotation inquiries.",
      },
      {
        icon: "scale",
        who: "Accountants, lawyers and consultants",
        start: "Communicate your expertise, build professional credibility and attract relevant clients.",
      },
    ],

    footnote: {
      stat: "99.9%",
      text: "Small businesses make up 99.9% of U.S. firms, and 82.3% of them have no employees at all.",
      source: SRC.sbaFaq,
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
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in US dollars, with any applicable sales tax shown separately." },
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
        title: "Built around American customers.",
        description:
          "From cards, Apple Pay and buy now, pay later to English and Spanish sites, accessible design and the consent rules for text and email, we account for how your customers discover, evaluate and buy, and for the rules you have to follow.",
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
          "We look beyond traffic and impressions. We want to understand inquiries, qualified leads, conversions, sales and the operational improvements our work creates.",
      },
    ],
  },

  /* 13 · REAL PROJECTS (real Bixeltek work, not U.S. projects. See flags.) */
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
      { title: "US dollars, clearly.", description: "Quotes in USD, with any applicable sales tax shown separately. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 15 · PROOF (hidden until real, permissioned U.S. case studies exist) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Wherever you are in the United States",
    h2: "Your state has its own rules. We learn them.",
    intro: "Your city, your language and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "Northeast", cities: ["New York", "Boston", "Philadelphia", "Newark", "Pittsburgh"], languages: ["English", "Spanish", "Community languages"], text: "The New York metro area has the largest number of small businesses in the country, at 2.6 million. Retail, professional services, health care and hospitality compete for attention in a very diverse market. We focus on local search, clear service pages and, where your customers use them, community languages." },
      { region: "Southeast", cities: ["Atlanta", "Charlotte", "Nashville", "Raleigh", "Richmond"], languages: ["English", "Spanish"], text: "Growing metros with a mix of services, construction, health care, logistics and retail. We focus on local search, lead capture and quotes for service businesses, and fast follow-up on every inquiry." },
      { region: "Florida", cities: ["Miami", "Tampa", "Orlando", "Jacksonville"], languages: ["English", "Spanish"], text: "Tourism, real estate, health care, trades and retail serving residents and visitors, with Spanish used at home by about a quarter of residents statewide and more in Miami. We focus on bilingual pages, local search, booking and seasonal planning, including hurricane season." },
      { region: "Texas", cities: ["Houston", "Dallas", "Austin", "San Antonio", "El Paso"], languages: ["English", "Spanish"], text: "Energy, construction, health care, technology and retail across large, fast-growing metros, with more than a quarter of residents speaking Spanish at home. We focus on local search, bilingual pages and organized inquiry handling." },
      { region: "California", cities: ["Los Angeles", "San Francisco Bay Area", "San Diego", "Sacramento"], languages: ["English", "Spanish", "Chinese", "Tagalog"], text: "The largest number of small businesses in any state, and the strictest privacy and pricing rules. We focus on accessible design, privacy-ready forms and consent, honest all-in pricing and the community languages your customers use." },
      { region: "Midwest", cities: ["Chicago", "Minneapolis", "Detroit", "Columbus", "Kansas City"], languages: ["English", "Spanish"], text: "Manufacturing, health care, trades, agriculture and retail in cities and towns of every size. We focus on catalog and quote inquiries for suppliers, local search for consumer businesses and clear delivery information." },
      { region: "Mountain West and Pacific Northwest", cities: ["Phoenix", "Denver", "Las Vegas", "Seattle", "Portland", "Salt Lake City"], languages: ["English", "Spanish"], text: "Tourism, construction, technology, outdoor and home services across wide distances. We focus on local search, seasonal planning and booking, with Spanish where your customers use it, as in Nevada, New Mexico and Arizona." },
      { region: "Small towns and rural counties", cities: ["Small towns", "Rural counties"], languages: ["English"], text: "Small businesses account for 56.6% of rural employment, and they often serve customers who rely on a phone for internet access. We focus on Google visibility, light and fast pages, clear delivery information and simple ways to call or order." },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. 99.9% of U.S. businesses are small, and 82.3% have no employees at all. Many projects start with one clear problem and a modest budget, such as an inbox nobody owns or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Will you build in English and Spanish?", a: "Yes. We design the Spanish and English versions separately, with Spanish written by native writers rather than translated from English, and we carry it through forms, checkout and consent banners. We’ll agree the main language with you, based on your customers. Built for the United States, above, explains how." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you set up Apple Pay, Google Pay and buy now, pay later?", a: "Yes. We set up the payment methods your customers use, such as cards, Apple Pay and Google Pay, plus instalment options such as Klarna, Afterpay or Affirm where they suit your margins. Which provider suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with privacy laws and text messaging rules?", a: "We build consent, notices and secure data handling into your website, forms, email and text flows and systems, including the opt-outs that state privacy laws, the TCPA and CAN-SPAM expect. We’re not a law firm, so we work alongside your legal adviser on how the rules apply to you. The privacy section above explains the landscape." },
      { q: "Will my website be accessible?", a: "We design for keyboard access, readable contrast, image text alternatives and clear forms on every site, and we aim for WCAG 2.2 AA. Courts and settlements generally point to WCAG 2.1 AA for private websites. No site can be guaranteed immune from a claim, and your legal adviser confirms what applies to you." },
      { q: "Can you set up sales tax on my store?", a: "We configure your store to calculate the tax for each customer’s location and show it clearly at checkout. Rules differ by state and sometimes by city or county, so your accountant confirms where you need to register and which rates apply." },
      { q: "Do you only work with businesses in big cities or one state?", a: "No. We work with businesses across the country, from large metros to small towns. Beyond the big states, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, an automatic reply to new inquiries. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in US dollars, with any applicable sales tax shown separately and third party costs listed on their own." },
      { q: "Do I own my website, ad accounts and data?", a: "Yes. They’re your business assets, set up in your name." },
      { q: "What do I need to give you to get started?", a: "A conversation about your business and access to what you already have, such as your Google profile, website, ad accounts and customer inquiries. If you don’t have these yet, we’ll help you set them up." },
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
      "Where we think customers or inquiries are slipping",
      "What we’d fix first",
      "What that would involve",
    ],
    fields: {
      name: "Your name",
      whatsapp: "Best way to reach you",
      whatsappHint: "Phone number or email address",
      business: "Business name",
      city: "City and state",
      helpLabel: "What would you like help with?",
      helpOptions: [
        "A new website or store",
        "More customers and inquiries",
        "Better Google and AI visibility",
        "Email, text and automation",
        "Not sure yet",
      ],
    },
    consent:
      "I agree that Bixeltek may contact me by phone, text message or email about this inquiry. Message and data rates may apply, and I can reply STOP to opt out of texts. Bixeltek will use my details only to respond to this inquiry, and I can withdraw my consent at any time by writing to hello@bixeltek.com.",
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // include only if Bixeltek sends marketing messages. Keep it separate, optional and unticked, and record it. Marketing texts need prior express written consent that names the phone number.
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll be in touch soon.",
    privacyLine: "We use your details only to respond to your inquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Add hreflang es-US only when a real Spanish page exists. Confirm Spanish content capability and who writes it before promising Spanish anywhere on the page." },
    { where: "now", note: "Refresh in launch week. 17.9% e-commerce share and 17.1% a year earlier: Census Bureau Quarterly Retail E-Commerce Sales, Q3 2026, released 19 Nov 2026. This is the seasonally adjusted series; the same release gives 17.2% not adjusted, so keep the label consistent. 97% internet and 91% smartphone: Pew NPORS 30 Jan to 18 Jun 2026 (fact sheets of 19 Oct 2026). 65% cards (34% credit and 31% debit, cash 14%): Pew, 30 Sep 2026, analysing the Atlanta Fed 2025 Diary; the Fed's own 11 May 2026 release says cards are two thirds of payments and cash about 1 in 7. 36.2 million small businesses, 99.9%, and 82.3% nonemployer: SBA Advocacy FAQ 2026 (Feb 2026), based on 2022 Census counts, with small meaning fewer than 500 employees." },
    { where: "problems / pillars", note: "Confirm every Build / Grow / Automate line and every problem-card solution: English and Spanish as separately designed versions with native writers, GBP management, Google, Meta, YouTube and TikTok ads, unified inbox tooling for texts and DMs, email and text automation with recorded consent, CRM and booking tools, checkout with Apple Pay, Google Pay and instalments, AI assistants in Spanish and English, WCAG work, the heating and cooling example." },
    { where: "dpdp", note: "Legal review for the whole section. 'About 20 states in effect, four more enacted': IAPP tracker (updated 29 Jun 2026) as reported by secondary sites in Nov 2026. Counts vary between 19 and 20 depending on whether Florida's narrow law is counted: link the IAPP tracker directly and recheck in launch week. The four later states (Alabama, Louisiana, Oklahoma, Vermont) take effect 2027 to 2028: confirm the dates. CCPA: first law Jan 2020, amended Jan 2023; $2,663 per violation and $7,988 if intentional or involving under-16s, adjusted for inflation Jan 2025 and again every odd year, so check for a January 2027 update. State penalties 'often between $5,000 and $20,000' is a summary (Connecticut $5,000 willful, Virginia $7,500, Rhode Island $10,000, Colorado $20,000): verify or remove." },
    { where: "dpdp / local", note: "TCPA: $500 per text and up to $1,500 if willful, no cap (Hunton). Prior express written consent for marketing, 8 a.m. to 9 p.m. recipient time (industry guidance; whether quiet hours apply to consented texts is being litigated). The FCC changed its opt-out and revocation framework in Oct and Nov 2026 (DLA Piper, Mintz): have counsel confirm the current rules and any state mini-TCPA laws (for example Florida, Oklahoma, Maryland and Texas). CAN-SPAM: up to $53,088 per email, opt-out honored within 10 business days, valid postal address, no consent needed for marketing email but an opt-out is required (FTC guide). FTC Consumer Review Rule: effective 13 Oct 2024, up to $53,088 per violation, warning letters 22 Dec 2025 (FTC). The FTC adjusts penalty amounts every January, so check the 2027 figure." },
    { where: "aiSearch", note: "49% use chatbots (33% in 2024), ChatGPT 44%, 42% use chatbots to search for information, 60% read AI summaries in search results, 51% don't use chatbots: Pew Research Center, 'Americans and AI 2026', survey 17 to 23 Feb 2026, published 17 Jun 2026. 'AI-referred traffic to retail sites up 91% on Cyber Monday 2026': Adobe press release, 1 Dec 2026 (note Adobe's Black Friday coverage describes AI referral traffic as roughly doubling, so the figure depends on the day). Confirm the AI visibility check is offered. Re-check that the named tools (ChatGPT, Gemini, Copilot) are still current." },
    { where: "calendar", note: "Ramadan 8 Feb, Eid al-Fitr 9 or 10 Mar and Eid al-Adha 16 or 17 May 2027 are UAE astronomy projections (Khaleej Times). U.S. communities follow local sighting or calculation and dates can differ by a day. Lunar New Year (6 Feb), Valentine's Day, Easter (28 Mar), tax day (15 Apr), Mother's Day (9 May), Memorial Day (31 May), Father's Day (20 Jun), Fourth of July (observed 5 Jul), Labor Day (6 Sep), Halloween, Thanksgiving (25 Nov), Black Friday (26 Nov) and Cyber Monday (29 Nov) were worked out from the calendar, not read from a source: verify against an official 2027 calendar. Diwali dates are left general." },
    { where: "calendar", note: "57.4% mobile share of holiday online spending versus 56.4% in 2025 is an Adobe forecast (Sept 2026) read via Retail TouchPoints. $15.6 billion Cyber Monday (up 9.5%), $13.1 billion Black Friday (up 11.1%) and $7.1 billion Thanksgiving (up 10.4%): Adobe Analytics release of 1 Dec 2026. Record $1.1 billion BNPL on Cyber Monday: Adobe, read via Anadolu. PwC's expected 2% dip in average gift spending to $708 comes from Retail TouchPoints' summary of PwC's Holiday Outlook 2026: check the PwC report. No lead time promises are made." },
    { where: "metros", note: "California 4.34 million, Texas 3.52 million and Florida 3.49 million small businesses, out of 36.2 million: SBA Advocacy 2025 state profiles (30 Jun 2025). The shares 12.0, 9.7 and 9.6 and the 69% outside the three are derived from those counts, so they show businesses and not customers. New York metro 2.6 million: SBA metro profiles, 28 Oct 2025. Rural small business employment share 56.6% against 47.5% in metro areas: SBA Advocacy FAQ 2026, 2022 data." },
    { where: "local", note: "Confirm payment providers (cards, Apple Pay, Google Pay, Klarna, Afterpay, Affirm), carrier setup, WhatsApp and Messenger scope, review policy and native writers. Language figures (74.2 million, 22.9%, Spanish 44.9 million, Chinese 3.8 million, Tagalog 2.0 million, more than half of Spanish speakers in CA, TX and FL): Census ACS via USAFacts and Migration Policy Institute. Check whether the 2025 ACS figures have been finalized and whether the 'more than half in three states' statement is 2024 data." },
    { where: "local", note: "FTC Consumer Review Rule details (bans fake and bought reviews, undisclosed insider reviews, conditioning rewards on sentiment, suppression) are from FTC and law firm summaries: have a lawyer confirm the wording. The FTC fees rule (effective 12 May 2025) covers live-event tickets and short-term lodging only. California's SB 478 (effective 1 Jul 2024) requires all-in pricing with exceptions for taxes and reasonable shipping (Bloomberg Law), and other states are moving the same way: confirm the state list. Wayfair and sales tax collection by online sellers is general knowledge, not read from a source: have an accountant confirm. 'We don't use fake countdowns or invented stock warnings' is our own practice, not a legal claim." },
    { where: "local", note: "5,006 federal ADA Title III suits in the first half of 2026, up 9% on 4,575: Seyfarth Shaw mid-year report. These counts include physical access cases as well as website cases. WCAG 2.1 AA as the benchmark courts and settlements use: Level Access and others. The DOJ's WCAG 2.1 AA rule covers state and local governments only, with a deadline moved to April 2027, so it is not cited on the page. Confirm that we can build to WCAG 2.2 AA." },
    { where: "local", note: "97% internet use, 91% smartphone ownership and 16% smartphone-only: Pew 2026 fact sheets. FTC Endorsement Guides (updated July 2023) for influencer disclosure: confirm current wording. Super Bowl, Cinco de Mayo and Juneteenth are named as seasonal moments only, with no sales claims." },
    { where: "personas", note: "Confirm each starting point. Legal review for health (HIPAA and state health privacy laws may apply to patient data), real estate and trades licensing, and professional services advertising rules. 99.9% small and 82.3% with no employees: SBA Advocacy FAQ 2026 (2022 counts)." },
    { where: "process / standard", note: "Confirm progress updates, monthly report and call, ownership terms, billing in USD with any applicable sales tax shown separately (digital services are taxed differently by state), response time, and which languages the account team can work in." },
    { where: "cities", note: "Confirm each cluster is served and which languages we can actually write in. Sector descriptions are general knowledge and not from a source. The page must not imply offices. Spanish shares by state (about 28% in California and Texas, 23% in Florida, 21% in Nevada, 25% in New Mexico) come from ACS 2024 via USAFacts and are written loosely on the page: check them. The Arizona reference is general knowledge." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "projects", note: "These are real Bixeltek projects for Indian clients (one mentions Razorpay, and some copy uses British spellings). Decide whether to show them on the U.S. page, and replace them with U.S. projects when permissioned ones exist." },
    { where: "finalCta", note: "Fill the privacy contact and response time. Legal review of consent wording against the TCPA, state privacy laws and CAN-SPAM. Publish the privacy notice first. Confirm hello@bixeltek.com is the right address for this market. If you add marketing texts, the consent must be separate, name the phone number and meet TCPA written-consent rules." },
    { where: "proof", note: "Hidden until real, permissioned U.S. case studies exist." },
  ],
};

export default usa;