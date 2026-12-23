import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Riyadh, Saudi Arabia
 * Written for the capital's market. Not adapted from the Hyderabad, Bangalore or Dammam pages.
 *
 * Riyadh angle (context below comes from research, not assumption):
 *  - The capital: Saudi and international brands, startups and regional headquarters all compete for the same audiences
 *  - A very large, spread-out city: north (Hittin, Al Malqa, Al Yasmin), central business (Olaya, KAFD),
 *    heritage and new development (Diriyah, Qiddiya, New Murabba), historic south (Al Malaz, Al Murabba)
 *  - Riyadh Metro (opened December 2024) is changing how people move between Olaya, KAFD and the corridors
 *  - Professional, B2B and decision-maker audiences (corporate, fintech, SaaS, regional offices)
 *  - Real estate is shifting: REGA advertising licence numbers are required on ads (rules effective May 2026),
 *    and non-Saudi property ownership opened in designated Riyadh zones from January 2026
 *  - Arabic-first, with a large English-speaking professional and expatriate audience
 *  - WhatsApp, calls and Google Maps are where Saudi customers actually convert
 *  - Regulation matters: PDPL (marketing consent), REGA, MOH/SFDA (health and regulated products),
 *    GCAM/Mawthooq (influencer-style advertising)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush, English and Arabic):
 *  Primary   → "Meta Ads agency Riyadh" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Riyadh" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency Saudi Arabia, Facebook/Instagram ads Riyadh, lead generation Riyadh,
 *              WhatsApp ads, startups / real estate / clinics Riyadh, Arabic variants in supportingTerms
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Riyadh from Hyderabad",
 * never "our Riyadh office/team" unless a Saudi presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Riyadh or the Saudi market. Property-ownership and advertising rules were still being detailed
 * at the time of writing – VERIFY current wording before publishing.
 */
