import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Jeddah, Makkah Province, Saudi Arabia
 * Written for Jeddah's market. Not adapted from the Riyadh, Al Khobar, Hyderabad, Bangalore or Dammam pages.
 *
 * Jeddah angle (context below comes from research, not assumption):
 *  - The Red Sea gateway: a main arrival point for Umrah pilgrims and visitors, many of whom add leisure days in Jeddah
 *    ("Umrah plus" travel). So the audience is a mix of residents, short-stay visitors and people planning from abroad
 *  - A long coastal city: North Jeddah (Ash Shati, Al Hamra, Obhur, Al Murjan, Az Zahra), central family districts
 *    (Ar Rawdah, As Salamah, As Safa), and the historic core (Al Balad, UNESCO World Heritage listed 2014). Distances are real
 *  - Jeddah is mostly a driving city. No metro in operation (Blue Line only at the design-consultancy tender stage
 *    as of Jan 2026 – VERIFY before any transit wording). The page talks about drive time and rush hours, not rail
 *  - Haramain high-speed rail links Jeddah and Makkah (VERIFY current service wording before using)
 *  - Corniche, Tahlia Street, Red Sea Mall, Obhur waterfront, Jeddah Season (summer/winter events) drive F&B, retail,
 *    hospitality and events audiences
 *  - Hejazi trading heritage and the port economy: strong retail, fashion, wholesale and import/export culture,
 *    with many Instagram- and WhatsApp-led businesses
 *  - Diverse expatriate communities: Arabic and English both matter, and some audiences respond to Urdu, Hindi or other
 *    languages (VERIFY team language capability before promising it)
 *  - Weekend is Friday–Saturday; summer heat and humidity change when people go out; winter rain can bring flash flooding
 *  - Waterfront and large redevelopment projects shape the property conversation (VERIFY project names/status before naming any)
 *  - WhatsApp, calls and Google Maps are where Saudi customers actually convert
 *  - Regulation matters: PDPL (marketing consent), REGA (real estate), MOH/SFDA (health and regulated products),
 *    GCAM/Mawthooq (influencer-style advertising), and licensing for Umrah/travel services (VERIFY the exact authority and rules)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush, English and Arabic).
 * Keyword research note: public searches for "Meta Ads agency Jeddah" returned mostly directory and listicle pages,
 * not dedicated Jeddah agency pages, so the phrase looks only moderately contested. Confirm with real volume data.
 *  Primary   → "Meta Ads agency Jeddah" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Jeddah" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency Saudi Arabia, Facebook/Instagram ads Jeddah, lead generation Jeddah, WhatsApp ads,
 *              hotels / travel / retail / clinics / real estate Jeddah, Arabic variants in supportingTerms
 *  Spelling note: people search "Jeddah", "Jedda" and "Jiddah". Use "Jeddah" as the main form.
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Jeddah from Hyderabad",
 * never "our Jeddah office/team" unless a Saudi presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Jeddah or the Saudi market. Property-ownership, advertising and travel-licensing rules were
 * still being detailed at the time of writing – VERIFY current wording before publishing.
 */
