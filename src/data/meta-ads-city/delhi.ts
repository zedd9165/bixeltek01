import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Delhi, India (Delhi NCR)
 * Written for Delhi and the wider NCR (Gurugram, Noida, Ghaziabad, Faridabad). Not adapted from the Vancouver,
 * Mississauga or Toronto pages, the Saudi pages or the Hyderabad and Bangalore pages. Indian / British spelling is used
 * on purpose (enquiries, neighbourhood), but "optimization" is kept with a z to match the rest of the site.
 *
 * Delhi angle (context below comes from research, not assumption):
 *  - Delhi NCR is not one market. It is Delhi plus Gurugram (Haryana), Noida / Greater Noida / Ghaziabad (Uttar Pradesh)
 *    and Faridabad (Haryana), served by the Delhi Metro, Rapid Metro, NCR corridors and heavy traffic. A buyer in Dwarka,
 *    Rohini, South Delhi or Noida will not travel everywhere. Plan by area, metro corridor and NCR city
 *  - Commercial clusters worth naming: Connaught Place, Karol Bagh, Lajpat Nagar, Sarojini Nagar, Chandni Chowk, Nehru Place,
 *    Saket, Greater Kailash, Dwarka, Rohini, Janakpuri, Pitampura, Mukherjee Nagar (exam-coaching hub), Okhla (industrial)
 *  - Language: Hindi and English are everyday languages, Punjabi and Urdu are widely spoken, and many buyers respond best to a
 *    Hindi-English mix ("Hinglish"). VERIFY with a native reader before running. The Hyderabad team likely covers Hindi,
 *    Urdu and Telugu natively: confirm which languages can really be written and reviewed in-house
 *  - Market saturation: the Delhi agency field is very crowded (Clutch lists well over a dozen pages of Delhi Facebook
 *    advertising agencies, and many "Meta Ads agency Delhi / Delhi NCR" pages already rank). So the primary phrase is contested.
 *    This page leans on specificity (lead quality, WhatsApp path, sector rules, three-state NCR) and answers "should we
 *    hire a Delhi-based agency?" openly. Confirm real volume and difficulty before locking keywords
 *  - Lead quality is the core Delhi pain: cheap form leads, wrong or duplicate numbers, price-shoppers, no-shows. WhatsApp
 *    and calls are the main conversion paths in India (opposite of the Canada pages). Click-to-WhatsApp, Instant Forms
 *    and landing pages should all be discussed
 *  - Regulation (flag only, never legal advice; VERIFY all of it before publishing):
 *      · ASCI code applies to ads in India; ASCI reports have repeatedly flagged healthcare and real estate as heavily
 *        violative categories, and digital platforms account for nearly all violations. ASCI also proposed stricter
 *        food / health-claim rules in December 2026 (proposal, not final)
 *      · Healthcare: the National Medical Commission issued Guidelines on Ethical Advertising and Public Communication
 *        for doctors / hospitals; enforcement across states is uneven. VERIFY current status and scope
 *      · Real estate: RERA applies by state. NCR spans Delhi (Delhi RERA), Haryana (HRERA, Gurugram / Faridabad) and Uttar
 *        Pradesh (UP RERA, Noida / Ghaziabad). Ads generally need the project's RERA registration details; brokers need
 *        their own agent registration; QR-code rules vary by state. VERIFY per state; avoid naming penalties in copy
 *      · Data: the DPDP Act, 2023 and DPDP Rules, 2025 (notified 13/14 Nov 2025) are phased. Consent-manager rule from
 *        13 Nov 2026; core notice / consent obligations scheduled from about 13 May 2027. TRAI's telecom commercial
 *        communication rules (DND, DLT scrubbing, consent) already matter for SMS and calls. WhatsApp templates need
 *        opt-in. VERIFY all dates with a lawyer
 *      · Meta's Special Ad Categories for housing / credit do NOT currently restrict targeting in India the way they do in
 *        Canada / US: do not mention them on this page. VERIFY current Meta wording
 *  - Seasons and moments: wedding season (roughly Nov-Feb), Dhanteras and Diwali, Karwa Chauth, Navratri / Dussehra, Lohri,
 *    Holi, Raksha Bandhan, Eid, Durga Puja (CR Park), admission and exam cycles, Republic Day / Independence Day sales,
 *    summer heat, winter smog and GRAP restrictions (can affect construction, school schedules and footfall; VERIFY)
 *  - Ad account currency is INR for most; flag only if the client also sells in USD. D2C: COD and RTO (return-to-origin) matter
 *  - Time zone: same IST as Hyderabad. No time-gap messaging; say so plainly
 *  - Positioning: Bixeltek is Hyderabad-based, serving Delhi NCR remotely. Do NOT claim a Delhi office. Whether the team can
 *    travel to Delhi for key meetings is unconfirmed: copy does not promise it (VERIFY, then add if true)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush before locking).
 *  Selection basis: phrasing used by ranking Delhi / Delhi NCR agency pages, plus "agency", "management" and Facebook /
 *  Instagram variants. Track NCR city variants (Gurgaon, Noida) and sector long-tails, which are likely easier to win.
 *  Primary   → "Meta Ads agency Delhi" (title, meta description, H1, why intro, FAQ, final CTA body)
 *            → "Meta Ads management Delhi" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency Delhi NCR, Facebook Ads agency Delhi, Instagram Ads agency Delhi, paid social agency Delhi,
 *              social media advertising Delhi, lead generation Delhi, performance marketing agency Delhi,
 *              Meta Ads for clinics / education / real estate / D2C Delhi, Gurgaon and Noida variants
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Delhi NCR from Hyderabad",
 * never "our Delhi office/team" unless a Delhi presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Delhi or the Indian market. Platform-policy and regulatory wording changes often –
 * VERIFY current wording before publishing.
 */
