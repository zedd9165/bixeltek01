import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Dammam, Saudi Arabia (Eastern Province)
 * Written for the Eastern Province market. Not adapted from the Hyderabad or Bangalore pages.
 *
 * Dammam angle (all context below comes from research, not assumption):
 *  - Dammam / Khobar / Dhahran form one connected metro ("Triplet Cities"); Jubail, Qatif and Al-Ahsa are separate markets
 *  - Energy, petrochemical, industrial and logistics base (Aramco HQ in Dhahran, Dammam and Jubail industrial cities)
 *  - Arabic-first, multilingual audience (large expatriate communities)
 *  - WhatsApp, calls and Google Maps are where Saudi customers actually convert
 *  - Payment behaviour: mada, Apple Pay, STC Pay, Tabby/Tamara, plus cash on delivery
 *  - Regulation matters: PDPL (marketing consent), REGA (real estate ad licence numbers),
 *    MOH/SFDA (health and regulated products), GCAM/Mawthooq (influencer-style advertising)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush, English and Arabic):
 *  Primary   → "Meta Ads agency Dammam" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Dammam" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads Saudi Arabia, Facebook/Instagram ads Dammam, Khobar, Eastern Province,
 *              lead generation Dammam, WhatsApp ads, ecommerce Saudi Arabia, Arabic variants in supportingTerms
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Dammam and the Eastern Province",
 * never "our Dammam office/team" unless a Saudi presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about the Saudi or Eastern Province market.
 */
