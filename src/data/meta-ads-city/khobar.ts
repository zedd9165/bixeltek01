import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Al Khobar, Eastern Province, Saudi Arabia
 * Written for Al Khobar's market. Not adapted from the Riyadh, Hyderabad, Bangalore or Dammam pages.
 *
 * Al Khobar angle (context below comes from research, not assumption):
 *  - Al Khobar is one corner of "Greater Dammam" (Dammam, Dhahran, Al Khobar). People live in one, work in another,
 *    shop in the third. Audiences are shared, so the page plans by district and drive time, not by city name only
 *  - Energy and industry economy: Aramco in Dhahran, KFUPM, suppliers, contractors and engineering firms.
 *    Many B2B buyers and salaried households with steady purchasing power
 *  - Districts: North Khobar (Al Shamalia), Al Olaya, Al Aqrabiyah, Ath Thuqbah, Al Rakah, Al Yarmouk, South Khobar
 *  - The Corniche and waterfront (Corniche redevelopment inaugurated in 2026 – VERIFY wording/date), Half Moon Bay to the south:
 *    café, restaurant, hospitality and events audiences
 *  - King Fahd Causeway: Bahrain weekend and cross-border traffic, a real driver of F&B, hospitality and retail footfall
 *  - Dense healthcare and beauty cluster (hospitals, dental, dermatology, clinics): appointments are the conversion
 *  - Large expatriate and international-school families alongside Saudi households: Arabic and English both matter
 *  - Weekend is Friday–Saturday; summer heat (June–August) changes when people go out and what they order
 *  - No metro in operation in Dammam area (project reported on hold since 2022 – VERIFY before any transit wording).
 *    So the page talks about drive time and the main roads, not rail
 *  - WhatsApp, calls and Google Maps are where Saudi customers actually convert
 *  - Regulation matters: PDPL (marketing consent), REGA (real estate), MOH/SFDA (health and regulated products),
 *    GCAM/Mawthooq (influencer-style advertising)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush, English and Arabic).
 * Keyword research note: public sources showed very few dedicated Meta Ads agencies targeting Al Khobar by name,
 * so the "Meta Ads agency Al Khobar" phrase looks lightly contested. Confirm with real volume data.
 *  Primary   → "Meta Ads agency Al Khobar" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Al Khobar" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency Eastern Province, Facebook/Instagram ads Al Khobar, Meta Ads Dammam and Dhahran,
 *              lead generation Al Khobar, WhatsApp ads, clinics / real estate / restaurants Al Khobar,
 *              Arabic variants in supportingTerms
 *  Spelling note: people search both "Al Khobar" and "Khobar". Use "Al Khobar" as the main form and
 *  "Khobar" in a few supporting terms and natural body mentions.
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Al Khobar from Hyderabad",
 * never "our Al Khobar office/team" unless a Saudi presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Al Khobar or the Saudi market. Property-ownership and advertising rules were still being
 * detailed at the time of writing – VERIFY current wording before publishing.
 */