export const riyadhMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-riyadh",
  city: "Riyadh",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-riyadh",
    // ≈ 58 chars – primary keyword first
    metaTitle: "Meta Ads Agency Riyadh | Facebook & Instagram Ads | Bixeltek",
    // ≈ 158 chars
    metaDescription:
      "Meta Ads agency Riyadh for brands, startups and growing businesses. Arabic and English Facebook and Instagram campaigns built for WhatsApp leads and real sales.",
    primaryKeyword: "Meta Ads agency Riyadh",
    supportingTerms: [
      "Meta Ads management Riyadh",
      "Meta Ads agency Saudi Arabia",
      "Facebook Ads agency Riyadh",
      "Instagram Ads agency Riyadh",
      "social media advertising Riyadh",
      "lead generation Riyadh",
      "WhatsApp ads Saudi Arabia",
      "Meta Ads for startups Riyadh",
      "Meta Ads for real estate Riyadh",
      "Meta Ads for clinics Riyadh",
      "Meta Ads for ecommerce Saudi Arabia",
      "performance marketing agency Riyadh",
      "paid social campaign management",
      // Arabic – VERIFY volume and dialect preference before using in an Arabic page version
      "إعلانات ميتا الرياض",
      "إعلانات ممولة الرياض",
      "إعلانات فيسبوك وانستقرام الرياض",
      "وكالة تسويق رقمي الرياض",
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
    eyebrow: "Meta Ads Agency · Riyadh, Saudi Arabia",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Riyadh",
      after: " for startups and growing businesses",
    },
    body: [
      "In Riyadh, national brands, fast-growing startups and international regional offices all compete for the same phones. Getting seen is the easy part. Getting the right person in Olaya, Al Malqa, KAFD or Diriyah to message you, book or buy is the hard part. We plan and manage your Facebook and Instagram campaigns in Arabic and English around that reality, from message and creative to WhatsApp, calls, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "eye",
        title: "Built to stand out in a crowded feed",
        description: "We write the hook, offer and proof so you don't blend into every other brand in the capital.",
      },
      {
        icon: "pin",
        title: "District-level planning",
        description: "Riyadh is huge, so we plan by district and travel distance, not as one blended audience.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to WhatsApp, call or checkout, and check that someone answers.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Riyadh",
        headline: "Book a visit or message us",
        subline: "Olaya · Al Malqa · KAFD",
        cta: "Send message",
        likes: "1,386",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-31%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "146", trend: "+22%" },
        calls: { label: "WhatsApp conversations", value: "73" },
        catchment: {
          label: "Riyadh districts",
          areas: ["Olaya", "Al Malqa", "Hittin", "KAFD", "Diriyah"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Riyadh businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for the capital's buyers.",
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
        title: "Remote-first, Riyadh-ready",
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
    eyebrow: "Why Meta Ads in Riyadh need more than a good ad",
    h2: "In Riyadh, the enquiry goes to whoever feels most credible.",
    body: [
      "Your customer might be a finance professional in KAFD, a family in Al Malqa, a founder in Olaya or a visitor exploring Diriyah. Most of them have seen dozens of ads today. Before they reply, they check your Instagram profile, your reviews and your Google Maps listing, and they compare you with two or three alternatives. A campaign can win the click and still lose the enquiry in that credibility check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A message, a form fill and a confirmed sale are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Riyadh business, that could mean a dermatology clinic in Al Nakheel reaching people who can realistically travel to it, a SaaS company in KAFD attracting decision-makers instead of curious sign-ups, or a property developer showing a valid advertising licence number before it asks for a viewing. The right approach depends on your business model, your district and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The crowded feed",
          icon: "pen",
          leak: "Your ad looks like every national and international brand around it, so people scroll past or click out of curiosity, not intent.",
          check: "We review your Arabic hook, offer and creative against what your audience already sees, and test angles to find what earns the right click.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before replying, people open your profile, reviews and Google Maps listing, and find them thin, inactive or inconsistent.",
          check: "We look at the proof around the ad (profile, reviews, credentials and, where required, licence numbers) and whether your page works on mobile.",
        },
        {
          title: "District and distance",
          icon: "database",
          leak: "Your ad reaches people across a city that takes a long time to cross, and they won't travel that far for your clinic, showroom or café.",
          check: "We check your catchment by district, travel time and customer group, and whether budget follows where real customers live and work.",
        },
        {
          title: "WhatsApp and follow-up speed",
          icon: "phone",
          leak: "A message arrives after hours or sits unanswered, and the customer goes with whoever replied first.",
          check: "We check response times against your working hours and ad scheduling, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Riyadh actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Riyadh, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "District and corridor campaign structure",
        description:
          "Problem: one citywide campaign treats Hittin, Olaya, Diriyah and the south as the same audience, and spends where nobody will travel. Our fix: we structure your account around the districts and customer groups that matter to you, including the newer areas and the corridors people use daily since Riyadh Metro opened, with budgets that follow realistic travel and delivery reach.",
        tags: ["District catchments", "Corridors", "Budget split"],
      },
      {
        icon: "users",
        title: "Arabic-first and bilingual audience strategy",
        description:
          "Problem: Arabic that reads like a translation for Saudi customers, and Arabic-only messages for professional and expatriate audiences who work in English. Our fix: we write Arabic that sounds natural to Saudi readers, choose a conversational or formal tone for your brand, and test English and other languages where your audience works and shops in them.",
        tags: ["Arabic copy", "English & other languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that holds its own against national brands",
        description:
          "Problem: a modest budget and generic creative against advertisers with much larger ones. Our fix: we brief mobile-first creative with right-to-left layouts, a strong first-second hook and visible proof, planned around Ramadan, Eid, White Friday, Founding Day, National Day and Riyadh Season. Video, photography and high-volume production are confirmed separately in scope.",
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
    eyebrow: "Who we build Meta Ads for in Riyadh",
    h2: "Different Riyadh businesses need very different Meta Ads playbooks",
    intro:
      "A café on Tahlia Street, a fintech in KAFD and a developer in Diriyah shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Retail, ecommerce, F&B & hospitality",
        title: "You're selling to shoppers who compare every option",
        description:
          "Riyadh shoppers choose between local brands, international names and fast delivery in one scroll. We help you build offers and creative that stand out, judge performance on confirmed and delivered orders, not just orders placed, and plan around peaks like Ramadan, White Friday and Riyadh Season. For restaurants, cafés and venues in areas like Tahlia Street and Al Sulaimaniyah, we focus on visits, orders and Google Maps actions.",
        tags: ["Delivered orders", "Mada / STC Pay / BNPL", "Salla / Zid / Shopify", "Visits & orders"],
      },
      {
        icon: "phone",
        kicker: "Startups, SaaS, fintech & B2B",
        title: "You need decision-makers, not just sign-ups",
        description:
          "Riyadh is where many companies base their regional teams and where many Saudi startups are built. We build lead campaigns around a specific offer such as a demo, trial, webinar or consultation, aimed at professionals in areas like KAFD and Olaya. We judge them on lead relevance and your cost to win a customer, and tell you honestly when search, LinkedIn or direct outreach should lead instead.",
        tags: ["Demo / trial", "Lead relevance", "CAC", "Channel mix"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, developers & PropTech",
        title: "You're marketing property in a market that is opening up",
        description:
          "Riyadh property decisions take weeks, so we plan the sequence: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. Real estate ads in Saudi Arabia must carry a valid advertising licence number, and non-Saudi ownership has opened in designated Riyadh zones since January 2026, so we build licence details and the right audience into the creative before launch, and you confirm the final rules with your own adviser.",
        tags: ["Advertising licence number", "Viewings", "Engaged audiences", "Consent & platform rules"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, beauty, education & services",
        title: "You need appointments from people who can actually come in",
        description:
          "For clinics, dental and dermatology practices, beauty centres, academies and other appointment-led services, we build lead campaigns around a clear next step such as a WhatsApp chat, a call or a booking. Health advertising in Saudi Arabia is regulated, so we ask for your approvals and keep claims factual, and we help you reply fast, because in a city this big the first business to answer often gets the booking.",
        tags: ["WhatsApp booking", "Call", "Approvals", "Response speed"],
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
          "We clarify who you want to reach, which parts of Riyadh matter to you, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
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
          "We prepare or coordinate the agreed Arabic and English copy and creative, set up campaigns by district or customer group, and check that the WhatsApp, call or checkout path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the calendar and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around Ramadan, Eid, Riyadh Season and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "In a busy auction, the advertiser who knows what each lead is worth wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per message help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified WhatsApp chat, a booked demo, a property viewing, a confirmed order or a delivered and paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your CRM or your store, we weigh lead relevance alongside lead volume. For B2B and property campaigns, where a sale takes weeks, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at the gap between orders placed and orders delivered and paid.",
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
        items: ["Qualified WhatsApp chat", "Demo, booking or viewing", "Confirmed order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Lead-to-sale rate", "Delivered & paid orders", "Customer acquisition cost"],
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
    h2: "Paid social for a market where everyone is advertising",
    intro:
      "As a Meta Ads agency serving Riyadh, we work across performance marketing, web development, search and automation. In a market this competitive, your campaign's next constraint is often outside Ads Manager: a slow mobile page, a checkout that loses customers, or a WhatsApp inbox where new enquiries wait. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the capital's competition",
        description:
          "You're competing with national and international advertisers, so we focus on what you control: your offer, proof, creative, audience structure and speed of reply.",
      },
      {
        icon: "eye",
        title: "We write Arabic that sounds Saudi, and English where it counts",
        description:
          "Copy is written for Saudi readers, with tone and wording chosen for your audience, and English added for the professional and expatriate audiences who work in it.",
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
      "We work with businesses across India, North America and Saudi Arabia, including Riyadh, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
        name: "Abdulaziz Al-Sulaiman",
        role: "Owner",
        company: "Nakheel Derma Clinic",
        area: "Al Nakheel, Riyadh",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Yara Al-Mansour",
        role: "Head of Growth",
        company: "Qimam Cloud",
        area: "KAFD, Riyadh",
        engagement: "B2B lead generation · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They separated delivered orders from orders placed in our reporting. That changed how we judged every campaign after.",
        name: "Bader Al-Mutairi",
        role: "Marketing Manager",
        company: "Diriyah Living",
        area: "Olaya, Riyadh",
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
        description: "Reach people in Riyadh at the moment they search for what you offer, in Arabic or English.",
        href: "/saudi-arabia/riyadh/google-ads-management",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the organic and Google Maps visibility people check before they message you.",
        href: "/saudi-arabia/riyadh/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build Arabic- and English-ready mobile apps for Riyadh businesses to retain customers and orders.",
        href: "/saudi-arabia/riyadh/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, Arabic-ready, mobile-first pages and checkouts that turn campaign visits into chats, bookings or orders.",
        href: "/saudi-arabia/riyadh/web-design-services",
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
    h2: "Meta Ads in Riyadh and Saudi Arabia: questions we get asked",
    items: [
      {
        question: "How do you work with Riyadh businesses remotely?",
        answer:
          "As a Meta Ads agency for Riyadh businesses, we work remotely through calls, WhatsApp and shared reporting with overlapping business hours, and we can plan Arabic and English copy with you.",
      },
      {
        question: "What does Meta Ads management in Riyadh include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, Arabic and English ad copy, creative direction, WhatsApp or call path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Why does advertising in Riyadh feel so competitive, and can you lower my costs?",
        answer:
          "Riyadh is where many national and international brands advertise, so the auction is busy and we can't change that or promise lower costs. What we can improve is what you control: offer clarity, Arabic creative, audience structure, proof, the page people land on and how fast you reply.",
      },
      {
        question: "Can you target districts like Olaya, Al Malqa, Hittin, KAFD or Diriyah?",
        answer:
          "Yes. Riyadh is large and spread out, so we plan catchments by district, travel time and customer group, from north Riyadh to the central business areas and newer developments. A clinic may need a tight radius, while an online brand may target the whole city or Kingdom. We'll recommend the approach once we understand your service area.",
      },
      {
        question: "Can you write ads in Arabic, and do you also run English?",
        answer:
          "Yes. We write Arabic copy for Saudi readers, choosing a conversational or formal tone to suit your brand, and we test English and other languages for professional and expatriate audiences who work and shop in them. You confirm all copy before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. WhatsApp and calls suit many Saudi businesses because customers expect a quick conversation, while a landing page or form can add proof and detail for larger decisions such as property or B2B services. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in Saudi Arabia, or should we use Snapchat, TikTok or LinkedIn?",
        answer:
          "Meta reaches a large share of Saudi social media users, but Snapchat and TikTok are widely used too, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another platform should lead.",
      },
      {
        question: "Can Meta Ads work for startups, SaaS and B2B companies in Riyadh?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a demo, webinar or consultation, and are judged on lead relevance and cost to win a customer, not on form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing.",
      },
      {
        question: "Can you run Meta Ads for real estate in Riyadh?",
        answer:
          "Yes, once the advertising licence requirements are in place. Real estate ads in Saudi Arabia must carry the advertising licence number, so we ask for your licence details before we build creative. Rules on non-Saudi property ownership also changed in January 2026, with designated zones in Riyadh, so we plan messages carefully and you should confirm current rules with your own adviser.",
      },
      {
        question: "Can you advertise a clinic, dental practice or beauty centre?",
        answer:
          "Yes, within the rules. Health advertising is regulated, and requirements differ between facilities, practitioners and products, so we ask for your approvals and licences, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to message or book.",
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
          "There's no single budget that suits every business. In a competitive market like Riyadh, it depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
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
    h2: "Let's work out what your Meta Ads management in Riyadh needs next",
    body: "Tell us what you're selling, who you want to reach across Riyadh and what isn't working yet. As your Meta Ads agency for Riyadh's competitive market, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Riyadh · Facebook and Instagram advertising",
  },
};

export default riyadhMetaAds;