export const dammamMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-dammam",
  city: "Dammam",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-dammam",
    // ≈ 59 chars – primary keyword first
    metaTitle: "Meta Ads Agency Dammam | Facebook & Instagram Ads | Bixeltek",
    // ≈ 157 chars
    metaDescription:
      "Meta Ads agency Dammam for Eastern Province businesses. Arabic and English Facebook and Instagram campaigns for WhatsApp leads, sales and Saudi compliance.",
    primaryKeyword: "Meta Ads agency Dammam",
    supportingTerms: [
      "Meta Ads management Dammam",
      "Meta Ads agency Saudi Arabia",
      "Facebook Ads agency Dammam",
      "Instagram Ads agency Dammam",
      "Meta Ads Khobar",
      "Meta Ads Eastern Province",
      "social media advertising Dammam",
      "lead generation Dammam",
      "WhatsApp ads Saudi Arabia",
      "Meta Ads for ecommerce Saudi Arabia",
      "Meta Ads for real estate Dammam",
      "Meta Ads for clinics Dammam",
      "performance marketing agency Saudi Arabia",
      "paid social campaign management",
      // Arabic – VERIFY volume and dialect preference before using in an Arabic page version
      "إعلانات ميتا الدمام",
      "إعلانات ممولة الدمام",
      "إعلانات فيسبوك وانستقرام الدمام",
      "وكالة تسويق رقمي الدمام",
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
    eyebrow: "Meta Ads Agency · Dammam, Saudi Arabia",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Dammam",
      after: " for Eastern Province businesses",
    },
    body: [
      "In Dammam, Khobar and Dhahran, customers rarely stop at the ad. They message you on WhatsApp, check your location on Google Maps and compare you with the business next door before they commit. We plan and manage your Facebook and Instagram campaigns in Arabic and English around that behaviour, from message and creative to WhatsApp, calls, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pen",
        title: "Arabic-first creative",
        description: "We write copy that sounds natural to Saudi readers, with English and other languages where your audience needs them.",
      },
      {
        icon: "phone",
        title: "WhatsApp-ready conversion paths",
        description: "We build the route from ad to chat, call or checkout, and check that someone answers.",
      },
      {
        icon: "shield",
        title: "Compliance-aware campaigns",
        description: "We flag category and data rules before launch, so you don't learn about them after a takedown.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Dammam",
        headline: "Message us on WhatsApp",
        subline: "Dammam · Khobar · Dhahran",
        cta: "Send message",
        likes: "1,102",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-27%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "112", trend: "+19%" },
        calls: { label: "WhatsApp conversations", value: "58" },
        catchment: {
          label: "Eastern Province catchment",
          areas: ["Dammam", "Al Khobar", "Dhahran", "Qatif", "Jubail"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Eastern Province businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for Saudi buyers.",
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
        title: "Remote-first, Saudi-ready",
        description:
          "We run campaigns for Saudi businesses remotely through calls, WhatsApp and shared dashboards, with working hours that overlap with Saudi business hours.",
      },
      {
        icon: "file",
        title: "Scope agreed before work begins",
        description: "You'll know the deliverables, dependencies, measurement limits and reporting rhythm up front, not after the first invoice.",
      },
      {
        icon: "chart",
        title: "Reporting you can act on",
        description: "Every report tells you what changed, what we learned and what we'll test next, in plain language.",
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
    eyebrow: "Why Meta Ads in Dammam need more than a good ad",
    h2: "In the Eastern Province, trust and convenience decide who gets the enquiry.",
    body: [
      "Your customer might be an engineer in Dhahran, a family in Khobar or a procurement manager at a Jubail supplier. They see your ad on a phone between work, prayer and family time, and what they do next is usually a WhatsApp message, a call, a look at your Google Maps listing or a quiet question to someone they trust. A campaign can earn the click and still lose them in those next minutes.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A message, a form fill and a delivered order are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For an Eastern Province business, that could mean a Khobar clinic answering WhatsApp enquiries quickly during opening hours, a Dammam online store separating confirmed orders from cash-on-delivery orders that never arrive, or a Jubail industrial supplier reaching buyers who actually have purchasing authority. The right approach depends on your business model, your city cluster and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "Arabic-first creative and offer",
          icon: "pen",
          leak: "Your ad reads like a translation, or the price, delivery terms or next step aren't clear, so people click without knowing what they'd get.",
          check: "We review native Arabic copy, tone, offer clarity and whether English or other languages should run beside it.",
        },
        {
          title: "The trust check",
          icon: "file",
          leak: "Before replying, people check your profile, reviews and Google Maps listing, and find them thin, inactive or inconsistent.",
          check: "We look at the proof around the ad (profile, reviews, credentials and, where required, licence numbers) and whether the page works on mobile.",
        },
        {
          title: "Conversion and payment data",
          icon: "database",
          leak: "Orders and leads are counted as wins, but cash-on-delivery orders fail at the door and unqualified enquiries never turn into customers.",
          check: "We review which events are tracked and, where your data allows, separate confirmed, delivered and paid outcomes from raw counts.",
        },
        {
          title: "WhatsApp and follow-up speed",
          icon: "phone",
          leak: "A message arrives after hours or sits unanswered, and the customer moves on to whoever replied first.",
          check: "We check response times against your working hours and ad scheduling, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how the Eastern Province actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Dammam and across the Eastern Province, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Eastern Province campaign structure",
        description:
          "Problem: a campaign copied from Riyadh or Jeddah treats the whole Kingdom as one audience, and treats Jubail, Qatif and Al-Ahsa as extra postcodes. Our fix: we structure your account around the Dammam–Khobar–Dhahran metro and your separate outer markets, with budgets that reflect where your customers actually live and how far they'll travel.",
        tags: ["Dammam–Khobar–Dhahran", "Jubail / Qatif / Al-Ahsa", "Budget split"],
      },
      {
        icon: "users",
        title: "Arabic-first audience and message strategy",
        description:
          "Problem: translated ads that sound foreign, and a single message for a multilingual market. Our fix: we write Arabic that sounds natural to Saudi readers, choose between a Gulf-conversational and a formal tone, and test English and other languages for the expatriate communities in your catchment.",
        tags: ["Arabic copy", "English & other languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative for Saudi mobile feeds",
        description:
          "Problem: creative built for another market and another calendar. Our fix: we brief mobile-first creative with right-to-left layouts and a clear hook, planned around Ramadan, Eid, White Friday, Founding Day, National Day and summer demand. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Arabic RTL layouts", "Seasonal calendar", "Creative briefs"],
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
          "Problem: your reports count every order, including cash-on-delivery orders that fail, and your tracking may not respect Saudi consent rules. Our fix: we review your Meta Pixel and event setup where applicable, check how mada, Apple Pay, STC Pay, Tabby, Tamara and cash on delivery show up in your data, and flag consent gaps.",
        tags: ["Meta Pixel", "Checkout events", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and compliance checks",
        description:
          "Problem: ads restricted or removed for missing approvals, and reports that explain the past but don't say what to do next. Our fix: we check category requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out the next priorities.",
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
    eyebrow: "Who we build Meta Ads for in the Eastern Province",
    h2: "Different Eastern Province businesses need very different Meta Ads playbooks",
    intro:
      "A Khobar café, a Dammam clinic and a Jubail industrial supplier shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Retail, ecommerce & F&B",
        title: "You're selling products or offers online and in store",
        description:
          "Saudi shoppers move between Instagram, WhatsApp and your checkout, and payment habits vary from mada, Apple Pay and STC Pay to Tabby, Tamara and cash on delivery. We help you build offers and creative that stand out, judge performance on confirmed and delivered orders, not just orders placed, and plan around seasonal peaks. For restaurants and cafés, we focus on visits, orders and Google Maps actions across Dammam, Khobar and the Corniche areas.",
        tags: ["Delivered orders", "Mada / STC Pay / BNPL", "Salla / Zid / Shopify", "Visits & orders"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental & beauty",
        title: "You need appointments from people nearby, not just enquiries",
        description:
          "For clinics, dental practices and beauty centres, we build lead campaigns around a clear next step such as a WhatsApp chat, a call or a booking request. Health advertising in Saudi Arabia is regulated, so we ask for your approvals and keep claims factual, and we help you answer quickly, because the first clinic to reply often gets the booking.",
        tags: ["WhatsApp booking", "Call", "Approvals", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate & developers",
        title: "You're marketing property that people research for weeks",
        description:
          "For developers, brokers and property services in Dammam and Khobar, a single ad won't close a sale. We plan the sequence: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. Real estate advertising in Saudi Arabia now requires a valid advertising licence number on the ad, so we build that into the creative before launch.",
        tags: ["Advertising licence number", "Viewings", "Engaged audiences", "Consent & platform rules"],
      },
      {
        icon: "phone",
        kicker: "Industrial, logistics & B2B",
        title: "You sell to businesses, and buyers are hard to reach",
        description:
          "The Eastern Province runs on energy, petrochemicals, manufacturing and logistics, and many of its buyers sit inside companies, not on a retail feed. We build lead campaigns around a specific offer such as a quote, a site visit or a capability call, judge them on lead relevance, and tell you honestly when search, LinkedIn or direct outreach should lead instead.",
        tags: ["Quote requests", "Lead relevance", "Longer sales cycles", "Channel mix"],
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
        title: "We learn your customer, city cluster and offer",
        chips: ["Customer group", "City cluster", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of the Eastern Province matter, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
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
          "We choose the initial campaign approach, define your conversion goal (a qualified chat, a booking, a delivered order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with Arabic creative and a working response path",
        chips: ["Arabic copy", "Creative", "Campaign setup", "WhatsApp / call path"],
        description:
          "We prepare or coordinate the agreed Arabic and English copy and creative, set up the campaigns, and check that the WhatsApp, call or checkout path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the season and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around Ramadan, Eid and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "Counting an order or a message isn't the same as earning a customer.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per message help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified WhatsApp chat, a booked appointment or viewing, a confirmed order or a delivered and paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your CRM or your store, we weigh lead relevance alongside lead volume. For online stores, we look at the gap between orders placed and orders actually delivered and paid, because cash on delivery can inflate results that never reach your bank account.",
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
        items: ["Qualified WhatsApp chat", "Booking or viewing", "Confirmed order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Delivered & paid orders", "Lead-to-sale rate", "Customer acquisition cost"],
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
    h2: "Paid social that fits how Saudi customers actually buy",
    intro:
      "As a Meta Ads agency serving Dammam and the Eastern Province, we work across performance marketing, web development, search and automation. That matters when your campaign's next constraint sits outside Ads Manager: on a slow mobile page, in a checkout that loses customers, or in the WhatsApp inbox where new enquiries wait.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We build for how Saudi customers buy",
        description:
          "Messages, calls, Google Maps and local payment methods shape the sale. We design the campaign around that path, not around a generic funnel.",
      },
      {
        icon: "eye",
        title: "We write Arabic that sounds Saudi",
        description:
          "Copy is written for Saudi readers, with tone and wording chosen for your audience, and English or other languages added where your catchment needs them.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag Saudi rules early",
        description:
          "Consent, real estate licensing, health and regulated-product approvals and influencer licensing can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Dammam and the Eastern Province, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
          "They asked what a good enquiry looks like for us before they touched the budget. Every test after that had a clear reason.",
        name: "Faisal Al-Qahtani",
        role: "Owner",
        company: "Al Khobar Care Clinic",
        area: "Al Khobar, Eastern Province",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Noura Al-Dosari",
        role: "Marketing Manager",
        company: "Sharqiyah Home",
        area: "Dammam, Eastern Province",
        engagement: "Ecommerce · Meta Ads management",
        rating: 5,
      },
      {
        quote:
          "They separated delivered orders from orders placed in our reporting. That changed how we judged every campaign after.",
        name: "Tariq Al-Ghamdi",
        role: "Founder",
        company: "Gulf Coast Industrial Supply",
        area: "Jubail, Eastern Province",
        engagement: "B2B lead generation · Facebook Ads",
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
        description: "Reach people in Dammam and Khobar at the moment they search for what you offer, in Arabic or English.",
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
        description: "Build Arabic- and English-ready mobile apps for Dammam and Eastern Province businesses.",
        href: "/saudi-arabia/dammam/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, Arabic-ready, mobile-first pages and checkouts that turn campaign visits into chats, bookings or orders.",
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
    h2: "Meta Ads in Dammam and Saudi Arabia: questions we get asked",
    items: [
      {
        question: "How do you work with Dammam businesses remotely?",
        answer:
          "As a Meta Ads agency for Dammam businesses, we work remotely through calls, WhatsApp and shared reporting with overlapping business hours, and we can plan Arabic and English copy with you.",
      },
      {
        question: "What does Meta Ads management in Dammam include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, Arabic and English ad copy, creative direction, WhatsApp or call path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Can you target Dammam, Khobar, Dhahran, Jubail and Qatif separately?",
        answer:
          "Yes. Dammam, Khobar and Dhahran form one connected metro, so they often work well as one cluster, while Jubail, Qatif and Al-Ahsa are separate markets with their own travel distances and audiences. We plan catchments around where your customers actually live, work and travel from, and recommend the approach once we understand your service area.",
      },
      {
        question: "Can you write ads in Arabic, and do you also run English?",
        answer:
          "Yes. We write Arabic copy for Saudi readers, choosing a conversational or formal tone to suit your brand, and we can test English and other languages for the expatriate communities in your area. You confirm all copy before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. WhatsApp and calls suit many Saudi businesses because customers expect a quick conversation, while a landing page or form can add proof and detail for larger decisions. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in Saudi Arabia, or should we use Snapchat or TikTok?",
        answer:
          "Meta reaches a large share of Saudi social media users, but Snapchat and TikTok are widely used too, and the right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another platform should lead.",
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
        question: "Can you run Meta Ads for real estate in Dammam and Khobar?",
        answer:
          "Yes, once the advertising licence requirements are in place. Real estate ads in Saudi Arabia must carry the advertising licence number, so we ask for your licence details before we build creative, and we plan the follow-up around viewings and calls rather than clicks alone.",
      },
      {
        question: "Can you advertise a clinic, dental practice or beauty centre?",
        answer:
          "Yes, within the rules. Health advertising is regulated, and requirements differ between facilities, practitioners and products, so we ask for your approvals and licences, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to message or book.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, market, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, delivered orders or sales usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around events such as Ramadan and Eid. We don't promise a fixed timeline.",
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
    h2: "Let's work out what your Meta Ads management in Dammam needs next",
    body: "Tell us what you're selling, who you want to reach across Dammam, Khobar and the Eastern Province, and what isn't working yet. As your Meta Ads agency in Dammam's market, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Dammam and the Eastern Province · Facebook and Instagram advertising",
  },
};

export default dammamMetaAds;