export const delhiMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-delhi",
  city: "Delhi",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-delhi",
    // ≈ 59 chars – primary keyword first
    metaTitle: "Meta Ads Agency Delhi | Facebook & Instagram Ads | Bixeltek",
    // ≈ 158 chars
    metaDescription:
      "Meta Ads agency Delhi for clinics, education, real estate and D2C brands. Facebook and Instagram campaigns built for qualified leads, WhatsApp chats and sales.",
    primaryKeyword: "Meta Ads agency Delhi",
    supportingTerms: [
      "Meta Ads management Delhi",
      "Meta Ads agency Delhi NCR",
      "Facebook Ads agency Delhi",
      "Instagram Ads agency Delhi",
      "paid social agency Delhi",
      "social media advertising Delhi",
      "lead generation Delhi",
      "performance marketing agency Delhi",
      "Meta Ads for clinics Delhi",
      "Meta Ads for coaching institutes Delhi",
      "Meta Ads for real estate Delhi NCR",
      "Meta Ads for D2C brands India",
      "Meta Ads agency Gurgaon",
      "Meta Ads agency Noida",
      "WhatsApp lead generation Delhi",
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
    { section: "measurement" },
    { section: "testimonials" },
    { section: "logoStrip" }, // external – your existing client-logo marquee
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Agency · Delhi NCR, India",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Delhi",
      after: " for clinics, education, property and D2C brands",
    },
    body: [
      "Delhi NCR is not one market. It is Delhi, Gurugram, Noida, Ghaziabad and Faridabad, linked by metro lines and jammed roads, with a buyer in Dwarka behaving very differently from one in Saket or Sector 62. In almost every category there are dozens of competitors within a few kilometres, all running the same discount banner. Getting a lead is cheap. Getting a real, serious person who picks up the phone, replies on WhatsApp and turns up is the hard part. We plan and manage your Facebook and Instagram campaigns around that reality, from message and creative to chats, calls, bookings, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned by area, metro line and NCR city",
        description: "South Delhi, Dwarka, Rohini, Noida and Gurugram are different markets, so we plan by area, travel time and service zone, not one 'Delhi' audience.",
      },
      {
        icon: "eye",
        title: "Written the way your buyer speaks",
        description: "We write in the Hindi, Hinglish, Punjabi or English your customers actually use, and have a native reader check every line.",
      },
      {
        icon: "phone",
        title: "Leads your team can actually reach",
        description: "We build the path from ad to WhatsApp chat, call or booking, and check for wrong numbers, duplicates and slow replies before you pay for them.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · New Delhi",
        headline: "Book a free consultation",
        subline: "South Delhi · Dwarka · Noida · Gurugram",
        cta: "Chat on WhatsApp",
        likes: "1.2K",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-22%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "124", trend: "+19%" },
        calls: { label: "WhatsApp chats", value: "68" },
        catchment: {
          label: "Delhi NCR areas",
          areas: ["South Delhi", "Dwarka", "Rohini", "Noida", "Gurugram"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Delhi businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for a market where leads are cheap and attention is not.",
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
        title: "Same time zone, upfront about being remote",
        description:
          "Based in Hyderabad, we run Delhi NCR campaigns remotely on IST via video calls, WhatsApp, and shared dashboards—keeping approvals and fixes in your working day.",
      },
      {
        icon: "file",
        title: "Scope agreed before work begins",
        description: "Deliverables, dependencies, measurement limits and reporting rhythm are written down and agreed before any invoice arrives.",
      },
      {
        icon: "chart",
        title: "Reporting that tells you what to do next",
        description: "Every report says what changed, what we learned and what we'll scale, stop or test next, in plain language rather than a wall of metrics.",
      },
      {
        icon: "shield",
        title: "No guaranteed results, no rule-bending",
        description: "We won't promise leads, sales or ROAS, and we won't run campaigns that ignore Meta's policies, ASCI guidelines or the sector rules that apply to you.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Delhi need more than a good ad",
    h2: "In Delhi NCR, leads are easy to buy. The business that reaches a real, serious buyer first, on WhatsApp or a call, wins.",
    body: [
      "Whether your buyer is a Dwarka parent comparing coaching institutes, a Gurugram patient shortlisting clinics, or a Noida family checking a flat, they see the same discount banners all week—and check Google reviews and WhatsApp groups before messaging.",
      "We connect your ad objective to the audience, proof, reply path, and conversion data behind it so you can see where people drop off between a form fill, a connected call, a visit, and a paid order.",
    ],
    localNote:
      "For Delhi NCR, that means reaching patients within an easy metro ride, timing coaching around batch cycles, including RERA details on Gurugram or Noida property ads, or planning Karol Bagh retail around wedding season.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The discount-banner ad",
          icon: "pen",
          leak: "Your ad looks like the five other 'flat 30% off' ads in the same feed, with no clear reason to choose you over the clinic, institute or shop down the road.",
          check: "We review your hook, offer and imagery against what your audience already sees, and test angles built on real people, real places and proof you can stand behind.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before they message, people open your Google reviews, Instagram and website and find unanswered reviews, old posts or a page that is slow on a mid-range phone.",
          check: "We look at the proof around the ad (reviews, credentials, real photos and, where required, registration numbers) and whether your page loads fast on an ordinary Android phone.",
        },
        {
          title: "The fake and cold lead",
          icon: "database",
          leak: "Lead forms fill with wrong numbers, duplicates and price-shoppers, so your cost per lead looks great while your team chases people who never pick up.",
          check: "We check form design, number quality, duplicates and the share of leads that turn into real conversations, so you judge cost by conversations and conversions, not form fills.",
        },
        {
          title: "Reply speed, WhatsApp and the follow-up window",
          icon: "phone",
          leak: "A buyer messages at 8 p.m. or on a festival weekend, hears nothing until next day, and has already spoken to your competitor by then.",
          check: "We check response times against your hours and seasonal peaks, set up WhatsApp opt-in properly, and find where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Delhi NCR actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Delhi, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Area, metro and NCR-city structure",
        description:
          "Problem: one 'Delhi' campaign treats South Delhi, Dwarka, Rohini, Noida and Gurugram as the same audience, and spends where buyers won't travel or where you can't serve. Our fix: we structure your account around the areas, metro corridors and NCR cities that matter to you, with budgets that follow real travel time and your service zone.",
        tags: ["Areas & metro lines", "NCR cities", "Budget split"],
      },
      {
        icon: "users",
        title: "Hindi, Hinglish, Punjabi and English audience strategy",
        // VERIFY – confirm which languages the team can write and review before keeping the named languages in this line.
        description:
          "Problem: stiff formal English feels cold, textbook Hindi feels off, and machine-translated copy costs you trust. Our fix: we write in the register your buyer actually uses, test Hindi, Hinglish, Punjabi and English angles against each other, and have a native reader check the copy before it runs.",
        tags: ["Hindi & Hinglish", "Punjabi & English", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that doesn't look like everyone else's",
        description:
          "Problem: discount banners and stock photos that blend into the feed. Our fix: we brief mobile-first creative built on real people, places and results (within your sector's rules), planned around Dhanteras and Diwali, wedding season, Lohri, Holi, Raksha Bandhan, Navratri, Eid and admission cycles. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Real people & places", "Short video", "Festival calendar"],
      },
      {
        icon: "sliders",
        title: "WhatsApp, calls, forms and landing pages",
        description:
          "Problem: leads sit unanswered in a form or CRM, or buyers drop off because the path from ad to conversation has one step too many. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's click-to-WhatsApp, a call, an Instant Form with qualifying questions or a landing page, then monitor delivery and response.",
        tags: ["Click-to-WhatsApp", "Calls", "Qualifying forms"],
      },
      {
        icon: "scan",
        title: "Tracking, lead quality and consent review",
        description:
          "Problem: reports that count every form fill as progress, tracking weakened by browser and iOS privacy limits, duplicate or invalid leads, and follow-up by WhatsApp, SMS or call that may not meet consent and DND requirements. Our fix: we review your Meta Pixel and Conversions API setup where applicable, check lead-quality signals, and flag consent gaps as India's data-protection rules phase in.",
        tags: ["Pixel & CAPI", "Lead quality", "Consent & DND"],
      },
      {
        icon: "chart",
        title: "Reporting and sector-rule checks",
        description:
          "Problem: ads rejected or complained about because health, education, real estate or finance claims break Meta's policies or ASCI and sector rules, and reports that explain the past but don't say what to do next. Our fix: we check policy and claim requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Claim checks", "Spend & delivery", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM integrations, WhatsApp Business API setup and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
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
    eyebrow: "Who we build Meta Ads for in Delhi",
    h2: "Different Delhi businesses need very different Meta Ads playbooks",
    intro:
      "A Mukherjee Nagar coaching institute, a Saket dental clinic and a Gurugram apartment launch shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Coaching institutes, schools & study-abroad",
        title: "Stand out in a market with an institute in every lane",
        description:
          "Parents and students compare results, faculty, and fees before enquiring. We build campaigns around demo classes, counselling bookings, and admission windows—judged on show-ups and enrolments, with verifiable claims.",
        tags: ["Demo classes", "Counselling bookings", "Admission cycles", "Verifiable claims"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, hospitals, dental & wellness",
        title: "Reach nearby patients with compliant claims",
        // VERIFY – confirm NMC / ASCI / state council rules for each profession before naming them.
        description:
          "Healthcare ads face strict ASCI and NMC scrutiny. We build appointment and consultation campaigns aimed at areas patients can travel from, keep claims factual without outcome guarantees, and tighten reply speed.",
        tags: ["Appointments", "Consultations", "Professional rules", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, developers & PropTech",
        title: "Market property across three state regulators",
        // VERIFY – confirm Delhi RERA, HRERA and UP RERA advertising requirements (including QR codes) before publishing.
        description:
          "Delhi NCR spans Delhi, Haryana, and UP—each with its own RERA requirements. We plan RERA-ready creative and retargeting sequences toward site visits and WhatsApp chats, judged on visits and bookings.",
        tags: ["RERA-ready creative", "Site visits", "Launch campaigns", "Broker rules"],
      },
      {
        icon: "phone",
        kicker: "D2C, retail, wedding services & B2B",
        title: "Win in a market driven by festivals and price",
        description:
          "From Lajpat Nagar to Karol Bagh and Okhla, we plan offers around Diwali, wedding season, and sale peaks—judging D2C on contribution margin and blended CAC after COD cancellations and returns.",
        tags: ["Blended CAC", "COD & returns", "Wedding season", "Wholesale leads"],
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
        title: "We learn your customer, area and offer",
        chips: ["Customer group", "Areas", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of Delhi and the NCR your customers travel from, which language and tone they respond to, who you compete with within a few kilometres, and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running and what rules apply",
        chips: ["Account history", "Creative", "Lead quality", "Tracking", "Compliance"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and how leads are handled, and check which sector and advertising requirements apply to you, including accounts run by another agency.",
      },
      {
        phase: "Plan",
        title: "We agree the plan, the rules and the numbers that matter",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "We choose the initial campaign approach, define your conversion goal (a booking, a visit, an enrolment, a paid order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with real proof and a working reply path",
        chips: ["Copy", "Creative", "Campaign setup", "WhatsApp / call path"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by area or customer group, and check that the WhatsApp, call or checkout path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the season and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around Diwali, wedding season, admission cycles, summer and winter, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimization",
    h2: "In a market where leads are cheap and attention is crowded, the advertiser who tracks real conversations and conversions wins.",
    body: [
      "Platform metrics like reach, CPM, and CPL diagnose delivery, not business gain. We track verified enquiries, WhatsApp conversations, connected calls, visits, and paid orders.",
      "With your CRM or store feedback, we weigh lead quality alongside volume: show-ups for clinics and institutes, site visits for real estate, and contribution margin after COD cancellations and returns for D2C.",
      "India's DPDP rules, TRAI/DND telecom norms, WhatsApp opt-in, and browser privacy limits all affect tracking. Pixel, CAPI, and CRM integrations are scoped to your consent setup.", // VERIFY – DPDP dates, TRAI / DND wording and WhatsApp opt-in rules with a lawyer.
    ],
    layers: [
      {
        icon: "eye",
        label: "Platform metrics",
        caption: "Diagnostic signals, not the full picture",
        items: ["Reach & CPM", "Click-through rate", "Cost per lead"],
      },
      {
        icon: "click",
        label: "Agreed actions",
        caption: "The events that matter to you",
        items: ["Verified enquiry or call", "WhatsApp conversation", "Paid order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Show-up & enrolment rate", "Lead-to-sale rate", "Blended acquisition cost"],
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
    h2: "Paid social for a market where lead quality and fast replies win",
    intro:
      "Serving Delhi from Hyderabad across performance marketing, web development, search, and automation. In a crowded agency market, we compete on what happens after the click—fixing slow mobile pages, spam leads, and slow WhatsApp replies instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the area you actually serve",
        description:
          "We segment around metro corridors, Gurugram, Noida, and real travel times—focusing on offer, proof, creative, and follow-up speed.",
      },
      {
        icon: "eye",
        title: "We write the way your buyer speaks",
        description:
          "Direct, proof-led copy tested across Hindi, Hinglish, Punjabi, and English, reviewed by native readers.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Our web and automation teams connect the ad, landing page, WhatsApp or call path, and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag platform and sector rules early",
        description:
          "We flag Meta policies, ASCI, medical rules, Delhi/HRERA/UP RERA, and DPDP requirements before launch for your adviser to confirm.",
      },
    ],
    closingNote:
      "We're based in Hyderabad and work with businesses across India, North America and Saudi Arabia, including Delhi and the wider NCR, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Delhi NCR clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked how many enquiries turn into actual appointments before they touched the budget. Every test after that had a clear reason.",
        name: "Placeholder Name",
        role: "Clinic Director",
        company: "Placeholder Dental Clinic",
        area: "Saket, New Delhi",
        engagement: "Appointment leads · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "Our cost per lead looked great but half the numbers were wrong. They fixed the form and the follow-up, and the conversations became real.",
        name: "Placeholder Name",
        role: "Admissions Head",
        company: "Placeholder Coaching Institute",
        area: "Mukherjee Nagar, Delhi",
        engagement: "Lead generation · Instagram & Facebook Ads",
        rating: 5,
      },
      {
        quote:
          "They counted COD cancellations and returns, not just reported purchases. That changed where every rupee went.",
        name: "Placeholder Name",
        role: "Founder",
        company: "Placeholder D2C Brand",
        area: "Gurugram, Haryana",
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
        description: "Reach people across Delhi NCR at the moment they search for what you offer.",
        href: "/services/google-ads",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages that load on ordinary phones and turn campaign visits into chats, calls or orders.",
        href: "/services/web-design",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build fast, reliable iOS and Android apps tailored for Delhi NCR customers, bookings and repeat orders.",
        href: "/services/custom-app-development/mobile-app-development",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the Google Business Profile, reviews and 'near me' visibility people check before they enquire.",
        href: "/services/seo-services",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Create high-converting online stores with smooth UPI, COD and checkout flows for Delhi NCR and India-wide buyers.",
        href: "/services/ecommerce-development",
        verified: true,
      },
      {
        title: "Automation",
        description: "Connect tracking, WhatsApp and CRM workflows so your team can reply faster and measure real outcomes.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Delhi and Delhi NCR: questions we get asked",
    items: [
      {
        question: "Do you work with Delhi businesses if your team is in Hyderabad?",
        answer:
          "Yes. As a Meta Ads agency for Delhi businesses, we work remotely through video calls, WhatsApp and shared reporting, on the same Indian time as you, so approvals and fixes happen in your working day. If you need someone in your office every week, we're not the right fit, and we'll say so.",
      },
      {
        question: "What does Meta Ads management in Delhi include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, ad copy, creative direction, WhatsApp, call or form path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Should we hire a Delhi-based agency instead?",
        answer:
          "It's a fair question, because Delhi has a very large number of agencies. A local agency can meet you in person and may know your market well. Whoever you choose, ask who actually builds and manages your campaigns, how fees are structured, what the scope includes, how they handle lead quality, and for references at a budget like yours. Our case is clear scope, plain-language reporting and attention to the whole journey, including the page, reply path and measurement, not only the ad.",
      },
      {
        question: "Can you target Delhi, Gurugram, Noida, Ghaziabad and Faridabad?",
        answer:
          "Yes. Delhi NCR is several cities across three states, so we plan catchments by area, metro corridor, travel time and customer group rather than by city limits. A clinic may need a tight radius around South Delhi, while a coaching institute, D2C brand or exporter may target the whole NCR, North India or all of India. We'll recommend the approach once we understand where your customers come from.",
      },
      {
        question: "Can you run ads in Hindi, Hinglish or Punjabi?",
        // VERIFY – confirm which languages the team can write and review before keeping the named languages in this answer.
        answer:
          "Yes, where it makes commercial sense. Many Delhi buyers respond best to a natural Hindi and English mix, while Punjabi, Urdu and other communities may respond to their own language. We test different registers against each other, have a native reader check the copy, and you confirm everything before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. Click-to-WhatsApp suits quick questions and quotes, calls suit urgent services, instant forms with qualifying questions can filter out low-intent leads, and a landing page adds proof and detail for bigger decisions such as admissions, treatments or property. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Why do so many Meta leads never pick up, and how do you reduce that?",
        answer:
          "Cheap leads often include wrong numbers, duplicates, accidental taps and people only comparing prices. We tighten the form with qualifying questions, check number quality and duplicates, test creative that filters for serious intent, and judge campaigns on conversations and conversions rather than cost per lead alone. Slow follow-up also loses many good leads, so we look at your reply speed too. We can't promise every lead will answer, but we can show you where leads are lost.",
      },
      {
        question: "Do Meta Ads work in India, or should we use Google, YouTube or LinkedIn?",
        answer:
          "Meta reaches a very large audience across Facebook and Instagram and often suits consumer and local-service categories, but Google captures people already searching, YouTube builds trust through video, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Can you advertise coaching institutes, schools and study-abroad services?",
        answer:
          "Yes, with care. We build campaigns around demo classes, counselling sessions and campus visits, time them around admission cycles, and judge results on show-ups and enrolments. Claims about results, rankings and guaranteed placement are closely watched, so we keep them verifiable and ask what you can substantiate. You should confirm what applies to you with your own adviser.",
      },
      {
        question: "Can you advertise a clinic, hospital, dental practice or wellness centre?",
        answer:
          "Yes, within the rules. Healthcare is one of the most scrutinised ad categories in India, with ASCI guidelines and medical advertising rules that differ by profession, so we ask what applies to you, keep claims factual and avoid guaranteed-outcome language. We then focus on getting qualified people to book, and on how quickly your team replies.",
      },
      {
        question: "Can you run Meta Ads for real estate in Delhi, Gurugram and Noida?",
        answer:
          "Yes, with care. NCR projects fall under different state RERA authorities depending on where they are, and ads generally need the project's registration details, with brokers also needing their own. We build creative and audiences around those requirements, focus on site visits and bookings rather than raw enquiries, and you confirm the final rules with your legal adviser.",
      },
      {
        question: "We sell online. How do you handle COD, returns and profit reporting?",
        answer:
          "We review how purchases and checkout events appear in your tracking and, where your data allows, judge campaigns on contribution margin and blended acquisition cost, with cash-on-delivery cancellations and returns counted, not only reported purchases. Checkout and tracking changes are scoped with you separately.",
      },
      {
        question: "Can Meta Ads work for restaurants, wedding services and events?",
        answer:
          "They can, when the offer and timing are right. We focus on reservations, enquiries and bookings rather than likes, and plan around wedding season, Diwali, Lohri, long weekends and the summer and winter slumps. For venues and planners, we also look at how quickly enquiries get a reply, because couples usually contact several options at once.",
      },
      {
        question: "Can Meta Ads work for exporters, manufacturers and B2B companies?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a quote, demo, factory visit or consultation, and are judged on lead relevance and cost to win a customer, not form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "Can you advertise financial services, loans, insurance or immigration consultancies?",
        // VERIFY – confirm RBI / SEBI / IRDAI and immigration-agent rules and current Meta policy wording before publishing.
        answer:
          "In many cases, yes, but these categories are tightly regulated and platform policies are strict about misleading claims. We ask for your licence or registration details, keep promises accurate and avoid guaranteeing returns or approvals. You should confirm what applies to your business with the relevant regulator or your own adviser.",
      },
      {
        question: "What data, consent and advertising rules should we know about?",
        answer:
          "Several can apply depending on what you do. India's data-protection law is being phased in, with the main consent and notice obligations scheduled from 2027, telecom rules on commercial calls and messages already matter for SMS and calls, and WhatsApp messaging needs opt-in. ASCI guidelines cover ad claims, healthcare and real estate have their own advertising rules, and Meta has its own ad policies. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, show-up rates or profit usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around admissions, festivals and wedding season. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO and your Google Business Profile build the trust people check before they enquire. We assess each channel's contribution in the context of your customer journey and measurement.",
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
    h2: "Let's work out what your Meta Ads management in Delhi needs next",
    body: "Tell us what you're selling, which parts of Delhi NCR your customers come from and what isn't working yet. As your Meta Ads agency in Delhi, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why leads aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Delhi NCR from Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default delhiMetaAds;