// data/uk.ts
// Same shape as the updated data/usa.ts and data/canada.ts. Researched 10 and 11 December 2026.
// Every figure carries a source and date in SRC below. Items that could not be traced
// to a source were left out or written without a number, and are listed in `flags`.
// Section pointers use names ("Built for the United Kingdom, below"), not numbers.
// Bracketed placeholders such as [confirm ...] are intentionally left visible.
// Spelling is British English (enquiry, organisation, optimise, centre).
//
// What follows the updated USA format:
// - Country-specific H1 and the "Talk to an expert" hero CTA.
// - `problems.items` are short statements with a single `solution` line (12 cards).
// - `personas` is the "Industries we serve" section: icon, who, start (no `thinking`).
// - `process` uses Discuss, Plan, Build, Grow and automate, Optimise.
//
// Notes for the developer:
// - `metros.cod` is reused as the regional callout (the slot holds one sourced stat).
//   Cash on delivery is not a payment method in the UK, so none is shown.
// - `dpdp` holds the UK data, marketing and consumer-law content (UK GDPR, PECR, the Data
//   (Use and Access) Act 2025, the DMCC Act) under the same key so the section component
//   is reused.
// - `finalCta.fields.whatsapp` is reused for "phone or email", because WhatsApp is not the
//   default business channel for every UK customer. Consider renaming the field to `contact`.
// - This page is for the whole United Kingdom, including Northern Ireland. Ireland (the
//   Republic) is a different market (euro, EU GDPR, Irish language) and should have its own
//   page. Do not describe it here.
// - This page deliberately has no countdowns or scarcity cues.
// - `projects` reuses the real projects from the India page. See the flag before launch.

import type { CountryPageData } from "../types";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";
import omaImg from "@/assets/oma-casestudy.png";
import cloudUpskillImg from "@/assets/cloudupskill-casestudy.png";

const SRC = {
  onsRetail: {
    label: "Office for National Statistics, Retail sales, Great Britain: October 2026, released 20 November 2026",
    url: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/october2026",
  },
  ukFinance: {
    label: "UK Finance, UK Payment Markets 2026 (summary, August 2026, covering 2025)",
    url: "https://www.ukfinance.org.uk/system/files/2026-08/PaymentMarketsReport_2026Summary.pdf",
  },
  bpe: {
    label: "Department for Business and Trade, Business population estimates for the UK and regions 2026, published 5 November 2026",
    url: "https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release",
  },
  ofcomAi: {
    label: "Ofcom, eight in 10 UK children now using AI chatbots vs two thirds of adults (survey August to September 2026), 24 November 2026",
    url: "https://www.ofcom.org.uk/online-safety/protecting-children/eight-in-10-uk-children-now-using-ai-chatbots-vs.-two-thirds-of-adults",
  },
  adobeCyber: {
    label: "Adobe Analytics, UK Cyber Weekend 2026 (27 to 30 November), as reported by Retail Times, 2 December 2026",
    url: "https://retailtimes.co.uk/adobe-uk-shoppers-spent-a-record-4-12bn-online-across-the-four-days-of-cyber-weekend/",
  },
  duaa: {
    label: "CMS, UK data protection: what has changed, what is next (Data (Use and Access) Act 2025 commencement)",
    url: "https://cms.law/en/gbr/legal-updates/uk-data-protection-what-s-changed-what-s-next",
  },
  dmcc: {
    label: "CMS, No more faux five-stars: the DMCC Act bans fake reviews (in force 6 April 2025)",
    url: "https://cms.law/en/gbr/legal-updates/no-more-faux-five-stars-the-dmcc-act-bans-fake-reviews",
  },
  whichFees: {
    label: "Which?, Fake reviews and sneaky fees banned under new law",
    url: "https://www.which.co.uk/news/article/fake-reviews-and-sneaky-fees-banned-under-new-law-campaigned-for-by-which-aLzVp4g0S76D",
  },
  vat: {
    label: "GOV.UK, VAT thresholds (registration above £90,000 of taxable turnover; page updated 30 September 2026)",
    url: "https://www.gov.uk/how-vat-works/vat-thresholds",
  },
  accessibility: {
    label: "Taylor Wessing, The UK's regulatory approach to accessibility (Equality Act 2010 and the European Accessibility Act)",
    url: "https://www.taylorwessing.com/en/interface/2025/accessibility/the-uks-regulatory-approach-to-accessibility",
  },
  welsh: {
    label: "Welsh Government, Welsh language data from the Annual Population Survey, April 2025 to March 2026",
    url: "https://gov.wales/welsh-language-data-annual-population-survey-april-2025-march-2026-html",
  },
  bankHolidays: {
    label: "LBC, UK bank holidays 2027 (checked against the calendar; the page's 'Early May' date is a typo for 3 May)",
    url: "https://www.lbc.co.uk/article/uk-bank-holidays-2027-dates-5HjdnrX_2/",
  },
  ramadan: {
    label: "Khaleej Times, citing the UAE Astronomy Centre, 2026",
    url: "https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates",
  },
};