export const khobarMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-al-khobar",
  city: "Al Khobar",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-al-khobar",
    // ≈ 61 chars – primary keyword first
    metaTitle: "Meta Ads Agency Al Khobar | Facebook & Instagram Ads | Bixeltek",
    // ≈ 157 chars
    metaDescription:
      "Meta Ads agency Al Khobar for clinics, restaurants, real estate and B2B firms. Arabic and English Facebook and Instagram campaigns built for WhatsApp leads.",
    primaryKeyword: "Meta Ads agency Al Khobar",
    supportingTerms: [
      "Meta Ads management Al Khobar",
      "Meta Ads agency Khobar",
      "Meta Ads agency Eastern Province",
      "Facebook Ads agency Al Khobar",
      "Instagram Ads agency Al Khobar",
      "social media advertising Al Khobar",
      "Meta Ads Dammam and Dhahran",
      "lead generation Al Khobar",
      "WhatsApp ads Saudi Arabia",
      "Meta Ads for clinics Al Khobar",
      "Meta Ads for restaurants Al Khobar",
      "Meta Ads for real estate Al Khobar",
      "Meta Ads for B2B Eastern Province",
      "Meta Ads for ecommerce Saudi Arabia",
      "performance marketing agency Al Khobar",
      "paid social campaign management",
      // Arabic – VERIFY volume and dialect preference before using in an Arabic page version
      "إعلانات ميتا الخبر",
      "إعلانات ممولة الخبر",
      "إعلانات فيسبوك وانستقرام الخبر",
      "وكالة تسويق رقمي الخبر",
      "تسويق رقمي المنطقة الشرقية",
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
    eyebrow: "Meta Ads Agency · Al Khobar, Eastern Province",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Al Khobar",
      after: " for clinics, restaurants, property and B2B firms",
    },
    body: [
      "Al Khobar is small enough that people talk, and connected enough that your customer may live in the Aqrabiyah, work in Dhahran and spend the weekend on the Corniche. Your ad has to win that person in one scroll, and then your team has to answer before a competitor ten minutes away does. We plan and manage your Facebook and Instagram campaigns in Arabic and English around that reality, from message and creative to WhatsApp, calls, bookings and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned around Greater Dammam",
        description: "We plan by district and drive time across Al Khobar, Dhahran and Dammam, not as one blended audience.",
      },
      {
        icon: "eye",
        title: "Built for a salaried, comparison-minded market",
        description: "We write the offer, proof and price context so your ad holds up when people compare you with the next option.",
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
        sponsored: "Sponsored · Al Khobar",
        headline: "Book a visit or message us",
        subline: "Al Olaya · Al Aqrabiyah · Corniche",
        cta: "Send message",
        likes: "962",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-27%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "118", trend: "+19%" },
        calls: { label: "WhatsApp conversations", value: "61" },
        catchment: {
          label: "Al Khobar districts",
          areas: ["Al Olaya", "Al Aqrabiyah", "Thuqbah", "Al Rakah", "North Khobar"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Al Khobar businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for the Eastern Province's buyers.",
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
        title: "Remote-first, Eastern Province-ready",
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
    eyebrow: "Why Meta Ads in Al Khobar need more than a good ad",
    h2: "In Al Khobar, the enquiry goes to whoever looks trustworthy and answers first.",
    body: [
      "Your customer might be an engineer finishing a shift in Dhahran, a family in Al Rakah choosing a dentist, a student from the universities nearby or a Bahrain-bound visitor looking for dinner. They compare before they reply: your Instagram profile, your Google Maps rating, your recent posts and what a friend told them. A campaign can win the click and still lose the enquiry in that quick check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A message, a booking and a confirmed sale are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For an Al Khobar business, that could mean a dental clinic near the Aqrabiyah reaching families who can realistically drive to it after work, a supplier serving Eastern Province industry reaching procurement and operations managers instead of general browsers, or a Corniche café timing its offer for the cooler evenings and the weekend rush. The right approach depends on your business model, your district and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The quick comparison",
          icon: "pen",
          leak: "Your ad looks like the three similar ones above and below it, so people scroll on or click out of curiosity, not intent.",
          check: "We review your Arabic hook, offer and creative against what your audience already sees from nearby competitors, and test angles to find what earns the right click.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before replying, people open your profile, reviews and Google Maps listing, and find them thin, inactive or out of date.",
          check: "We look at the proof around the ad (profile, reviews, credentials and, where required, licence numbers) and whether your page works on mobile.",
        },
        {
          title: "District and drive time",
          icon: "database",
          leak: "Your budget reaches people across Greater Dammam who won't make the drive for your clinic, showroom or restaurant at that hour.",
          check: "We check your catchment by district, drive time and customer group, and whether budget follows where real customers live, work and travel.",
        },
        {
          title: "WhatsApp and follow-up speed",
          icon: "phone",
          leak: "A message arrives after shift change, on a Friday or at prayer time, and the customer goes with whoever replied first.",
          check: "We check response times against your working hours, the Friday–Saturday weekend and ad scheduling, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how the Eastern Province actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Al Khobar, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "District and Greater Dammam catchment structure",
        description:
          "Problem: one campaign for 'Eastern Province' wastes budget on people two cities away, or ignores the Dhahran and Dammam customers who would happily drive to you. Our fix: we structure your account around the districts that matter, such as North Khobar, Al Olaya, Al Aqrabiyah, Ath Thuqbah and Al Rakah, and the neighbouring cities where your real customers are, with budgets that follow realistic drive time.",
        tags: ["District catchments", "Drive time", "Budget split"],
      },
      {
        icon: "users",
        title: "Arabic and English audience strategy",
        description:
          "Problem: Arabic that reads like a translation for Saudi households, and Arabic-only messages for the many expatriate professionals and international-school families who work in English. Our fix: we write Arabic that sounds natural to Saudi readers, choose a conversational or formal tone for your brand, and test English and other languages where your audience works and shops in them.",
        tags: ["Arabic copy", "English & other languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that earns a stop in a busy feed",
        description:
          "Problem: generic creative that looks like every nearby clinic, café or showroom. Our fix: we brief mobile-first creative with right-to-left layouts, a strong first-second hook and visible proof, planned around Ramadan, Eid, summer, back-to-school, Founding Day, National Day and the Bahrain-weekend rush. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Hooks & proof", "Arabic RTL layouts", "Seasonal calendar"],
      },
      {
        icon: "sliders",
        title: "Campaign setup and WhatsApp conversion paths",
        description:
          "Problem: leads arrive, but nobody replies in time and nobody can tell which ad they came from. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's click-to-WhatsApp, a call, an instant form or a landing page, then monitor delivery and response.",
        tags: ["Click-to-WhatsApp", "Calls", "Instant forms"],
      },
      {
        icon: "scan",
        title: "Tracking, checkout and consent review",
        description:
          "Problem: reports that count every message or order as a win, tracking that doesn't separate quality leads from noise, and consent that may not meet Saudi rules. Our fix: we review your Meta Pixel and event setup where applicable, check how mada, Apple Pay, STC Pay, Tabby, Tamara and cash on delivery appear in your data, and flag consent gaps.",
        tags: ["Meta Pixel", "Checkout events", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and compliance checks",
        description:
          "Problem: ads restricted or removed for missing approvals, and reports that explain the past but don't say what to do next. Our fix: we check category requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Category checks", "Spend & delivery", "Next priorities"],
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
    eyebrow: "Who we build Meta Ads for in Al Khobar",
    h2: "Different Al Khobar businesses need very different Meta Ads playbooks",
    intro:
      "A restaurant on the Corniche, a dental clinic in the Aqrabiyah and an industrial supplier serving the Eastern Province shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, dermatology, beauty & wellness",
        title: "You need appointments from people who can actually come in",
        description:
          "Al Khobar has a dense cluster of hospitals, clinics and beauty centres, so patients compare before they book. We build lead campaigns around a clear next step such as a WhatsApp chat, a call or a booking, aimed at the districts people can reach easily. Health advertising in Saudi Arabia is regulated, so we ask for your approvals and keep claims factual, and we help you reply fast, because the first clinic to answer often gets the appointment.",
        tags: ["WhatsApp booking", "Call", "Approvals", "Response speed"],
      },
      {
        icon: "bag",
        kicker: "Restaurants, cafés, hospitality & events",
        title: "You're competing for the same evening and the same weekend",
        description:
          "The Corniche, Half Moon Bay and the roads towards the King Fahd Causeway keep Al Khobar busy after work and on weekends, including visitors heading to and from Bahrain. We help you build offers and creative that stand out, judge performance on visits, orders and Google Maps actions, and plan around peaks like Ramadan, Eid, school holidays and the cooler months when people spend more time outdoors. We also plan around the summer heat, which changes when people go out and what they order.",
        tags: ["Visits & orders", "Google Maps actions", "Weekend timing", "Seasonal peaks"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, developers & PropTech",
        title: "You're marketing property across a region that is growing fast",
        description:
          "Eastern Province property decisions take weeks, and buyers compare Al Khobar with Dammam and Dhahran. We plan the sequence: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. Real estate ads in Saudi Arabia must carry a valid advertising licence number, and ownership rules for non-Saudis have been changing, so we build licence details and the right audience into the creative before launch, and you confirm the final rules with your own adviser.",
        tags: ["Advertising licence number", "Viewings", "Engaged audiences", "Consent & platform rules"],
      },
      {
        icon: "phone",
        kicker: "B2B, industrial suppliers, contractors & services",
        title: "You need operations and procurement decision-makers, not just clicks",
        description:
          "Al Khobar sits in the middle of the Eastern Province's energy, engineering and manufacturing economy, so many buyers are professionals who work for large employers and suppliers. We build lead campaigns around a specific offer such as a quote, site visit, demo or consultation, and judge them on lead relevance and your cost to win a customer. We also tell you honestly when search, LinkedIn or direct outreach should lead instead.",
        tags: ["Quote / demo", "Lead relevance", "CAC", "Channel mix"],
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
          "We clarify who you want to reach, which parts of Al Khobar and Greater Dammam matter to you, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running and what rules apply",
        chips: ["Account history", "Creative", "WhatsApp flow", "Tracking", "Compliance"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and how enquiries are handled, and check which category requirements apply to you, including accounts run by another agency.",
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
          "We review delivery, creative performance and lead quality in context, adjust timing around Ramadan, Eid, summer, school terms and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "In a close-knit market, the advertiser who knows what each lead is worth wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per message help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified WhatsApp chat, a booked appointment, a property viewing, a quote request, a confirmed order or a delivered and paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your clinic system, your CRM or your store, we weigh lead relevance alongside lead volume. For appointment businesses, we look at show-up rates as well as bookings. For B2B and property campaigns, where a sale takes weeks, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at the gap between orders placed and orders delivered and paid.",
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
        items: ["Lead-to-sale rate", "Show-up & delivered orders", "Customer acquisition cost"],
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
    h2: "Paid social for a market where trust and speed decide who gets the booking",
    intro:
      "As a Meta Ads agency serving Al Khobar, we work across performance marketing, web development, search and automation. In a compact market like this, your campaign's next constraint is often outside Ads Manager: a slow mobile page, a booking form that loses people, or a WhatsApp inbox where new enquiries wait overnight. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the Greater Dammam audience you actually share",
        description:
          "Your customers cross city lines every day, so we plan around district, drive time and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of reply.",
      },
      {
        icon: "eye",
        title: "We write Arabic that sounds Saudi, and English where it counts",
        description:
          "Copy is written for Saudi readers, with tone and wording chosen for your audience, and English added for the expatriate and professional audiences who work in it.",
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
          "Consent, real estate licensing, health and regulated-product approvals and influencer licensing can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Al Khobar, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
          "They asked what a booked patient is worth to us before they touched the budget. Every test after that had a clear reason.",
        name: "Reem Al-Subaie",
        role: "Clinic Manager",
        company: "Aqrabiyah Dental Care",
        area: "Al Aqrabiyah, Al Khobar",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Khalid Al-Buainain",
        role: "Business Development Manager",
        company: "Eastern Flow Equipment",
        area: "Al Khobar, Eastern Province",
        engagement: "B2B lead generation · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They timed our offers around the weekend rush and the heat, and reported visits instead of likes. That changed how we judged every campaign after.",
        name: "Sara Al-Otaibi",
        role: "Marketing Manager",
        company: "Corniche Roastery",
        area: "Corniche, Al Khobar",
        engagement: "Restaurants & hospitality · Meta Ads management",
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
        description: "Reach people in Al Khobar and Greater Dammam at the moment they search for what you offer, in Arabic or English.",
        href: "/saudi-arabia/eastern-province/google-ads-management",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the organic and Google Maps visibility people check before they message you.",
        href: "/saudi-arabia/eastern-province/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build Arabic- and English-ready mobile apps for Al Khobar and Eastern Province businesses.",
        href: "/saudi-arabia/khobar/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, Arabic-ready, mobile-first pages and booking flows that turn campaign visits into chats, appointments or orders.",
        href: "/saudi-arabia/eastern-province/web-design-services",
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
    h2: "Meta Ads in Al Khobar and the Eastern Province: questions we get asked",
    items: [
      {
        question: "How do you work with Al Khobar businesses remotely?",
        answer:
          "As a Meta Ads agency for Al Khobar businesses, we work remotely through calls, WhatsApp and shared reporting with overlapping business hours, and we can plan Arabic and English copy with you around the Friday–Saturday weekend.",
      },
      {
        question: "What does Meta Ads management in Al Khobar include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, Arabic and English ad copy, creative direction, WhatsApp or call path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Can you target Al Khobar districts as well as Dammam and Dhahran?",
        answer:
          "Yes. Greater Dammam is one connected area, so we plan catchments by district, drive time and customer group, from North Khobar, Al Olaya and Al Aqrabiyah to Ath Thuqbah, Al Rakah and the neighbouring cities. A clinic may need a tight radius, while an online brand may target the whole Eastern Province or Kingdom. We'll recommend the approach once we understand your service area.",
      },
      {
        question: "Can you write ads in Arabic, and do you also run English?",
        answer:
          "Yes. We write Arabic copy for Saudi readers, choosing a conversational or formal tone to suit your brand, and we test English and other languages for the expatriate and professional audiences who work and shop in them. You confirm all copy before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. WhatsApp and calls suit many Saudi businesses because customers expect a quick conversation, while a landing page or form can add proof and detail for larger decisions such as property or B2B services. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in Saudi Arabia, or should we use Snapchat, TikTok or LinkedIn?",
        answer:
          "Meta reaches a large share of Saudi social media users, but Snapchat and TikTok are widely used too, and LinkedIn can suit senior B2B buyers in the Eastern Province's energy and industrial sectors. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another platform should lead.",
      },
      {
        question: "Can you advertise a clinic, dental practice or beauty centre in Al Khobar?",
        answer:
          "Yes, within the rules. Health advertising is regulated, and requirements differ between facilities, practitioners and products, so we ask for your approvals and licences, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to message or book, and on how quickly your team replies.",
      },
      {
        question: "Can Meta Ads work for restaurants, cafés and hospitality near the Corniche?",
        answer:
          "They can, when the offer and timing are right. We focus on visits, orders and Google Maps actions rather than likes, and we plan around weekends, Ramadan, school holidays and the summer heat, which changes when people go out. Because Al Khobar also draws visitors travelling to and from Bahrain, we test whether a broader audience is worth reaching for your venue.",
      },
      {
        question: "Can Meta Ads work for B2B and industrial companies in the Eastern Province?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a quote, site visit, demo or consultation, and are judged on lead relevance and cost to win a customer, not on form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "Can you run Meta Ads for real estate in Al Khobar and the Eastern Province?",
        answer:
          "Yes, once the advertising licence requirements are in place. Real estate ads in Saudi Arabia must carry the advertising licence number, so we ask for your licence details before we build creative. Rules on non-Saudi property ownership have also been changing, so we plan messages carefully and you should confirm current rules with your own adviser.",
      },
      {
        question: "We sell online. How do you handle cash on delivery and local payment methods?",
        answer:
          "Saudi shoppers use mada, Apple Pay, STC Pay, buy-now-pay-later options such as Tabby and Tamara, and cash on delivery. We review how these appear in your tracking and, where your data allows, report confirmed and delivered orders separately from orders placed, so you can judge campaigns on real sales. Checkout changes are scoped with you separately.",
      },
      {
        question: "What Saudi advertising and data rules should we know about?",
        answer:
          "Several can apply depending on what you sell. Saudi Arabia's Personal Data Protection Law requires consent before personal data is used for marketing. Real estate ads need a valid advertising licence number. Health services and regulated products have approval requirements. Working with influencers can require licensed advertisers. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, show-up rates, delivered orders or sales usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around events such as Ramadan and Eid. We don't promise a fixed timeline.",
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
    h2: "Let's work out what your Meta Ads management in Al Khobar needs next",
    body: "Tell us what you're selling, who you want to reach across Al Khobar and Greater Dammam, and what isn't working yet. As your Meta Ads agency in Al Khobar, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Al Khobar · Facebook and Instagram advertising",
  },
};

export default khobarMetaAds;