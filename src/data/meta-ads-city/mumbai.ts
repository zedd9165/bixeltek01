import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Mumbai, Maharashtra, India
 * Written for Mumbai and the Mumbai Metropolitan Region (MMR). Not adapted from the Hyderabad, Bangalore, Saudi
 * (Riyadh, Al Khobar, Jeddah, Dammam) or Canadian (Toronto, Vancouver) pages.
 *
 * Mumbai angle (context below comes from research, not assumption):
 *  - A very crowded agency market: the Clutch directory alone lists roughly 295 firms under Mumbai Facebook advertising,
 *    so the primary phrase is HEAVILY contested. The page competes on honesty, scope and fit, and the keyword plan leans on
 *    vertical and suburb long-tail terms (real estate, clinics, D2C, Thane, Navi Mumbai). Confirm with real volume data
 *  - Mumbai is a long, thin city built around the suburban rail lines. Island city (Colaba, Fort, Nariman Point, Malabar Hill,
 *    Worli, Lower Parel), then the Western suburbs (Bandra, Andheri, Goregaon, Borivali), Central and Harbour suburbs
 *    (Dadar, Kurla, Ghatkopar, Chembur, Mulund), Powai, plus Thane and Navi Mumbai (Vashi, Nerul, Kharghar).
 *    Distance is measured in travel time, not kilometres. Plan by line, suburb and commute
 *  - Transport is changing: Metro Line 3 (Aqua Line, Colaba–Bandra–SEEPZ) opened fully in Oct 2025, more metro lines are
 *    opening in stages, and Navi Mumbai International Airport was inaugurated in Oct 2025. VERIFY the status of each before naming
 *    any line or opening date. Keep copy general ("new metro lines") unless confirmed
 *  - Languages: Marathi, Hindi, English and Gujarati all matter, plus others. VERIFY team capability before promising
 *    Marathi or Gujarati copy. Do not quote language-share figures without a source
 *  - Economy: BFSI and the financial district (BKC, Nariman Point), entertainment and media, jewellery and diamonds,
 *    D2C and fashion, startups, textiles, wholesale and export trading, hospitality, wedding and events, coaching classes,
 *    clinics and wellness
 *  - Real estate: MahaRERA requires the project registration number and a QR code in all advertising, including social media
 *    (QR code at top right, number in a font at least as large as contact details, penalty up to ₹50,000 – notification of
 *    April 2025). Meta property ads need the same. Redevelopment, SRA and ready-to-move vs under-construction are distinct
 *    buyer journeys. VERIFY current MahaRERA wording
 *  - Privacy: India's Digital Personal Data Protection Act, 2023, and the DPDP Rules, 2025 (notified 14 Nov 2025) phase in
 *    over about 18 months, so core consent-notice duties are expected to bite around May 2027. VERIFY the dates
 *  - Advertising codes: ASCI influencer and disclosure rules (clear "Ad" label; qualifications for health, nutrition and
 *    finance advice), SEBI/RBI/IRDAI rules for financial advertising, the Drugs and Magic Remedies Act and related rules
 *    for health claims. VERIFY exact scope for each category
 *  - Seasons: Ganesh Chaturthi, Navratri, Diwali, Gudi Padwa, Eid, Christmas (Bandra), Dahi Handi, wedding season, the
 *    monsoon (June to September) and the year-end sales
 *  - Click-to-WhatsApp, calls, instant forms and Google Business Profile reviews are where Mumbai customers convert.
 *    Cash on delivery and UPI shape ecommerce measurement (return-to-origin losses)
 *  - Time zone: Mumbai and Hyderabad share a time zone and a working week, so say that plainly
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush).
 *  Primary   → "Meta Ads agency Mumbai" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Mumbai" (scope intro, FAQ, final CTA H2)
 *  Secondary → Facebook Ads agency Mumbai, Instagram Ads agency Mumbai, performance marketing agency Mumbai,
 *              lead generation Mumbai, real estate / clinics / D2C Mumbai, Thane and Navi Mumbai variants,
 *              Hindi and Marathi variants in supportingTerms
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Mumbai from Hyderabad",
 * never "our Mumbai office/team" unless a Mumbai presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Mumbai or the Indian market. Regulatory and platform wording changes often –
 * VERIFY current wording before publishing.
 */