const uk: CountryPageData = {
  slug: "uk",
  country: "United Kingdom",

  seo: {
    title: "Bixeltek UK | Websites, Digital Marketing & Automation",
    description:
      "We build your website or online store, bring in the right customers and automate follow-up. Apple Pay, UK GDPR and PECR covered. Talk to Bixeltek.",
    canonical: "https://bixeltek.com/uk",
    locale: "en_GB",
    hreflang: "en-GB",
    keywords: [
      "digital marketing agency UK",
      "website development UK",
      "ecommerce website development UK",
      "marketing automation UK",
      "local SEO UK",
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "UK", href: "/uk" },
    ],
    schema: { name: "Bixeltek", areaServed: "United Kingdom", slogan: "Build. Grow. Automate." },
    faqSchema: false,
  },

  /* 1 · HERO */
  hero: {
    eyebrow: "BIXELTEK | UNITED KINGDOM",
    h1: "Let's transform your business into one that's found and chosen.",
    highlight: "found and chosen.",
    lead:
      "We help you build a website or online store your customers trust, bring in people who are already looking for what you sell, and automate the follow-up that usually slips between inboxes, texts and spreadsheets.",
    body: [
      "Growth problems are connected. A good website with no visitors goes nowhere. Visitors without a quick reply go cold. Automation built on a weak foundation only makes the mess run faster. That is why we handle technology, marketing and automation together, in one plan built around your business.",
      "Whether you run a shop in Leeds, a clinic in Bristol or a building firm in Glasgow, tell us where you are today. We will show you what we would fix first.",
    ],
    tagline: ["Build.", "Grow.", "Automate."],
    cta: { label: "Talk to an expert", source: "uk-hero", href: "#start" },
    secondary: { label: "See where businesses leak", href: "#problems" },
    visual: {
      payment: { label: "Payment received", amount: "GBP 149", from: "via Apple Pay on your store" },
      chat: { name: "New enquiry", greetings: ["Hello", "Hiya", "Hi"], reply: "Hi! Do you have this in a medium?" },
      search: { query: "dentist near me", result: "Your clinic", meta: "Open now · Directions · Call" },
      reminder: { title: "Follow-up sent", text: "Reminder: your appointment is tomorrow at 5pm" },
      note: "",
    },
  },

  /* 2 · THE UNITED KINGDOM RIGHT NOW */
  now: {
    eyebrow: "The United Kingdom, right now",
    h2: "British customers are online. Its businesses are competing in a digital-first market.",
    highlight: "Its businesses are competing in a digital-first market.",
    stats: [
      { value: 29.2, suffix: "%", caption: "of retail sales in Great Britain were made online in October 2026, according to the ONS.", source: SRC.onsRetail },
      { value: 80, suffix: "%", caption: "of UK adults, about 45.9 million people, bought goods or services online in 2025.", source: SRC.ukFinance },
      { value: 64, suffix: "%", caption: "of all UK payments in 2025 were made by debit or credit card, and cash made up 8%.", source: SRC.ukFinance },
      { value: 5.6, suffix: "", unit: "million", caption: "private sector businesses in the UK at the start of 2026, 99.2% of them small, so your customer has plenty of choice.", source: SRC.bpe },
    ],
    body:
      "These numbers describe the market you already sell into. Nearly three in ten pounds of retail spending is spent online, most payments are by card, and most adults have bought something online. There is also no shortage of competitors. The useful question is how well your business is set up for that. The next sections show where gaps tend to appear.",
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
        quote: "Customers like you, but can't quickly see why they should trust you?",
        icon: "shield",
        tone: "rose",
        solution:
          "We put genuine reviews, real photos, clear prices and plain terms where customers look first, so trust builds before they pick up the phone.",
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
    cta: { label: "Tell us about your business", source: "uk-problems", href: "#start" },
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
          "Extra languages, such as Welsh, designed separately where your customers use them",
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
      label: "For example, a plumbing and heating company",
      steps: [
        { stage: "Build", text: "creates service and area pages with a simple quote request form and photos of past work." },
        { stage: "Grow", text: "brings in homeowners searching for a boiler repair or installation in your town, through local search and well-aimed ads." },
        { stage: "Automate", text: "confirms each request by text, books the visit, sends a reminder and asks for a review once the job is finished." },
      ],
    },
  },

  /* 5 · DATA, MARKETING AND CONSUMER RULES (key kept as `dpdp` so the section component is reused) */
  dpdp: {
    eyebrow: "Your customers’ data and messages",
    h2: "What UK data, marketing and consumer rules mean for your business.",
    body: [
      "In the UK, three sets of rules shape how you collect data, contact customers and describe your prices. UK GDPR and the Data Protection Act 2018 cover how you handle personal data. The Privacy and Electronic Communications Regulations (PECR) cover marketing emails, texts, calls and cookies. And the Digital Markets, Competition and Consumers Act (DMCC) covers fake reviews and misleading pricing. The Data (Use and Access) Act 2025 has recently changed parts of the first two. The same rules apply across England, Scotland, Wales and Northern Ireland. Your legal adviser can tell you exactly how they apply to you.",
      "Clear consent and tidy records are good practice, and they save you trouble when rules change, which they have done twice in the last two years.",
    ],
    phasesIntro: "The rules have moved recently, and they are still settling.",
    phases: [
      { date: "6 Apr 2025", iso: "2025-04-06", title: "New consumer rules begin", text: "The DMCC Act’s ban on fake and misleading reviews came into force, alongside its rules on hidden fees, and the CMA can now fine businesses directly." },
      { date: "5 Feb 2026", iso: "2026-02-05", title: "Main data law changes take effect", text: "Most of the Data (Use and Access) Act 2025 began, including new cookie exemptions and PECR fines raised to the level of UK GDPR fines." },
      { date: "19 Jun 2026", iso: "2026-06-19", title: "Complaints handling duty begins", text: "Organisations must give people a way to complain to them about their data, acknowledge the complaint within 30 days and deal with it without undue delay." },
    ],
    penaltiesIntro: "On penalties, the rules allow",
    penalties: [
      { amount: "Up to £17.5 million or 4% of worldwide turnover", text: "for serious breaches of UK GDPR, and now also for PECR breaches such as marketing messages sent without consent or cookies set without a valid choice. The higher figure applies" },
      { amount: "Up to 10% of worldwide turnover", text: "in fines the CMA can impose directly for breaching consumer law, including fake reviews and misleading pricing" },
    ],
    penaltyNote: "These are upper limits, and what actually applies depends on the facts and the size of the business. Rules and guidance continue to change, so check the current position with your legal adviser.",
    helpTitle: "What we can help you set up",
    help: [
      "Clear privacy notices and consent on every form, booking tool and sign-up",
      "Marketing consent for email and text kept separate, recorded against each person, with a working unsubscribe or STOP option",
      "Cookie and tracking choices that are genuine, using the new exemptions for basic statistics only where they properly apply",
      "A simple way for people to raise a data complaint with you, with an owner and a reply within 30 days",
      "Knowing where customer data is stored and who can see it",
      "A simple breach response checklist your team can follow",
      "A short, plain language review of where your customer data is stored today",
    ],
    disclaimer: "We build the systems. Interpreting the law is for your legal adviser, and we’re happy to work with them.",
    cta: { label: "Review my customer data", source: "uk-privacy", href: "#start" },
  },

  /* 6 · AI SEARCH */
  aiSearch: {
    eyebrow: "How people find you now",
    h2: "Your next customer might ask an AI before they call you.",
    body: [
      "People still use Google to find businesses. But more of them are also asking ChatGPT, Gemini, Copilot and other AI tools for recommendations, comparisons and answers. Ofcom’s research, published in November 2026, found that 64% of UK adults had used an AI chatbot in the previous six months.",
      "When someone asks for the best dentist in Bristol, a reliable electrician in Leeds or a good accountant in Glasgow, the answer may introduce them to a handful of businesses.",
      "Does your business have the information these platforms need to understand, trust and accurately represent what you offer?",
      "Don’t overcorrect. More than a third of adults still haven’t used a chatbot, so Google, reviews and word of mouth still matter. But AI is already sending shoppers to stores: Adobe found that the share of UK retail visits coming from generative AI sources was 221% higher than a year earlier across Cyber Weekend 2026. Being easy to find in both places is the safest plan.",
    ],
    testTitle: "See what AI says about your business.",
    steps: [
      "Open ChatGPT, Gemini, Copilot or another AI assistant.",
      "Ask something your potential customers might ask, such as 'Best Google Ads agency in London.' Try a few versions, because the answers can differ.",
      "Check whether your business appears. Review the information, services and details the AI associates with your business.",
    ],
    whatWeDo:
      "We help make your business easier to discover and understand across search engines and AI-powered discovery platforms. We build clear service and location pages, organise content around customer questions, keep your business name and details consistent everywhere you are listed, strengthen relevant online references and structure website information so search engines and AI systems can interpret your business more accurately.",
    mock: {
      prompt: "Best Google Ads agency in London",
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
      source: "uk-ai-search",
      href: "#start",
    },
  },

  /* 7 · CALENDAR */
  calendar: {
    eyebrow: "Seasonal selling",
    h2: "Be ready before the season starts.",
    intro:
      "Burns Night, Valentine’s Day, Mothering Sunday, Easter, the May bank holidays, Father’s Day, the summer holidays, back to school, Halloween, Bonfire Night, Black Friday, Cyber Monday and Christmas each shape what your customers look for and when they shop. So do Lunar New Year, Ramadan and Eid, St Patrick’s Day, St Andrew’s Day and Diwali for the communities that celebrate them, and local rhythms such as the Self Assessment deadline, the end of the tax year and wedding season. The businesses that prepare early are better placed when customers start asking. Many of these dates move from year to year, so the plan needs checking every year.",
    scope: {
      label: "Key dates for 2027",
      text: "Burns Night is 25 January, Lunar New Year 6 February and Valentine’s Day 14 February. Ramadan is expected to begin around 8 February, Eid al-Fitr around 9 or 10 March and Eid al-Adha on 16 or 17 May, depending on moon sighting. Mothering Sunday is 7 March and St Patrick’s Day 17 March. Easter Sunday is 28 March, with Good Friday on 26 March and Easter Monday on 29 March. The tax year ends on 5 April. The early May bank holiday is 3 May and the spring bank holiday 31 May. Father’s Day is 20 June. The summer bank holiday is 2 August in Scotland and 30 August in England, Wales and Northern Ireland. Halloween is 31 October, Bonfire Night 5 November, Black Friday 26 November and Cyber Monday 29 November. Christmas Day and Boxing Day fall on a weekend, so the bank holidays move to 27 and 28 December. Diwali falls in October or November.",
      source: SRC.bankHolidays,
    },
    insights: [
      {
        value: 62.0,
        suffix: "%",
        label: "of UK online spending over Cyber Weekend 2026 was on mobile devices, £2.55 billion of the total (Adobe Analytics, 2 December 2026)",
        visual: "basket",
        meaningTitle: "Check your pages on a phone first",
        meaning: "Most seasonal shoppers will meet you on a phone. Make sure your offer, price and checkout work in one hand, with Apple Pay or Google Pay ready.",
      },
      {
        value: 4.12,
        suffix: " billion",
        label: "pounds were spent online in the UK over the four days of Cyber Weekend 2026, a record and up 8.6% on 2025. Black Friday alone reached £1.27 billion (Adobe Analytics, 2 December 2026)",
        visual: "growth",
        meaningTitle: "Peaks start before the day itself",
        meaning: "Deals now run across a whole weekend and well beyond it. November online spending was up 13.9%. Plan offers, stock and delivery cut-offs for the whole month, and make sure every advertised price is one customers can actually pay.",
      },
    ],
    caveat: "This depends on what you sell. A retailer’s peak looks different from a plumber’s or an accountant’s, and some businesses are busiest in spring and summer.",
    planTitle: "How we plan a season",
    plan: [
      { phase: "Before", title: "Choose your moments.", text: "We look at your past sales and enquiries and pick the two or three seasons worth planning for." },
      { phase: "Before", title: "Prepare the foundation.", text: "Pages, offers, stock information and follow-up messages are ready and tested ahead of time." },
      { phase: "During", title: "Run the campaign.", text: "Ads, content and replies go live, with someone watching enquiries as they arrive." },
      { phase: "After", title: "Follow up and learn.", text: "We follow up with people who showed interest, then report what worked so the next season starts from facts." },
    ],
    note: "Dates vary by year, and not every season matters to every business. Tell us what you sell and where your customers are, and we’ll pick the moments that matter to you.",
    cta: { label: "Plan my next season", source: "uk-calendar", href: "#start" },
  },

  /* 8 · BEYOND LONDON AND THE SOUTH EAST */
  metros: {
    eyebrow: "Beyond London",
    h2: "Your next customers may not be where you’re looking.",
    tiers: [
      { label: "London", value: 18.1, tone: "violet" },
      { label: "South East", value: 15.5, tone: "blue" },
      { label: "Scotland", value: 6.4, tone: "peach" },
    ],
    cod: {
      value: 66,
      label: "of private sector businesses are outside London and the South East",
      body: "At the start of 2026 London had 1.01 million private sector businesses and the South East 864,000, out of 5.6 million in the UK. Scotland had 359,000, Wales 196,000 and Northern Ireland 129,000. The North East had the fewest of the English regions, at 163,000. These are counts of businesses, so they show where businesses are, not where every customer lives.",
      source: SRC.bpe,
    },
    approach:
      "We don’t assume that a business in Norwich buys, searches or pays like one in Newcastle. Customers in Cardiff, Cornwall and Cumbria all search for what is close to them, and many small towns have only a few strong local names. We look at your own orders, enquiries and Google data to see where your customers really are, then plan around what we find. Built for the United Kingdom, next, explains how payments, language, data rules and pricing rules shape that plan.",
    cta: { label: "Help me reach beyond my city", source: "uk-regions", href: "#start" },
  },

  /* 9 · BUILT FOR THE UNITED KINGDOM */
  local: {
    eyebrow: "Built for the United Kingdom",
    h2: "Built around how your customers buy in the UK.",
    intro: "A plan copied from somewhere else misses what makes this market different. Here is what we account for, and how.",
    leftLabel: "In the United Kingdom...",
    rightLabel: "So we...",
    rows: [
      { icon: "wallet", inCountry: "Cards lead, contactless is everyday, and wallets and bank transfers are growing.", soWe: "Debit cards were 54% of all UK payments in 2025, contactless made up 39% of all payments, and about 37.6 million people were registered for a mobile wallet. Faster Payments, the account-to-account system, was the second most used method after debit cards. We set up cards, Apple Pay and Google Pay, add pay by bank or buy now, pay later options such as Klarna, Clearpay or PayPal only where your margins and customers suit them, and keep checkout short on a phone. In-person and invoice options stay in view for local businesses." },
      { icon: "truck", inCountry: "Delivery cost, delivery speed and easy returns decide whether people finish an order.", soWe: "We show delivery cost, delivery estimates and your returns policy before checkout, set up tracked delivery with order updates by email or text, and make returns easy to find. Online buyers usually have a legal right to cancel and return within a set period, so we write your policy to match. We set free-delivery thresholds and cut-offs with your margins in mind, and we check rates for Scotland, Northern Ireland and island postcodes, which some couriers charge more for." },
      { icon: "message", inCountry: "Email, text and phone marketing each have their own rules.", soWe: "Under PECR, marketing emails and texts to individuals generally need clear consent, or must fit a narrow exception for existing customers, and every message needs a simple way to opt out. Calls to numbers on the Telephone Preference Service register need extra care. We keep consent recorded against each person and separate for each channel. We choose channels from your own enquiries: phone, text, email, Instagram, Facebook Messenger, Google Business messages, web chat and, where your customers use it, WhatsApp." },
      { icon: "languages", inCountry: "English is the default, and Welsh is part of everyday business in Wales.", soWe: "27.3% of people in Wales aged three and over, about 843,700 people, said they could speak Welsh in the year to March 2026. We choose languages from your customers, not from a checklist: Welsh where you serve Welsh-speaking communities, and other community languages where your area calls for them. We design each version separately instead of translating one into the other, and have a fluent writer review it." },
      { icon: "shield", inCountry: "Reviews drive trust, and the law now polices them.", soWe: "We put proof near the top: real photos, genuine reviews, clear terms and honest pricing. Since 6 April 2025 the DMCC Act has banned fake reviews, reviews that hide an incentive, and the selective showing of only the good ones, and the CMA can fine businesses up to 10% of worldwide turnover. So we never write or buy reviews, and we ask every customer for a review in the same way, whatever they think." },
      { icon: "receipt", inCountry: "Prices must be honest, and VAT works in a particular way.", soWe: "The DMCC Act also bans hidden or drip-fed fees, so the price a customer sees must include the fees they will have to pay. For every client, we show mandatory fees up front, and we don’t use fake countdown timers or invented stock warnings. Prices shown to consumers normally include VAT. VAT registration is required once taxable turnover goes above £90,000, and we set up your store to show and charge VAT correctly once you are registered. Your accountant confirms registration and rates." },
      { icon: "scale", inCountry: "Websites have to be usable by disabled people, and you may have a duty to make adjustments.", soWe: "The Equality Act 2010 requires service providers to make reasonable adjustments for disabled people, online as well as offline. It doesn’t name a technical standard for private websites, and what counts as reasonable depends on your size and resources. We design for keyboard access, readable contrast, text alternatives for images and clear forms on every site, and we aim for WCAG 2.2 AA. If you sell to customers in the EU, the European Accessibility Act may also apply. We can’t promise a site is immune from a claim, and your legal adviser confirms what applies to you." },
      { icon: "smartphone", inCountry: "Almost everyone is online on a phone, and phones lead at the biggest shopping moments.", soWe: "62.0% of UK online spending over Cyber Weekend 2026 was on mobile, and 58% of UK adults regularly use mobile contactless payments. So we design phones first: fast, light pages, one tap calling and directions, and wallets at checkout. We test on a range of phones and connections, not only the newest ones." },
      { icon: "megaphone", inCountry: "Endorsements and paid partnerships must be clearly disclosed.", soWe: "If we work with influencers or creators on your campaigns, we make sure every paid or gifted post is clearly labelled as an ad, in line with the advertising rules and the CMA’s guidance, and we label our own ads clearly." },
      { icon: "calendar", inCountry: "Your selling seasons follow the national calendar, the bank holidays and where you operate.", soWe: "We plan around Valentine’s Day, Mothering Sunday, Easter, the May bank holidays, Father’s Day, the summer holidays, back to school, Halloween, Bonfire Night, Black Friday, Cyber Monday and Christmas, and around Lunar New Year, Ramadan and Eid, Burns Night, St Patrick’s Day, St Andrew’s Day and Diwali where your customers celebrate them. Bank holidays also differ between Scotland, England, Wales and Northern Ireland, so we check them against where you trade. If your trade follows the tax year or the weather, we plan around that, using your own sales history." },
    ],
  },

  /* 10 · INDUSTRIES WE SERVE */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Digital solutions for the businesses we work with.",
    intro:
      "From local businesses and online brands to professional services and manufacturers, we help British businesses attract customers, improve operations and build better digital experiences.",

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
        who: "Training centres, tutors and independent schools",
        start: "Promote programmes, generate student enquiries and simplify registrations.",
      },
      {
        icon: "building-2",
        who: "Trades, construction and property",
        start: "Showcase your work, generate quote requests and organise site visits and viewings.",
      },
      {
        icon: "map-pin",
        who: "Tourism, hotels, attractions and event businesses",
        start: "Reach more visitors, showcase experiences and simplify bookings and reservations.",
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
        who: "Accountants, solicitors and consultants",
        start: "Communicate your expertise, build professional credibility and attract relevant clients.",
      },
    ],

    footnote: {
      stat: "99.2%",
      text: "Small businesses make up 99.2% of UK private sector businesses, and 74% of them have no employees at all.",
      source: SRC.bpe,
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
      { title: "Plan", text: "You get a plan you can read in one sitting: what we’ll do, in what order, what it will cost, and how we’ll know it’s working.", get: "A written plan and quote in pounds sterling, with VAT shown separately where it applies." },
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
        title: "Built around British customers.",
        description:
          "From cards, Apple Pay and pay by bank to accessible design, honest all-in pricing and the consent rules for email, text and cookies, we account for how your customers discover, evaluate and buy, and for the rules you have to follow.",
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

  /* 13 · REAL PROJECTS (real Bixeltek work, not UK projects. See flags.) */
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
      { title: "Pounds, clearly.", description: "Quotes in pounds sterling, with VAT shown separately where it applies. Third party costs such as ad spend, domains, hosting and messaging charges are listed separately and you know what they are before you commit." },
      { title: "A named person to talk to.", description: "You know who is working on your project and how to reach them directly." },
      { title: "No empty promises.", description: "We won’t guarantee rankings or revenue. Nobody can, and we’d rather tell you that now." },
    ],
  },

  /* 15 · PROOF (hidden until real, permissioned UK case studies exist) */
  proof: { enabled: false },

  /* 16 · CITIES */
  cities: {
    eyebrow: "Wherever you are in the United Kingdom",
    h2: "Your region has its own rhythm. We learn it.",
    intro: "Your town, your customers and your trade shape how you sell. We start by looking at yours.",
    clusters: [
      { region: "London", cities: ["Central London", "Croydon", "Stratford", "Richmond"], languages: ["English", "Community languages"], text: "London has 1.01 million private sector businesses, the most of any region, and a very crowded, very diverse market. We focus on local search by borough, clear service pages, fast follow-up and, where your customers use them, community languages." },
      { region: "South East and East of England", cities: ["Brighton", "Reading", "Oxford", "Cambridge", "Norwich"], languages: ["English"], text: "The South East has 864,000 businesses. Professional services, technology, trades, health care and retail serve towns and commuter areas. We focus on local search, lead capture and quotes for service businesses, and quick follow-up on every enquiry." },
      { region: "South West", cities: ["Bristol", "Exeter", "Plymouth", "Bath", "Truro"], languages: ["English"], text: "Tourism, hospitality, trades, food producers and independent retail, often with strong seasonal swings. We focus on booking, local search and seasonal planning, with clear delivery information for makers who sell online." },
      { region: "Midlands", cities: ["Birmingham", "Leicester", "Nottingham", "Coventry", "Derby"], languages: ["English", "Community languages"], text: "Manufacturing, logistics, trades, retail and a wide mix of communities. We focus on quote enquiries for suppliers, local search for consumer businesses and, where your customers use them, community languages." },
      { region: "North West", cities: ["Manchester", "Liverpool", "Preston", "Chester"], languages: ["English", "Community languages"], text: "Retail, creative and digital firms, health care, trades and hospitality across large cities and smaller towns. We focus on local search, organised enquiry handling and clear booking." },
      { region: "Yorkshire and the North East", cities: ["Leeds", "Sheffield", "Newcastle", "York", "Hull"], languages: ["English"], text: "Manufacturing, professional services, trades, retail and tourism. The North East has 163,000 businesses, the fewest of the English regions, which can make a strong local presence easier to build. We focus on Google visibility, clear service pages and simple ways to call or book." },
      { region: "Scotland", cities: ["Glasgow", "Edinburgh", "Aberdeen", "Dundee", "Inverness"], languages: ["English"], text: "Scotland has 359,000 private sector businesses. Energy, tourism, food and drink, professional services and trades serve both cities and remote areas. We focus on local search, delivery information that covers the Highlands and islands, and seasonal planning. Scottish bank holidays differ, and we plan around them." },
      { region: "Wales", cities: ["Cardiff", "Swansea", "Newport", "Wrexham", "Bangor"], languages: ["English", "Welsh"], text: "Wales has 196,000 private sector businesses, and 27.3% of people aged three and over can speak Welsh. Tourism, food, trades and local services all compete for attention. We focus on local search and, where your customers use it, a properly written Welsh version of your site." },
      { region: "Northern Ireland", cities: ["Belfast", "Derry", "Lisburn", "Newry"], languages: ["English"], text: "Northern Ireland has 129,000 private sector businesses, and trades in sterling under UK rules. We focus on local search, clear delivery details and bookings, and we plan around its own bank holidays, such as St Patrick’s Day and the Twelfth. If you also sell across the border in Ireland, tell us, because that is a separate market with different rules." },
    ],
    note: "These are markets we plan for, not office locations.",
  },

  /* 17 · FAQ */
  faq: {
    h2: "Still Got Questions?",
    items: [
      { q: "Is my business too small for this?", a: "Not necessarily. 99.2% of UK private sector businesses are small, and 74% have no employees at all. Many projects start with one clear problem and a modest budget, such as an inbox nobody owns or a missing Google profile. We’ll tell you honestly what is worth doing first, and what can wait." },
      { q: "Can you build in more than one language, such as Welsh?", a: "Yes, where it fits. We design each language version separately, with a fluent writer rather than a straight translation, and we carry it through forms, checkout and consent banners. We’ll agree the languages with you, based on your customers. Built for the United Kingdom, above, explains how." },
      { q: "Where is your team, and how will we work together?", a: "We schedule regular check-in windows that overlap your local business hours and assign a dedicated project lead you can reach directly." },
      { q: "Can you set up Apple Pay, Google Pay and buy now, pay later?", a: "Yes. We set up the payment methods your customers use, such as cards, Apple Pay and Google Pay, plus pay by bank and instalment options such as Klarna, Clearpay or PayPal where they suit your margins. Which provider suits you depends on your volumes, products and fees, and we’ll explain the options." },
      { q: "Can you help with data protection and marketing rules?", a: "We build consent, notices and secure data handling into your website, forms, email and text flows and systems, including the cookie choices and opt-outs that UK GDPR and PECR expect. We’re not a law firm, so we work alongside your legal adviser on how the rules apply to you. The data section above explains the landscape." },
      { q: "Will my website be accessible?", a: "We design for keyboard access, readable contrast, image text alternatives and clear forms on every site, and we aim for WCAG 2.2 AA. The Equality Act 2010 expects reasonable adjustments for disabled customers, though it doesn’t name a technical standard for private websites. No site can be guaranteed immune from a claim, and your legal adviser confirms what applies to you." },
      { q: "Can you set up VAT on my store?", a: "Yes. Once you’re VAT registered, we configure your store to show prices including VAT to consumers and to produce correct VAT invoices. Registration is required once your taxable turnover goes above £90,000, and your accountant confirms registration and rates." },
      { q: "Do you only work with businesses in London or one region?", a: "No. We work with businesses across the UK, from London to small towns and from Cornwall to the Highlands. Beyond London, above, explains how we plan for them." },
      { q: "How soon will I see results?", a: "Some things move in days: a corrected Google profile, a faster page, an automatic reply to new enquiries. Others, like search rankings, take months. We tell you which is which before we start." },
      { q: "How much does it cost?", a: "It depends on what you need, and we won’t guess before we’ve listened. After our first conversation you get a clear quote in pounds sterling, with VAT shown separately where it applies and third party costs listed on their own." },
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
      whatsapp: "Best way to reach you",
      whatsappHint: "Phone number or email address",
      business: "Business name",
      city: "Town or city",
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
      "I agree that Bixeltek may contact me by phone, text message or email about this enquiry. Message and data rates may apply, and I can reply STOP to opt out of texts. Bixeltek will use my details only to respond to this enquiry, and I can withdraw my consent at any time by writing to hello@bixeltek.com.",
    // marketingConsent: "I’d also like occasional updates from Bixeltek.", // include only if Bixeltek sends marketing messages. Keep it separate, optional and unticked, and record it. PECR requires clear consent for marketing emails and texts.
    privacyHref: "/privacy-policy",
    submit: "Send my details",
    success: "Thank you. We’ll be in touch soon.",
    privacyLine: "We use your details only to respond to your enquiry. You can read how we handle your data in our privacy notice.",
  },

  /* Items to verify before launch. Logged to the console in development. */
  flags: [
    { where: "seo", note: "Confirm the /uk URL and en-GB hreflang. The page covers the whole United Kingdom, including Northern Ireland. Ireland (the Republic) needs its own page, because the currency, data law (EU GDPR) and languages differ. Confirm Welsh content capability and who writes it before promising Welsh anywhere on the page." },
    { where: "now", note: "Refresh in launch week. 29.2% online share in October 2026 (29.1% in September): ONS Retail sales, Great Britain, released 20 Nov 2026. The ONS figure covers Great Britain, not Northern Ireland, so the caption says Great Britain. The figure is the share of total retail sales, and the ONS revises it, so recheck the latest bulletin. 80% (45.9 million adults) bought online, 64% of payments by card (debit 54%, credit card payments 5.3 billion), cash 8%: UK Finance Payment Markets 2026 summary (covering 2025). The 64% is UK Finance's own 'card payments overall' figure. 5.6 million private sector businesses, 99.2% small (0 to 49 employees; page says 99.15%) and 74% with no employees: DBT Business Population Estimates 2026, published 5 Nov 2026. No Ofcom or ONS figure for internet use or smartphone ownership could be read, so none is shown: add one from the Ofcom Technology Tracker 2026 or ONS if wanted." },
    { where: "problems / pillars", note: "Confirm every Build / Grow / Automate line and every problem-card solution: extra language versions (Welsh and others) written by fluent writers, GBP management, Google, Meta, YouTube and TikTok ads, unified inbox tooling for texts and DMs, email and text automation with recorded consent, CRM and booking tools, checkout with Apple Pay, Google Pay and pay by bank, AI assistants with human handover, WCAG work, the plumbing and heating example." },
    { where: "dpdp", note: "Legal review for the whole section. Dates and fines: DUAA main provisions commenced 5 Feb 2026 including new cookie exemptions and PECR fines raised to UK GDPR levels (£17.5m or 4%), and the complaints duty from 19 Jun 2026 with acknowledgement in 30 days (CMS, read 10 Dec 2026). DMCC consumer provisions in force 6 Apr 2025, CMA direct fines up to 10% of global turnover (CMS). The page says hidden or 'drip' fees are banned by the DMCC Act: this is from Which? and general knowledge, not read in full from the Act, so have a lawyer confirm the wording. UK GDPR and the Data Protection Act 2018 and PECR are named from general knowledge. 'The same rules apply across the four nations': confirm. 'Changed twice in two years' is our summary of the 2025 and 2026 dates." },
    { where: "dpdp / local", note: "PECR consent wording in `local` (consent or a narrow existing-customer exception, opt-out on every message, TPS register for calls) is general knowledge: have counsel confirm and decide how much detail to keep. The new cookie exemption for statistics is narrow and does not cover third-party analytics that link data to other information (CMS): confirm how analytics is set up on client sites before promising cookie-light tracking." },
    { where: "aiSearch", note: "64% of adults used an AI chatbot in the last six months: Ofcom, 24 Nov 2026 (survey 2,081 adults, August to September 2026). The page's 'more than a third haven't used' is derived (100 minus 64). Ofcom's April 2026 report gives 54% of adults using AI tools (fieldwork Sep to Nov 2025), a different measure, so do not mix them. 221% rise in the share of UK retail visits from generative AI sources over Cyber Weekend 2026: Adobe via Retail Times, 2 Dec 2026. Confirm the AI visibility check is offered. Re-check that ChatGPT, Gemini and Copilot are still the right names." },
    { where: "calendar", note: "Ramadan 8 Feb, Eid al-Fitr 9 or 10 Mar and Eid al-Adha 16 or 17 May 2027 are UAE astronomy projections (Khaleej Times). UK communities follow local sighting or calculation and dates can differ by a day. Bank holidays come from an LBC list, checked against the calendar: its 'Early May' date is a typo for Monday 3 May. The 2027 Easter (28 Mar, Good Friday 26 Mar, Easter Monday 29 Mar, none in Scotland for Easter Monday), Mothering Sunday (7 Mar), Father's Day (20 Jun), Black Friday (26 Nov), Cyber Monday (29 Nov), Burns Night, Bonfire Night and tax year end were worked out from the calendar, not read from a source: verify against gov.uk bank holidays and an official 2027 calendar. Scotland's summer bank holiday 2 Aug and St Andrew's Day (30 Nov) are from the LBC list. Diwali dates are left general." },
    { where: "calendar", note: "£4.12 billion Cyber Weekend (27 to 30 Nov), up 8.6%; Black Friday £1.27 billion, up 9.1%; Cyber Monday £1.05 billion; November online total £15.45 billion, up 13.9%; mobile £2.55 billion, 62.0% of digital spend: Adobe Analytics via Retail Times, 2 Dec 2026. These are Adobe's figures for online sales and are not the whole market. No lead time promises are made." },
    { where: "metros", note: "London 1.01 million, South East 864,000, Scotland 359,000, Wales 196,000, Northern Ireland 129,000, North East 163,000, out of 5.6 million (5,586,835): DBT Business Population Estimates 2026. The shares 18.1, 15.5 and 6.4 and the 66% outside London and the South East are derived from those counts, so they show businesses and not customers. Counts for the other English regions were not on the page read." },
    { where: "local", note: "Payments: debit 54%, contactless 39% of all payments, 37.6 million registered for a mobile wallet, Faster Payments second most used, 58% regular mobile contactless users, all from UK Finance Payment Markets 2026 summary. Confirm payment providers (cards, Apple Pay, Google Pay, pay by bank, Klarna, Clearpay, PayPal), carrier setup, WhatsApp and Messenger scope, review policy and fluent writers. Buy now, pay later regulation is not mentioned: check the current FCA position before adding a claim. The 'legal right to cancel and return' wording (Consumer Contracts Regulations 14 days) is general knowledge: confirm and add the period if wanted." },
    { where: "local", note: "Welsh: 27.3% of people aged 3 and over, about 843,700, could speak Welsh in the year to March 2026 (Annual Population Survey, Welsh Government). Welsh Language Standards apply to public bodies, not generally to private businesses: this is general knowledge, not on the page, so confirm before saying anything about obligations. Other community languages are named with no figures, because no sourced UK figure was read." },
    { where: "local", note: "DMCC review wording is from CMS (fake reviews, incentivised reviews that hide the incentive, selective publication, fines up to 10% of global turnover). Hidden-fee wording: see dpdp flag. VAT registration above £90,000 taxable turnover (GOV.UK, page updated 30 Sep 2026). 'Prices shown to consumers normally include VAT' is general knowledge: confirm. Accessibility: Equality Act 2010 section 20 reasonable adjustments, no named technical standard for private sites; EAA applies to businesses offering services to EU consumers (Taylor Wessing). Microenterprise exemptions under the EAA are not stated: confirm before advising. WCAG 2.2 AA is our own target: confirm we can build to it." },
    { where: "local", note: "Influencer and ad labelling (ASA CAP Code and CMA guidance) are named from general knowledge: confirm. Delivery surcharges for Scotland, Northern Ireland and islands: general knowledge, confirm with the client's courier. Phones-first: 62.0% mobile share is Adobe's Cyber Weekend figure." },
    { where: "personas", note: "Confirm each starting point. Legal review for health (patient data), property and trades licensing, and professional services advertising rules (for example solicitors and accountants). 99.2% small and 74% with no employees: DBT Business Population Estimates 2026." },
    { where: "process / standard", note: "Confirm progress updates, monthly report and call, ownership terms, billing in pounds sterling with VAT shown separately where it applies (confirm Bixeltek's own VAT status for UK customers), response time, and which languages the account team can work in." },
    { where: "cities", note: "Confirm each cluster is served and which languages we can actually write in. Sector descriptions are general knowledge and not from a source. The page must not imply offices. Business counts are from DBT 2026. The Twelfth and St Patrick's Day as Northern Ireland holidays: general knowledge, St Patrick's Day is on the LBC list. Derry is used for short: confirm whether the client prefers Derry or Londonderry. Statements about the North East 'making a strong local presence easier' are our inference." },
    { where: "faq", note: "Confirm supported languages for client-specific localization before enabling seo.faqSchema." },
    { where: "projects", note: "These are real Bixeltek projects for Indian clients (one mentions Razorpay, and some copy uses American spellings such as 'organize' and 'catalog'). Decide whether to show them on the UK page, and replace them with UK projects when permissioned ones exist. Existing client logos include Canadian and US clients but no UK ones, which matters if the logo strip says the UK." },
    { where: "finalCta", note: "Fill the privacy contact and response time. Legal review of consent wording against UK GDPR and PECR. Publish the privacy notice first. Confirm hello@bixeltek.com is the right address for this market. The 'message and data rates may apply' line is carried over from the US page: confirm it is wanted in the UK. If you add marketing texts, consent must be separate and clear." },
    { where: "proof", note: "Hidden until real, permissioned UK case studies exist." },
  ],
};

export default uk;