export const jeddahMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-jeddah",
  city: "Jeddah",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-jeddah",
    // ≈ 57 chars – primary keyword first
    metaTitle: "Meta Ads Agency Jeddah | Facebook & Instagram Ads | Bixeltek",
    // ≈ 156 chars
    metaDescription:
      "Meta Ads agency Jeddah for hotels, retail, clinics and property. Arabic and English Facebook and Instagram campaigns built for WhatsApp leads and real bookings.",
    primaryKeyword: "Meta Ads agency Jeddah",
    supportingTerms: [
      "Meta Ads management Jeddah",
      "Meta Ads agency Saudi Arabia",
      "Facebook Ads agency Jeddah",
      "Instagram Ads agency Jeddah",
      "social media advertising Jeddah",
      "lead generation Jeddah",
      "WhatsApp ads Saudi Arabia",
      "Meta Ads for hotels and travel Jeddah",
      "Meta Ads for restaurants Jeddah",
      "Meta Ads for clinics Jeddah",
      "Meta Ads for real estate Jeddah",
      "Meta Ads for ecommerce Saudi Arabia",
      "performance marketing agency Jeddah",
      "paid social campaign management",
      // Arabic – VERIFY volume and dialect preference before using in an Arabic page version
      "إعلانات ميتا جدة",
      "إعلانات ممولة جدة",
      "إعلانات فيسبوك وانستقرام جدة",
      "وكالة تسويق رقمي جدة",
      "تسويق رقمي جدة",
    ],
  },

  layout: [
    { section: "hero" },
    { section: "trust" },
    { section: "journey" },
    { section: "why" },
    { section: "scope", variant: "bento" }, // "bento" | "grid"
    { section: "useCases" },
    { section: "process", variant: "stack" }, // "stack" | "timeline"
    { section: "logoStrip" }, // external – your existing client-logo marquee
    { section: "measurement" },
    { section: "testimonials" },
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Agency · Jeddah, Saudi Arabia",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Jeddah",
      after: " for hotels, retail and clinics",
    },
    body: [
      "Jeddah is the Kingdom's Red Sea gateway. Hejazi families, expatriate communities, visitors adding a few days to an Umrah trip and a long-established trading culture all scroll the same feeds. Getting seen is the easy part. Getting the right person in Al Hamra, Ash Shati, Obhur or Ar Rawdah to message you, book or buy before the next reply lands is the hard part. We plan and manage your Facebook and Instagram campaigns in Arabic and English around that reality, from message and creative to WhatsApp, calls, bookings and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned along the coast, not as one blur",
        description: "Jeddah stretches from Obhur to the old city, so we plan by district and drive time, not as one citywide audience.",
      },
      {
        icon: "users",
        title: "Built for residents and visitors",
        description: "We separate people who live here from short-stay visitors, so your offer and timing reach people who can actually use them.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to WhatsApp, call or booking, and check that someone answers in time.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Jeddah",
        headline: "Book a table or message us",
        subline: "Al Hamra · Ash Shati · Obhur",
        cta: "Send message",
        likes: "1,104",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-29%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "132", trend: "+21%" },
        calls: { label: "WhatsApp conversations", value: "67" },
        catchment: {
          label: "Jeddah districts",
          areas: ["Al Hamra", "Ash Shati", "Obhur", "Ar Rawdah", "Al Balad"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Jeddah businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for Jeddah's buyers.",
    stats: [
      { value: "5+", label: "Years running Instagram and Facebook ads" }, // VERIFY
      // VERIFY – needs documented proof; avoid pairing with any guarantee wording.
      { value: "7-10X", label: "ROAS achieved for DTDC, ecommerce, dental clinics and more across industries" },
      { value: "4.9/5", label: "Average client rating" }, // VERIFY source of rating
      { value: "3", label: "Markets we run ads in: India, North America, Saudi Arabia" },
    ],
    factors: [
      {
        icon: "pin",
        title: "Remote-first, Jeddah-ready",
        description:
          "We run campaigns for Saudi businesses remotely through calls, WhatsApp and shared dashboards, with overlapping business hours and planning around your Friday and Saturday weekend.",
      },
      {
        icon: "file",
        title: "Scope agreed before work begins",
        description: "You'll know the deliverables, dependencies, measurement limits and reporting rhythm up front, not after the first invoice.",
      },
      {
        icon: "chart",
        title: "Reporting that supports decisions",
        description: "Every report tells you what changed, what we learned and what we'll scale, stop or test next, in plain language.",
      },
      {
        icon: "shield",
        title: "No fixed-result promises, no rule-bending",
        description: "We won't guarantee leads, sales or ROAS, and we won't run campaigns that ignore Saudi advertising or data rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Jeddah need more than a good ad",
    h2: "In Jeddah, the enquiry goes to whoever fits the moment and replies first.",
    body: [
      "Your customer might be a family in Ar Rawdah choosing a dentist, a young professional in Ash Shati planning Friday brunch, a shopper on Tahlia Street or a visitor adding a few days in Jeddah to an Umrah trip. Each has seen dozens of ads today. Before they reply, they check your Instagram, your Google Maps rating and what friends say, and they compare you with two or three alternatives. A campaign can win the click and still lose the enquiry in that credibility check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A message, a booking and a confirmed sale are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Jeddah business, that could mean a dermatology clinic in Al Hamra reaching residents who can realistically drive to it through evening traffic, a Corniche restaurant separating weekend locals from passing visitors, or a hotel or travel company showing its licence details before it asks for a booking. The right approach depends on your business model, your district and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The mixed audience",
          icon: "users",
          leak: "Your budget reaches residents, short-stay visitors and people planning from abroad all at once, and most of them can't use your offer this week.",
          check: "We separate residents from visitors where it helps, match the offer to each group, and test Arabic and English hooks to find what earns the right click.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before replying, people open your profile, reviews and Google Maps listing, and find them thin, outdated or inconsistent from one platform to the next.",
          check: "We look at the proof around the ad (profile, reviews, credentials and, where required, licence numbers) and whether your page works on mobile.",
        },
        {
          title: "Distance and traffic",
          icon: "database",
          leak: "Jeddah runs for miles along the coast and is mostly a driving city, so people won't cross it in rush hour for your clinic, showroom or café.",
          check: "We check your catchment by district, drive time and customer group, and whether budget follows where real customers live, work and travel.",
        },
        {
          title: "Season and reply speed",
          icon: "phone",
          leak: "A message lands during evening traffic, a Jeddah Season weekend or a Ramadan night and sits unanswered, and the customer goes with whoever replied first.",
          check: "We check response times against your hours, the Friday–Saturday weekend, event peaks and ad scheduling, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Jeddah actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Jeddah, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Coastal district and drive-time structure",
        description:
          "Problem: one citywide campaign treats Obhur, Ash Shati, Ar Rawdah and Al Balad as the same audience, and spends where nobody will drive. Our fix: we structure your account around the districts and customer groups that matter to you, from North Jeddah and the Corniche to the central family areas and the older neighbourhoods, with budgets that follow realistic travel time.",
        tags: ["District catchments", "Drive time", "Budget split"],
      },
      {
        icon: "users",
        title: "Arabic, English and community-language strategy",
        // VERIFY – confirm Urdu / Hindi copy capability before keeping those two languages in this line.
        description:
          "Problem: Arabic that reads like a translation for Hejazi and Saudi households, and Arabic-only messages for the large expatriate communities who search, shop and book in English or their own language. Our fix: we write Arabic that sounds natural to Saudi readers, choose a conversational or formal tone for your brand, and test English and, where your customers use them, languages such as Urdu or Hindi.",
        tags: ["Arabic copy", "English & community languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that stands out on a crowded coast",
        description:
          "Problem: creative that looks like every other Corniche venue, boutique or clinic. Our fix: we brief mobile-first creative with right-to-left layouts, a strong first-second hook and visible proof, planned around Ramadan, Eid, Jeddah Season, White Friday, summer, back-to-school, Founding Day and National Day. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Hooks & proof", "Arabic RTL layouts", "Seasonal calendar"],
      },
      {
        icon: "sliders",
        title: "Campaign setup and one inbox for every enquiry",
        description:
          "Problem: enquiries arrive from ads but scatter across WhatsApp, Instagram messages and the phone, so nobody knows which campaign produced them. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's click-to-WhatsApp, a call, an instant form or a landing page, then monitor delivery and response.",
        tags: ["Click-to-WhatsApp", "Calls", "Instant forms"],
      },
      {
        icon: "scan",
        title: "Tracking, checkout and consent review",
        description:
          "Problem: Instagram-led stores that count every message as a sale, tracking that doesn't separate quality leads from noise, and consent that may not meet Saudi rules. Our fix: we review your Meta Pixel and event setup where applicable, check how mada, Apple Pay, STC Pay, Tabby, Tamara and cash on delivery appear in your data, and flag consent gaps.",
        tags: ["Meta Pixel", "Checkout events", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and licence checks",
        description:
          "Problem: ads restricted or removed for missing real estate, health or travel approvals, and reports that explain the past but don't say what to do next. Our fix: we check category and licence requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Licence checks", "Spend & delivery", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM or WhatsApp Business integrations and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM & WhatsApp integrations",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · USE CASES ───────────── */
  useCases: {
    eyebrow: "Who we build Meta Ads for in Jeddah",
    h2: "Different Jeddah businesses need very different Meta Ads playbooks",
    intro:
      "A hotel near the Corniche, a boutique on Tahlia Street and a clinic in Ar Rawdah shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Hotels, travel, Umrah services, tours & experiences",
        title: "You're selling to people who are here for a few days, or planning from abroad",
        description:
          "Jeddah is where many pilgrims and visitors arrive, and a growing number add leisure days around the old town of Al Balad, the Corniche and the Red Sea coast. We build campaigns around a clear next step such as a booking enquiry, a WhatsApp chat or a call, choose audiences by where your guests are travelling from and when, and plan around Umrah peaks, Ramadan and Jeddah Season. Umrah and travel services are licensed in Saudi Arabia, so we ask for your licence details before we build creative, and you confirm current requirements with your own adviser.",
        tags: ["Booking enquiries", "Travel timing", "Licence details", "Seasonal peaks"],
      },
      {
        icon: "phone",
        kicker: "Retail, fashion, ecommerce, restaurants & cafés",
        title: "You're selling to a city that loves to shop, eat out and compare",
        description:
          "Jeddah has a strong trading and retail culture, and many businesses sell through Instagram, WhatsApp and online stores as much as through a shop on Tahlia Street or a mall. We help you build offers and creative that stand out, judge performance on confirmed and delivered orders, not just orders placed, and, for restaurants and cafés from Al Hamra to Obhur, on visits, orders and Google Maps actions. We plan around peaks like Ramadan, White Friday and Jeddah Season, and around the summer heat that moves evenings later.",
        tags: ["Delivered orders", "Mada / STC Pay / BNPL", "Salla / Zid / Shopify", "Visits & orders"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, beauty, education & services",
        title: "You need appointments from people who can actually get to you",
        description:
          "Jeddah families compare clinics, dental practices and beauty centres across districts, and traffic decides who actually shows up. We build lead campaigns around a clear next step such as a WhatsApp chat, a call or a booking, aimed at the areas people can reach easily. Health advertising in Saudi Arabia is regulated, so we ask for your approvals and keep claims factual, and we help you reply fast, because the first business to answer often gets the appointment.",
        tags: ["WhatsApp booking", "Call", "Approvals", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, developers & PropTech",
        title: "You're marketing property along a coastline that keeps being redeveloped",
        // VERIFY – confirm any named waterfront or redevelopment project and its current status before naming it in copy.
        description:
          "Jeddah property decisions take weeks, and buyers compare North Jeddah and waterfront areas with the central districts. We plan the sequence: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. Real estate ads in Saudi Arabia must carry a valid advertising licence number, and ownership rules for non-Saudis have been changing, so we build licence details and the right audience into the creative before launch, and you confirm the final rules with your own adviser.",
        tags: ["Advertising licence number", "Viewings", "Engaged audiences", "Consent & platform rules"],
      },
    ],
    cta: { label: "Review What Your Campaign Needs Next" },
  },

  /* ───────────── 5 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "How we work",
    h2: "A clear process, from account review to seasonal scaling",
    cta: { label: "Discuss Your Campaign Requirements" },
    steps: [
      {
        phase: "Discover",
        title: "We learn your customer, districts and offer",
        chips: ["Customer group", "Districts", "Language", "Offer"],
        description:
          "We clarify who you want to reach, whether they live in Jeddah or are visiting, which districts matter to you, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running and what rules apply",
        chips: ["Account history", "Creative", "WhatsApp flow", "Tracking", "Compliance"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and how enquiries are handled, and check which category and licence requirements apply to you, including accounts run by another agency.",
      },
      {
        phase: "Plan",
        title: "We agree the plan, the rules and the numbers that matter",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "We choose the initial campaign approach, define your conversion goal (a qualified chat, a booking, a viewing, a delivered order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with Arabic creative and a working response path",
        chips: ["Arabic copy", "Creative", "Campaign setup", "WhatsApp / call path"],
        description:
          "We prepare or coordinate the agreed Arabic and English copy and creative, set up campaigns by district or customer group, and check that the WhatsApp, call or booking path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the calendar and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around Ramadan, Eid, Umrah peaks, Jeddah Season, summer and school terms, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "In a city of residents and visitors, the advertiser who knows which leads can actually buy wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per message help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified WhatsApp chat, a confirmed booking, a property viewing, a quote request or a delivered and paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your booking system, your CRM or your store, we weigh lead relevance alongside lead volume. For hotels, travel and clinics, we look at confirmed stays, show-up rates and repeat visits as well as enquiries. For property campaigns, where a sale takes weeks, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at the gap between orders placed and orders delivered and paid.",
      "Saudi Arabia's data protection law applies to personal data of people in the Kingdom, and it requires consent before personal data is used for marketing. Tracking options therefore depend on your website, consent setup and integrations, so Pixel, Conversions API, WhatsApp or CRM work is scoped to your actual stack and reviewed with you, and you should confirm legal requirements with your own adviser.",
    ],
    layers: [
      {
        icon: "eye",
        label: "Platform metrics",
        caption: "Diagnostic signals, not the full picture",
        items: ["Reach & CPM", "Click-through rate", "Cost per message / lead"],
      },
      {
        icon: "click",
        label: "Agreed actions",
        caption: "The events that matter to you",
        items: ["Qualified WhatsApp chat", "Booking, viewing or quote", "Confirmed order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Lead-to-sale rate", "Confirmed stays & delivered orders", "Customer acquisition cost"],
      },
    ],
    outcomesLabel: "You get decisions, not just dashboards",
    outcomes: [
      "What changed",
      "What we learned",
      "What we'll scale or stop",
      "What we'll test next",
    ],
    caution:
      "No tracking method can guarantee perfect attribution, and results are only as reliable as the data behind them. We'll show you where the gaps are.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Paid social for a coastal market where every season changes who is listening",
    intro:
      "As a Meta Ads agency serving Jeddah, we work across performance marketing, web development, search and automation. In a market with this much traffic and choice, your campaign's next constraint is often outside Ads Manager: a slow mobile page, a booking form that loses visitors, or a WhatsApp inbox where new enquiries wait overnight. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for a city of residents and visitors",
        description:
          "Your audience changes with the season, the event calendar and the flight schedule, so we plan around district, drive time and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of reply.",
      },
      {
        icon: "eye",
        title: "We write Arabic that sounds Saudi, and English where it counts",
        description:
          "Copy is written for Saudi and Hejazi readers, with tone and wording chosen for your audience, and English added for the expatriate and international audiences who work and book in it.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, booking or checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag Saudi rules early",
        description:
          "Consent, real estate licensing, health and regulated-product approvals, travel and Umrah service licensing, and influencer licensing can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Jeddah, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

    proof: {
      disclaimer:
        "These screens are from live accounts we manage and illustrate our reporting. They are examples, not a promise of results; outcomes depend on your offer, market, budget, creative, website and follow-up.",
      shots: [
        {
          src: resultsOverviewImg.src,
          alt: "Meta Ads Manager results view showing purchases, cost per purchase and spend",
          label: "Results overview",
          caption: "Purchases, cost per purchase, spend and ROAS for the period",
        },
        {
          src: campaignListImg.src,
          alt: "Meta Ads Manager campaign list with purchases, cost per purchase and spend per campaign",
          label: "Campaign view",
          caption: "Every campaign with its purchases, cost and spend",
        },
        {
          src: resultsDetailImg.src,
          alt: "Meta Ads Manager detailed results with ROAS, reach and impressions",
          label: "Detailed results",
          caption: "Reach, impressions and ROAS beside the headline metrics",
        },
      ],
    },
  },

  /* ───────────── TESTIMONIALS ───────────── */
  testimonials: {
    eyebrow: "Client voices",
    h2: "What working with Bixeltek feels like",
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Saudi clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked which enquiries actually turned into stays before they touched the budget. Every test after that had a clear reason.",
        name: "Omar Al-Harbi",
        role: "Reservations Manager",
        company: "Al Hamra Suites",
        area: "Al Hamra, Jeddah",
        engagement: "Hospitality · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Lina Al-Zahrani",
        role: "Clinic Manager",
        company: "Rawdah Medical Center",
        area: "Ar Rawdah, Jeddah",
        engagement: "Lead generation · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They separated delivered orders from orders placed in our reporting. That changed how we judged every campaign after.",
        name: "Huda Al-Sharif",
        role: "Founder",
        company: "Tahlia Linen & Co.",
        area: "Tahlia Street, Jeddah",
        engagement: "Ecommerce · Meta Ads management",
        rating: 5,
      },
    ],
  },

  /* ───────────── 8 · RELATED SERVICES ───────────── */
  related: {
    eyebrow: "Related services",
    h2: "The connected capabilities around your campaigns",
    intro: "When your campaign needs support beyond paid social, these services may help:",
    items: [
      {
        title: "Google Ads Management",
        description: "Reach people in Jeddah and visitors planning a trip at the moment they search for what you offer, in Arabic or English.",
        href: "/services/google-ads",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the organic and Google Maps visibility people check before they message you.",
        href: "/services/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build Arabic- and English-ready mobile apps for Jeddah businesses, clinics and hospitality brands.",
        href: "/saudi-arabia/jeddah/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, Arabic-ready, mobile-first pages and booking flows that turn campaign visits into chats, bookings or orders.",
        href: "/services/web-design",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Build fast, conversion-ready online stores with local payment gateways and mobile checkouts.",
        href: "/services/ecommerce-development",
        verified: true,
      },
      {
        title: "Automation",
        description: "Connect Meta leads to WhatsApp, CRM routing and automated follow-up so enquiries never go cold.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Jeddah and Saudi Arabia: questions we get asked",
    items: [
      {
        question: "How do you work with Jeddah businesses remotely?",
        answer:
          "As a Meta Ads agency for Jeddah businesses, we work remotely through calls, WhatsApp and shared reporting with overlapping business hours, and we can plan Arabic and English copy with you around the Friday–Saturday weekend.",
      },
      {
        question: "What does Meta Ads management in Jeddah include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, Arabic and English ad copy, creative direction, WhatsApp or call path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Can you separate Jeddah residents from visitors and pilgrims?",
        answer:
          "Where it helps, yes. Meta lets us shape audiences by location and other signals, but the match is never perfect, so we treat it as something to test. A restaurant may want locals on weekends and visitors in peak travel periods, while a hotel may care most about people planning from other cities or countries. We recommend the approach once we understand who really buys from you.",
      },
      {
        question: "Can you target districts like Al Hamra, Ash Shati, Obhur, Ar Rawdah or Al Balad?",
        answer:
          "Yes. Jeddah is long and traffic-heavy, so we plan catchments by district, drive time and customer group, from North Jeddah and the Corniche to the central family districts and the old town. A clinic may need a tight radius, while an online brand may target the whole city or Kingdom. We'll recommend the approach once we understand your service area.",
      },
      {
        question: "Can you write ads in Arabic, and do you also run English?",
        // VERIFY – confirm Urdu / Hindi capability before keeping the last sentence.
        answer:
          "Yes. We write Arabic copy for Saudi and Hejazi readers, choosing a conversational or formal tone to suit your brand, and we test English for expatriate and international audiences. Where your customers use other languages, such as Urdu or Hindi, we can test those too. You confirm all copy before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. WhatsApp and calls suit many Saudi businesses because customers expect a quick conversation, while a landing page or form can add proof and detail for larger decisions such as property, group travel or packages. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in Saudi Arabia, or should we use Snapchat, TikTok or Google?",
        answer:
          "Meta reaches a large share of Saudi social media users, but Snapchat and TikTok are widely used too, and Google captures people who are already searching. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another platform should lead.",
      },
      {
        question: "Can you advertise a hotel, travel company or Umrah service?",
        answer:
          "Yes, within the rules. Travel and Umrah services are licensed in Saudi Arabia, so we ask for your licence details before we build creative and keep offers and claims accurate. Please confirm the current requirements with your own legal or compliance adviser. We then focus on qualified booking enquiries and how quickly your team replies.",
      },
      {
        question: "Can Meta Ads work for Instagram-led stores, boutiques and restaurants in Jeddah?",
        answer:
          "They can, when the offer and timing are right. We focus on delivered orders, visits and Google Maps actions rather than likes, and we plan around weekends, Ramadan, Jeddah Season and the summer heat. For stores that take orders through Instagram or WhatsApp, we also help you work out which messages became real sales.",
      },
      {
        question: "Can you advertise a clinic, dental practice or beauty centre?",
        answer:
          "Yes, within the rules. Health advertising is regulated, and requirements differ between facilities, practitioners and products, so we ask for your approvals and licences, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to message or book, and on how quickly your team replies.",
      },
      {
        question: "Can you run Meta Ads for real estate in Jeddah?",
        answer:
          "Yes, once the advertising licence requirements are in place. Real estate ads in Saudi Arabia must carry the advertising licence number, so we ask for your licence details before we build creative. Rules on non-Saudi property ownership have also been changing, so we plan messages carefully and you should confirm current rules with your own adviser.",
      },
      {
        question: "Can Meta Ads work for trading, wholesale and import–export businesses?",
        answer:
          "They can, with the right offer. Jeddah has a long trading tradition, and B2B campaigns usually work best around a specific offer such as a quote, catalogue request or showroom visit, judged on lead relevance and cost to win a customer, not on form-fill volume. We agree early how you'll feed back which leads were worth pursuing, and we tell you if search or direct outreach should lead.",
      },
      {
        question: "We sell online. How do you handle cash on delivery and local payment methods?",
        answer:
          "Saudi shoppers use mada, Apple Pay, STC Pay, buy-now-pay-later options such as Tabby and Tamara, and cash on delivery. We review how these appear in your tracking and, where your data allows, report confirmed and delivered orders separately from orders placed, so you can judge campaigns on real sales. Checkout changes are scoped with you separately.",
      },
      {
        question: "What Saudi advertising and data rules should we know about?",
        answer:
          "Several can apply depending on what you sell. Saudi Arabia's Personal Data Protection Law requires consent before personal data is used for marketing. Real estate ads need a valid advertising licence number. Health services, regulated products and travel services have approval or licensing requirements. Working with influencers can require licensed advertisers. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, confirmed bookings, show-up rates or delivered orders usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around Ramadan, Eid, Umrah peaks and Jeddah Season. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching in Arabic or English, and SEO and Google Maps visibility build the trust people check before they message you. We assess each channel's contribution in the context of your customer journey and measurement.",
      },
      {
        question: "Do you guarantee leads, sales or ROAS?",
        answer:
          "No. No responsible campaign plan can guarantee a specific number of leads, sales or return on ad spend. Results depend on your offer, market, competition, budget, creative, website experience, measurement and follow-up. We focus on clear objectives, transparent reporting and evidence-led improvement.",
      },
    ],
  },

  /* ───────────── 10 · FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "Let's talk",
    h2: "Let's work out what your Meta Ads management in Jeddah needs next",
    body: "Tell us what you're selling, who you want to reach across Jeddah and what isn't working yet. As your Meta Ads agency in Jeddah, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Jeddah · Facebook and Instagram advertising",
  },
};

export default jeddahMetaAds;