export const mumbaiMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-mumbai",
  city: "Mumbai",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-mumbai",
    // ≈ 56 chars – primary keyword first
    metaTitle: "Meta Ads Agency Mumbai | Facebook & Instagram Ads | Bixeltek",
    // ≈ 158 chars
    metaDescription:
      "Meta Ads agency Mumbai for real estate, clinics, D2C and finance brands. Facebook and Instagram campaigns built for WhatsApp leads, site visits and real sales.",
    primaryKeyword: "Meta Ads agency Mumbai",
    supportingTerms: [
      "Meta Ads management Mumbai",
      "Facebook Ads agency Mumbai",
      "Instagram Ads agency Mumbai",
      "performance marketing agency Mumbai",
      "social media advertising Mumbai",
      "lead generation Mumbai",
      "WhatsApp ads Mumbai",
      "Meta Ads for real estate Mumbai",
      "Meta Ads for clinics Mumbai",
      "Meta Ads for D2C brands India",
      "Meta Ads Thane and Navi Mumbai",
      "paid social campaign management",
      // Hindi and Marathi – VERIFY volume and spelling preference before using in a regional page version
      "मुंबई मेटा विज्ञापन एजेंसी",
      "फेसबुक विज्ञापन मुंबई",
      "फेसबुक जाहिरात मुंबई",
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
    eyebrow: "Meta Ads Agency · Mumbai, Maharashtra",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Mumbai",
      after: " for real estate, clinics, D2C and finance brands",
    },
    body: [
      "In Mumbai, your customer may live in Thane, work in BKC, shop in Bandra and reach all three on the same crowded local train. They scroll past hundreds of ads on the way, and they know three businesses like yours within the same few stops. Getting seen is the easy part. Getting the right person within a realistic commute to message you, visit or buy is the hard part. We plan and manage your Facebook and Instagram campaigns around that reality, from message and creative to WhatsApp, calls, site visits, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned by line, suburb and commute",
        description: "In Mumbai, a short distance can be a long journey, so we plan by suburb and travel time, not as one citywide audience.",
      },
      {
        icon: "eye",
        title: "Built to hold up in a very crowded feed",
        description: "We write the hook, offer and proof so you don't blend into every other brand fighting for the same thumbs.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to WhatsApp, call or site visit, and check that someone replies while the interest is still warm.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Mumbai",
        headline: "Book a visit or WhatsApp us",
        subline: "Andheri · Bandra · Powai",
        cta: "Send message",
        likes: "2,317",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-28%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "163", trend: "+24%" },
        calls: { label: "WhatsApp conversations", value: "84" },
        catchment: {
          label: "Mumbai areas",
          areas: ["Andheri", "Bandra", "Powai", "Thane", "Navi Mumbai"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Mumbai businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for Mumbai's buyers.",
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
        title: "Remote, in your time zone",
        description:
          "We're based in Hyderabad and run campaigns for Mumbai businesses through calls, WhatsApp and shared dashboards. We share your time zone and working week, so reviews and fixes happen in your business day, and if an in-person meeting would help, we can discuss it.",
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
        description: "We won't guarantee leads, sales or ROAS, and we won't run campaigns that ignore Meta's policies or Indian advertising and data rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Mumbai need more than a good ad",
    h2: "In Mumbai, your ad competes with every brand in the country. The enquiry goes to whoever feels credible and replies while interest is still warm.",
    body: [
      "Your customer might be a buyer in Powai comparing launches, a family in Borivali choosing a dentist, a shopper in Bandra scrolling between meetings or a founder in Lower Parel looking for a vendor. Most of them have seen dozens of ads before breakfast. Before they message you, they check your Instagram, your Google reviews and often a friend's opinion on WhatsApp. A campaign can win the click and still lose the enquiry in that credibility check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A WhatsApp message, a site visit and a confirmed sale are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Mumbai business, that could mean a dental clinic in Borivali reaching families who can reach it without a long commute, a developer in Thane showing its MahaRERA number and QR code exactly where the rules require them, or a D2C brand separating orders placed from orders actually delivered after cash on delivery returns. The right approach depends on your business model, your suburb and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The crowded scroll",
          icon: "pen",
          leak: "Your ad looks like every other brand on a commuter's phone, so people scroll past or tap out of curiosity, not intent.",
          check: "We review your hook, offer and creative against what your audience already sees, and test angles to find what earns the right tap, not just the cheapest one.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before replying, people open your Instagram, Google reviews and website, and find them thin, outdated or, for property, missing the registration details buyers look for.",
          check: "We look at the proof around the ad (reviews, credentials, real photos and, where required, registration numbers and QR codes) and whether your page works on mobile.",
        },
        {
          title: "Commute and catchment",
          icon: "database",
          leak: "Your ad reaches people across the metropolitan region who won't spend an hour on a train or in traffic to reach your clinic, showroom or café.",
          check: "We check your catchment by suburb, rail line and travel time, and whether budget follows where real customers live and work.",
        },
        {
          title: "Reply speed in a fast city",
          icon: "phone",
          leak: "A message lands during a monsoon commute or a festival rush and sits unanswered, and the customer chats with whoever replied first.",
          check: "We check response times against your hours, festival peaks and ad scheduling, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Mumbai actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Mumbai, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Suburb, rail-line and commute-based structure",
        description:
          "Problem: one 'Mumbai' campaign treats South Mumbai, the Western suburbs, Thane and Navi Mumbai as the same audience, and spends where nobody will travel. Our fix: we structure your account around the suburbs, rail corridors and customer groups that matter to you, including areas served by the newer metro lines, with budgets that follow realistic travel time.",
        tags: ["Suburb catchments", "Travel time", "Budget split"],
      },
      {
        icon: "users",
        title: "Hindi, Marathi and English audience strategy",
        // VERIFY – confirm Marathi and Gujarati copy capability before keeping those languages in this line.
        description:
          "Problem: Hinglish or English copy that misses Marathi-first and Gujarati-speaking households, and translated copy that sounds stiff to Mumbai readers. Our fix: we write clear English and natural Hindi first, test Marathi and, where your customers use it, Gujarati, with a native reader checking the copy before it runs.",
        tags: ["Hindi & English copy", "Marathi & Gujarati", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that earns a stop in a very busy feed",
        description:
          "Problem: generic creative lost among national brands with far larger budgets. Our fix: we brief mobile-first creative with a strong first-second hook, real proof and clean vertical layouts, planned around Ganesh Chaturthi, Navratri, Diwali, Gudi Padwa, Eid, Christmas, wedding season and the monsoon. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Hooks & proof", "Vertical video", "Festival calendar"],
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
        title: "Tracking, COD and consent review",
        description:
          "Problem: reports that count every order or message as a win, cash-on-delivery returns that vanish from your numbers, and consent practices that may not keep pace with India's new data protection rules. Our fix: we review your Meta Pixel and Conversions API setup where applicable, check how UPI, cards and cash on delivery appear in your data, and flag consent gaps.",
        tags: ["Pixel & CAPI", "COD & returns", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and rule checks",
        description:
          "Problem: ads rejected or penalised for missing property registration details, health claims or influencer disclosures, and reports that explain the past but don't say what to do next. Our fix: we check category requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Category checks", "Spend & delivery", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM or WhatsApp Business API integrations and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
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
    eyebrow: "Who we build Meta Ads for in Mumbai",
    h2: "Different Mumbai businesses need very different Meta Ads playbooks",
    intro:
      "A developer in Thane, a dermatology clinic in Bandra and a D2C jewellery brand shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "refresh",
        kicker: "Real estate, developers, redevelopment & brokers",
        title: "You're selling a decision that takes months, under rules that govern the ad itself",
        description:
          "Mumbai buyers compare projects across suburbs, track redevelopment timelines and read every detail before they enquire. We plan the sequence: awareness, then relevant messages to people who engaged, then a clear next step like a site visit or a call. MahaRERA requires the project registration number and a QR code in advertising, including on social media, so we build them into the creative before launch. Property ads fall under Meta's special-category limits, and you confirm the final rules with your own adviser.",
        tags: ["MahaRERA number & QR", "Site visits", "Engaged audiences", "Meta category rules"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, dermatology, wellness & coaching classes",
        title: "You need appointments from people who can actually travel to you",
        description:
          "Mumbai families choose clinics, classes and wellness centres by suburb and by how long the journey will take. We build lead campaigns around a clear next step such as a WhatsApp chat, a call or a booking, aimed at the areas people can reach. Health advertising in India is regulated, so we ask for your registrations, keep claims factual and avoid exaggerated promises, and we help you reply fast, because the first clinic to answer often gets the appointment.",
        tags: ["WhatsApp booking", "Call", "Claim checks", "Response speed"],
      },
      {
        icon: "bag",
        kicker: "D2C, fashion, jewellery, food & ecommerce",
        title: "You're selling to shoppers who can compare you in one swipe",
        description:
          "Mumbai shoppers see national D2C brands, marketplaces and local boutiques side by side, and many still prefer cash on delivery, which makes reported purchases an unreliable guide. We help you build offers and creative that stand out, judge performance on delivered and paid orders, not just orders placed, and plan around peaks like Diwali, wedding season and year-end sales. For restaurants, cafés and venues, we focus on visits, orders and Google Maps actions.",
        tags: ["Delivered orders", "COD & UPI", "Shopify / WooCommerce", "Visits & orders"],
      },
      {
        icon: "phone",
        kicker: "Finance, fintech, startups, B2B & professional services",
        title: "You need qualified prospects, not curious clicks, in India's financial capital",
        // VERIFY – confirm which regulator rules (SEBI, RBI, IRDAI) apply to each financial advertiser before naming them in client work.
        description:
          "Mumbai is where many financial firms, startups and regional offices are based, and your buyers are professionals with little time. We build lead campaigns around a specific offer such as a demo, consultation, webinar or quote, and judge them on lead relevance and your cost to win a customer. Financial advertising is regulated and influencer-led finance content needs clear disclosure and proper qualifications, so we raise those points before launch, and we tell you honestly when search, LinkedIn or direct outreach should lead instead.",
        tags: ["Demo / consultation", "Lead relevance", "CAC", "Disclosure rules"],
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
        title: "We learn your customer, suburbs and offer",
        chips: ["Customer group", "Suburbs", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of Mumbai and the wider region matter to you, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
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
          "We choose the initial campaign approach, define your conversion goal (a qualified chat, a site visit, a booking, a delivered order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with local creative and a working response path",
        chips: ["Copy", "Creative", "Campaign setup", "WhatsApp / call path"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by suburb or customer group, and check that the WhatsApp, call or booking path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the calendar and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around festivals, wedding season, the monsoon and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "In a crowded auction, the advertiser who knows what each lead is worth wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per lead help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified WhatsApp chat, a site visit, a booked appointment or a delivered and paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your CRM or your store, we weigh lead quality alongside lead volume. For property and finance campaigns, where a decision takes weeks or months, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at the gap between orders placed and orders delivered and paid, because cash-on-delivery returns can make reported results look better than reality.",
      "India's Digital Personal Data Protection Act and its rules are being phased in, and they put weight on clear notice and consent when you collect personal data, including through lead forms. Tracking options also depend on your website, consent setup and integrations, so Pixel, Conversions API, WhatsApp or CRM work is scoped to your actual stack and reviewed with you, and you should confirm legal requirements with your own adviser.",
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
        items: ["Qualified WhatsApp chat", "Site visit or booking", "Confirmed order"],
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
    h2: "Paid social for the market where every brand in India advertises",
    intro:
      "As a Meta Ads agency serving Mumbai from Hyderabad, we work across performance marketing, web development, search and automation. With hundreds of agencies to choose from, we keep the offer simple: clear scope, honest reporting and help with the parts outside Ads Manager that often hold results back, such as a slow mobile page, a form that loses people or a WhatsApp inbox where new enquiries wait. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the Mumbai you actually serve",
        description:
          "Your customers cross suburbs and rail lines every day, so we plan around suburb, travel time and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of reply.",
      },
      {
        icon: "eye",
        title: "We write for how Mumbai reads",
        description:
          "Copy is direct and written for a fast, comparison-minded audience, with English and Hindi first and Marathi tested where your customers use it, reviewed by native readers.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag Indian and platform rules early",
        description:
          "MahaRERA display rules, ASCI disclosure and claim guidance, financial and health advertising rules, Meta's category policies and India's data protection law can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We're based in Hyderabad and work with businesses across India, North America and Saudi Arabia, including Mumbai, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Mumbai clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked which enquiries turned into site visits before they touched the budget. Every test after that had a clear reason.",
        name: "Placeholder Name",
        role: "Sales Head",
        company: "Placeholder Developers",
        area: "Thane, Mumbai",
        engagement: "Real estate lead generation · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Placeholder Name",
        role: "Clinic Manager",
        company: "Placeholder Dental Clinic",
        area: "Borivali, Mumbai",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "They separated delivered orders from orders placed after COD returns. That changed how we judged every campaign after.",
        name: "Placeholder Name",
        role: "Founder",
        company: "Placeholder D2C Brand",
        area: "Andheri, Mumbai",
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
        description: "Reach people across Mumbai at the moment they search for what you offer, in English, Hindi or Marathi.",
        href: "/services/google-ads",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages and checkouts that turn campaign visits into chats, visits or orders.",
        href: "/services/web-design",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build fast, dependable iOS and Android apps tailored for Mumbai customers, bookings and repeat orders.",
        href: "/services/custom-app-development/mobile-app-development",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the organic and Google Maps visibility people check before they message you.",
        href: "/services/seo-services",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Launch conversion-focused online stores with seamless UPI, COD and mobile checkout for Mumbai and India-wide buyers.",
        href: "/services/ecommerce-development",
        verified: true,
      },
      {
        title: "Automation",
        description: "Connect tracking and WhatsApp or CRM workflows so your team can reply faster and measure real outcomes.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Mumbai and the wider region: questions we get asked",
    items: [
      {
        question: "Do you work with Mumbai businesses if your team is in Hyderabad?",
        answer:
          "Yes. As a Meta Ads agency for Mumbai businesses, we work remotely through calls, WhatsApp and shared reporting. Mumbai and Hyderabad share a time zone and a working week, so reviews and fixes happen in your business day. If an in-person meeting would help, we can discuss it.",
      },
      {
        question: "What does Meta Ads management in Mumbai include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, ad copy, creative direction, WhatsApp or call path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or WhatsApp integrations with you for each engagement.",
      },
      {
        question: "Mumbai has hundreds of agencies. Why choose Bixeltek?",
        answer:
          "You may not need to, and it's a fair question to ask any agency. Whoever you hire, ask who actually builds and manages the campaigns, how fees are structured, what the scope includes and for references at a budget like yours. Our case is clear scope, plain-language reporting and a focus on the whole journey, including the page, follow-up and measurement, not only the ad.",
      },
      {
        question: "Can you target suburbs like Andheri, Bandra, Powai, Thane or Navi Mumbai?",
        answer:
          "Yes. Mumbai is long and commute-driven, so we plan catchments by suburb, rail line, travel time and customer group, from South Mumbai and the Western and Central suburbs to Thane and Navi Mumbai. A clinic may need a tight radius, while an online brand may target all of Maharashtra or India. We'll recommend the approach once we understand your service area.",
      },
      {
        question: "Can you write ads in Hindi, Marathi and English?",
        // VERIFY – confirm Marathi and Gujarati capability before keeping them in this answer.
        answer:
          "Yes. We write clear English and natural Hindi, test Marathi where your customers use it, and can test Gujarati for communities that respond to it, with a native reader checking the copy. You confirm everything before it goes live.",
      },
      {
        question: "Should we send people to WhatsApp, a call, an instant form or a landing page?",
        answer:
          "It depends on your offer and how your team works. WhatsApp and calls suit many Mumbai businesses because customers expect a quick conversation, while a landing page or form can add proof and detail for larger decisions such as property or finance. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in India, or should we use Google, YouTube or LinkedIn?",
        answer:
          "Meta reaches a very large share of Indian internet users across Facebook and Instagram, but Google captures people who are already searching, YouTube reaches a different mindset, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Can you run Meta Ads for real estate and redevelopment projects in Mumbai?",
        answer:
          "Yes, with care. MahaRERA requires the project registration number and a QR code in advertising, including on social media, so we build them into the creative before launch and ask for your project details first. Meta also applies special-category rules to property ads, which can limit targeting. We plan the sequence from awareness to site visit, and you confirm current rules with your own adviser.",
      },
      {
        question: "Can you advertise a clinic, dental practice or wellness centre?",
        answer:
          "Yes, within the rules. Health advertising in India is regulated, and requirements differ between facilities, practitioners and products, so we ask for your registrations, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to message or book, and on how quickly your team replies.",
      },
      {
        question: "We sell online. How do you handle cash on delivery and returns?",
        answer:
          "Many Mumbai shoppers still choose cash on delivery, and returns can make reported purchases look better than reality. We review how UPI, card and COD orders appear in your tracking and, where your data allows, report delivered and paid orders separately from orders placed, so you can judge campaigns on real sales. Checkout and tracking changes are scoped with you separately.",
      },
      {
        question: "Can Meta Ads work for finance, fintech and professional services?",
        // VERIFY – confirm which regulator rules (SEBI, RBI, IRDAI) apply before client work.
        answer:
          "They can, within strict limits. Financial advertising is regulated, and ASCI expects clear disclosure on influencer content and proper qualifications for technical financial advice. We ask what applies to you, keep claims accurate, and build lead campaigns around a specific offer such as a demo or consultation, judged on lead relevance and cost to win a customer. You should confirm requirements with your own adviser.",
      },
      {
        question: "Can Meta Ads work for startups, SaaS and B2B companies?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a demo, trial, webinar or consultation, and are judged on lead relevance and cost to win a customer, not form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "What Indian advertising and data rules should we know about?",
        answer:
          "Several can apply depending on what you do. Property ads follow MahaRERA display rules, ASCI expects clear labels on sponsored influencer content, and finance and health advertising have their own regulators and codes. India's Digital Personal Data Protection Act and its rules are being phased in and put weight on clear notice and consent when you collect personal data. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "Can you work with influencers and creators in Mumbai?",
        answer:
          "Yes, where it fits your goals. ASCI expects a clear advertisement label whenever there is a material connection, and influencers giving technical health, nutrition or finance advice are expected to hold relevant qualifications. We plan the brief and disclosure with you so that creator content and paid Meta amplification stay within the rules.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. In a competitive market like Mumbai, it depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, site visits, delivered orders or sales usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around festivals, wedding season and the monsoon. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO and Google Maps visibility build the trust people check before they message you. We assess each channel's contribution in the context of your customer journey and measurement.",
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
    h2: "Let's work out what your Meta Ads management in Mumbai needs next",
    body: "Tell us what you're selling, which parts of Mumbai your customers come from and what isn't working yet. As your Meta Ads agency in Mumbai's crowded market, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Mumbai from Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default mumbaiMetaAds;