import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Pune, India
 * Written for Pune specifically. Not adapted from the Hyderabad, Bangalore, Dammam, Riyadh, Mumbai or Chennai pages.
 *
 * Pune angle (from research; sources listed in the delivery note):
 *  - "Two Punes": the old city (the Peths: Tulshibaug, Laxmi Road, Budhwar / Raviwar / Shukrawar Peth, Deccan, Kothrud) with
 *    long-standing family businesses and Marathi-first, word-of-mouth buying, and the IT-park suburbs (Hinjawadi, Wakad, Baner,
 *    Balewadi, Kharadi, Magarpatta / Hadapsar, Viman Nagar, Talawade) with young, mobile-first professionals who rent, relocate
 *    and decide fast. Pimpri-Chinchwad, Chakan and Talawade add an industrial / auto-component belt
 *  - A large student and early-career population (colleges, coaching, PG / hostel, relocation services) // VERIFY with a sourced stat before quoting numbers
 *  - Marathi, Hindi and English, with a strong Marathi-first identity in the old city and a Hindi–English mix in the IT suburbs
 *  - Pune Metro: Line 3 (Hinjawadi–Shivajinagar) began passenger service on 4 Nov 2026; 19 of 23 stations were operational as of
 *    a 1 Dec 2026 report, with the remaining four expected in phases by Jan 2027. Purple and Aqua lines already serve the
 *    PCMC–Swargate and Vanaz–Ramwadi corridors // VERIFY current status before publishing, and don't name unopened stations
 *  - Sector mix: real estate (suburban growth corridors), education and coaching, IT / SaaS / startups and B2B services,
 *    auto and engineering suppliers, clinics and wellness, cafés, restaurants and weekend hospitality, D2C and local retail,
 *    weddings and events
 *  - Calendar: Ganeshotsav (Pune's biggest festival, with market buying in Tulshibaug, Mandai, Raviwar Peth and Gultekdi),
 *    Gudi Padwa, Diwali, wedding season, college admissions / intake cycles, monsoon weekends
 *  - Rules: MahaRERA (registration number and QR code in real estate ads, incl. social media – VERIFY current wording),
 *    Meta's SEBI verification for securities / investment ads in India, DPDP Act and DPDP Rules (notified 14 Nov 2025, phased),
 *    ASCI codes and professional advertising limits for medical practitioners, educational-claims caution (rankings, placements)
 *  - Not used in copy because unverified: Pune search volumes; student-population and ad-spend figures; any festival spend figures
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush):
 *  Primary   → "Meta Ads agency Pune" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Pune" (scope intro, FAQ, final CTA H2)
 *  Secondary → Facebook Ads agency Pune, Instagram Ads agency Pune, performance marketing agency Pune,
 *              lead generation Pune, Meta Ads for real estate / education / startups / restaurants Pune, Marathi Facebook ads
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Pune from Hyderabad",
 * never "our Pune office/team" unless a Pune presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Pune or Indian ad costs. No sentence is reused from other city pages
 * apart from company facts (trust stats) and proof-screen alt text.
 */
export const puneMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-pune",
  city: "Pune",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-pune",
    // ≈ 56 chars – primary keyword first
    metaTitle: "Meta Ads Agency Pune | Facebook & Instagram Ads | Bixeltek",
    // ≈ 157 chars
    metaDescription:
      "Meta Ads agency Pune for property, education, startups and local brands. Facebook and Instagram campaigns in Marathi, Hindi and English, built for enquiries.",
    primaryKeyword: "Meta Ads agency Pune",
    supportingTerms: [
      "Meta Ads management Pune",
      "Facebook Ads agency Pune",
      "Instagram Ads agency Pune",
      "performance marketing agency Pune",
      "Facebook advertising Pune",
      "social media advertising Pune",
      "lead generation Pune",
      "Meta Ads for real estate Pune",
      "Meta Ads for education and coaching Pune",
      "Meta Ads for startups Pune",
      "Meta Ads for restaurants and cafés Pune",
      "Marathi Facebook ads",
      "paid social campaign management",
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
    eyebrow: "Meta Ads Agency · Pune, India",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Pune",
      after: " for property, education, startups and neighbourhood brands",
    },
    body: [
      "There are two Punes, and your ad has to speak to the right one. In the Peths and Kothrud, buyers are loyal, Marathi-first and guided by reputation. Around Hinjawadi, Baner and Kharadi, they're young professionals on a laptop all day who decide on their phones and move on quickly. We plan and manage your Facebook and Instagram campaigns around who you actually need to reach, in Marathi, Hindi and English where it fits, so your budget turns into enquiries, admissions, site visits and orders and not just impressions.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "users",
        title: "Messaging for both Punes",
        description: "Old-city families and IT-suburb professionals respond to different words, proof and timing, and we write for each.",
      },
      {
        icon: "pin",
        title: "Planned by corridor, from Kothrud to Kharadi",
        description: "We split budgets by the areas and Metro and IT-park corridors your customers actually live and work in.",
      },
      {
        icon: "shield",
        title: "Checked against MahaRERA and consent rules",
        description: "We raise property, finance, health and data-consent requirements before launch, so campaigns aren't paused midway.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Pune",
        headline: "Book a free demo class",
        subline: "Kothrud · Baner · Kharadi",
        cta: "Message us",
        likes: "1,734",
      },
      cards: {
        cpl: { label: "Cost per qualified enquiry", value: "-31%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "156", trend: "+19%" },
        calls: { label: "WhatsApp chats & calls", value: "68" },
        catchment: {
          label: "Pune areas",
          areas: ["Kothrud", "Baner", "Wakad", "Kharadi", "Hadapsar"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Pune businesses work with Bixeltek",
    title: "Same time zone. Direct answers. Reports that lead to action.",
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
        title: "Your clock, a short trip away",
        description:
          "We work from Hyderabad on your time zone, so a Monday-morning question doesn't wait until Tuesday. When it's better to sit down together, Pune is an easy trip.",
      },
      {
        icon: "file",
        title: "Scope in writing before launch",
        description: "You'll see what we deliver, what we need from you and what the data can't tell us before any budget is spent.",
      },
      {
        icon: "chart",
        title: "Reports that finish with a plan",
        description: "Every report ends with what we'll scale, what we'll cut and what we'll try next.",
      },
      {
        icon: "shield",
        title: "No guaranteed numbers, no shortcuts",
        description: "We don't promise leads, sales or ROAS, and we won't run claims that cross Indian advertising or data rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Pune need more than a good ad",
    h2: "In Pune, the person who taps isn't always the person who decides.",
    body: [
      "Think of a Kothrud parent comparing coaching classes, a Wakad couple weighing three flats that sit on the same corridor, or a Baner founder looking for a launch partner between meetings. Each of them gets your ad in a spare minute, then goes looking for proof: reviews, photos, a friend who's been there. If your page is thin, your replies come in the next day or your offer reads like everyone else's, they've already chosen someone more convincing.",
      "So we look at everything between the ad and the outcome. We connect your goal to the audience, the language, the proof and the follow-up, and then to the numbers behind each step, so you can see where interest fades. Instant forms often collect contact details nobody answers, and cash-on-delivery orders can come back, so an enquiry or an order only counts as a result once it has been checked.",
    ],
    localNote:
      "For a Pune business, that could mean a coaching centre in Kothrud reaching parents and not just students, a developer in Wakad showing a MahaRERA number and QR code before inviting a site visit, or a Kharadi SaaS firm reaching decision-makers rather than everyone who works nearby. What works depends on what you sell, who decides and which Pune you're talking to.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → enquiry, visit or paid order",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The spare minute",
          icon: "pen",
          leak: "Your ad is easy to scroll past, in a tone that doesn't match whether the viewer is an old-city family or a Hinjawadi professional.",
          check: "We review the hook, language and offer against each audience, and test Marathi, Hindi and English versions on results.",
        },
        {
          title: "The proof hunt",
          icon: "eye",
          leak: "Someone opens your page and Google listing and finds few reviews, no photos or a price that isn't clear.",
          check: "We check reviews, visuals, pricing and licence or RERA details, and whether the page tells the same story as the ad.",
        },
        {
          title: "The wrong Pune",
          icon: "compass",
          leak: "Budget goes to people across the city who will never make the trip, or a message aimed at students lands in front of their parents.",
          check: "We check reach by area and corridor, and who your ads are actually reaching compared with who decides.",
        },
        {
          title: "The reply",
          icon: "phone",
          leak: "Enquiries arrive in the evening or at the weekend, wait until Monday and cool off, or reach a team that doesn't reply in the customer's language.",
          check: "We check reply speed, WhatsApp and call handling, language fit and how many leads can't be reached.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management built for both Punes",
    intro:
      "We start by agreeing what the campaign must achieve, looking at what's already running and settling the work required. For Meta Ads management in Pune, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Corridor and suburb structure",
        description:
          "Problem: treating 'Pune' as one audience mixes the Peths, the IT suburbs and Pimpri-Chinchwad, which behave like separate markets. Our fix: we organise your account by the areas and corridors that matter to you, such as Kothrud, Baner–Balewadi, Wakad–Hinjawadi, Kharadi–Viman Nagar and Hadapsar, with budgets that follow where your customers are.",
        tags: ["Old city vs IT suburbs", "Metro & IT corridors", "Catchments"],
      },
      {
        icon: "users",
        title: "Marathi, Hindi and English messaging",
        description:
          "Problem: one English message can feel cold to a Marathi-first family and too formal to a young professional. Our fix: we write for each group in the language it uses and test them against each other, so what you run is chosen by results and not by guesswork.", // VERIFY which languages the team will deliver
        tags: ["Marathi", "Hindi–English mix", "English"],
      },
      {
        icon: "pen",
        title: "Creative that gives people something to check",
        description:
          "Problem: stock-photo ads with no faces, no reviews and no price give a careful buyer nothing to rely on. Our fix: we brief real visuals, testimonials where permitted, clear pricing or ranges and offers timed to Ganeshotsav, Gudi Padwa, Diwali, admission cycles and wedding season. Shoots, video and large asset volumes are scoped separately.",
        tags: ["Real visuals", "Reviews & proof", "Festive and intake calendar"],
      },
      {
        icon: "sliders",
        title: "Enquiry routing that matches your hours",
        description:
          "Problem: enquiries arrive on evenings and weekends, when your team is off, and slip away by Monday. Our fix: we choose between click-to-WhatsApp, calls, instant forms and landing pages, add a few qualifying questions and agree who replies, how fast and in which language.",
        tags: ["Click-to-WhatsApp", "Instant forms", "After-hours handling"],
      },
      {
        icon: "scan",
        title: "Tracking, order quality and consent",
        description:
          "Problem: dashboards count cash-on-delivery orders that never complete, and India's data-protection duties are tightening. Our fix: we review your Meta Pixel and events, separate delivered and paid orders from orders only placed, and flag where consent or notices may need attention.",
        tags: ["Meta Pixel", "COD", "Delivered orders", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting with category checks",
        description:
          "Problem: ads stopped over a missing MahaRERA detail, an unverified finance advertiser or an unsupported ranking claim, and reports that end at the numbers. Our fix: we check your category's requirements before launch, then report spend, delivery and results against your goals with a short list of next steps.",
        tags: ["MahaRERA", "Claims check", "Next steps"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Some work sits outside campaign management and is scoped on its own: landing pages, creative production, Pixel or Conversions API setup, CRM or WhatsApp Business API integrations and automated follow-up. We agree what's included with you before we start.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM & WhatsApp API integrations",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · USE CASES ───────────── */
  useCases: {
    eyebrow: "Who we build Meta Ads for in Pune",
    h2: "A Kothrud coaching centre and a Hinjawadi startup are reaching different Punes",
    intro:
      "Pune rewards businesses that know which side of the city they're talking to. Here's how we approach the ones we work with most.",
    items: [
      {
        icon: "refresh",
        kicker: "Real estate & developers",
        title: "You're selling in a city that keeps growing outward",
        description:
          "Buyers compare projects across Wakad, Hinjewadi, Baner, Kharadi, Hadapsar and the newer corridors, often for months and often with the family. We plan the sequence: awareness, then follow-up with people who engaged, then a site-visit enquiry. In Maharashtra, property ads must carry the MahaRERA registration number and QR code, including on social media, so we build both into the creative, and you confirm the current rules with your own adviser.",
        tags: ["MahaRERA number & QR code", "Site visits", "Corridor targeting", "Engaged audiences"],
      },
      {
        icon: "badge",
        kicker: "Education, coaching & student services",
        title: "You're reaching two people: the student and the person who pays",
        description:
          "Pune is a well-known education city, and students, parents and working professionals all compare options before they enrol. We shape messages for each audience, plan around admission and intake cycles and move people from an ad to a demo class or counselling call. We use only claims you can support, such as results or placements, and measure enquiries that become enrolments.",
        tags: ["Admission cycles", "Parent vs student", "Demo classes", "Verified claims"],
      },
      {
        icon: "target",
        kicker: "IT, SaaS, startups & B2B services",
        title: "You're selling to busy people with a lot of noise around them",
        description:
          "Pune's IT parks and startups put your decision-makers in the same few corridors, but Meta alone rarely closes a B2B deal. We use it to introduce your offer, re-engage people who have visited your site and support your outreach and search, and we judge it on booked demos and qualified conversations, not on clicks.",
        tags: ["Demo bookings", "Retargeting", "Founder & HR audiences", "Search support"],
      },
      {
        icon: "bag",
        kicker: "Cafés, restaurants, clinics & local brands",
        title: "You win or lose in a few kilometres",
        description:
          "A café in Koregaon Park, a clinic in Aundh or a boutique in Deccan draws from a narrow catchment, and weekends and long holidays shift who's around. We aim at the areas people can easily reach, show real photos and reviews and send them to book, call or message. Medical practices face advertising limits in India, so we keep clinic content factual and you confirm what your council allows.",
        tags: ["Local radius", "Weekend timing", "Bookings & WhatsApp", "Reviews"],
      },
    ],
    cta: { label: "Review What Your Campaign Needs Next" },
  },

  /* ───────────── 5 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "How we work",
    h2: "From first conversation to the next decision, in clear steps",
    cta: { label: "Discuss Your Campaign Requirements" },
    steps: [
      {
        phase: "Discover",
        title: "We learn which Pune you're selling to",
        chips: ["Decision-makers", "Areas", "Language", "Offer"],
        description:
          "We ask who buys from you, who influences them, which parts of Pune they come from, which language they respond to and what a good month looks like.",
      },
      {
        phase: "Audit",
        title: "We check your proof and what's running today",
        chips: ["Reviews & listing", "Page speed", "Past campaigns", "Lead handling", "Rules"],
        description:
          "We review what a careful buyer checks first, then, where access allows, your past campaigns, tracking and reply times, and note which category rules apply. If another agency ran your ads, we review that work too.",
      },
      {
        phase: "Plan",
        title: "We agree the goal, the audiences and the limits",
        chips: ["Conversion goal", "Audience split", "First tests", "Limits of the data"],
        description:
          "We settle on the result that matters, such as a booked demo, a site visit, an enrolment or a delivered order, choose the first tests and agree how we'll report and what we can't measure.",
      },
      {
        phase: "Launch",
        title: "We launch with matched creative and a reply path we've tried ourselves",
        chips: ["Copy & creative", "Campaign setup", "WhatsApp / call path", "Compliance"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by area or audience and test the form, WhatsApp, call or checkout path ourselves before the budget starts.",
      },
      {
        phase: "Improve",
        title: "We read quality, follow Pune's calendar and back what works",
        chips: ["Delivery", "Enquiry quality", "Creative results", "Festive & intake timing"],
        description:
          "We review delivery and the quality of what came in, adjust around Ganeshotsav, admissions, wedding season and weekend patterns, and put more behind what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "Ten leads that never answer are worth less than two who walk through the door.",
    body: [
      "Reach, clicks and cost per lead describe how an ad delivered, not whether it helped your business. We agree on the moments that count, such as a booked demo, a site visit, an enrolment or a delivered and paid order, and we look at how reliable the data behind each one is.",
      "If your team can tell us which enquiries were genuine, through sales, front desk or a CRM, we weigh quality as well as volume. For online stores, we compare orders placed with orders delivered and paid. Without that feedback, we tell you plainly what we can and can't conclude.",
      "India's Digital Personal Data Protection Act and its Rules, notified in November 2025, bring consent and notice duties for businesses that handle personal data, and they're being phased in over roughly 12 to 18 months. What can be tracked depends on your site, your consent set-up and your tools, so any Pixel, Conversions API, WhatsApp or CRM work is scoped to your actual stack. Please confirm which obligations apply to you now with your own adviser.",
    ],
    layers: [
      {
        icon: "eye",
        label: "Platform metrics",
        caption: "How the ad delivered",
        items: ["Reach & CPM", "Link clicks", "Cost per lead"],
      },
      {
        icon: "click",
        label: "Agreed actions",
        caption: "The moments that count for you",
        items: ["Demo or visit booked", "WhatsApp chat started", "Enrolment or order placed"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your own data allows",
        items: ["Delivered & paid orders", "Enquiry-to-sale rate", "Cost per customer"],
      },
    ],
    outcomesLabel: "You get decisions you can act on this week",
    outcomes: [
      "What changed",
      "What we learned",
      "What we'll scale or stop",
      "What we'll test next",
    ],
    caution:
      "No tracking is perfect, and quality feedback only works if your team shares it. We'll point out where the picture is incomplete.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Performance marketing that knows which Pune it's talking to",
    intro:
      "As a Meta Ads agency serving Pune, we work across performance marketing, web development, search and automation. In a city where an enquiry can arrive on a Saturday night and die by Monday, the fix is often outside Ads Manager: a slow page, a form that collects wrong numbers or a reply process that only runs on weekdays. We help you fix those instead of just reporting them.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "users",
        title: "We separate the Punes",
        description:
          "Old-city families and IT-park professionals want different proof, words and timing. We build and measure them as separate audiences.",
      },
      {
        icon: "eye",
        title: "We write in the language your buyer trusts",
        description:
          "Marathi, Hindi and English each reach different people. We choose the voice for your audience and test it against the others.",
      },
      {
        icon: "target",
        title: "We judge by what reached your door",
        description:
          "A demo, a site visit or a delivered order matters more than a form count. We shape forms, offers and reports around that.",
      },
      {
        icon: "file",
        title: "We flag Indian ad rules early",
        description:
          "MahaRERA details, SEBI verification, health and education claims and data consent can all limit what you may run. We raise them before launch, and you confirm final requirements with your own adviser.",
      },
    ],
    closingNote:
      "We're based in Hyderabad, work in your time zone and serve businesses across India, North America and Saudi Arabia. We don't promise a set number of leads, sales or return on ad spend; results depend on your offer, market, budget, creative, customer journey and follow-up.",

    proof: {
      disclaimer:
        "These screens come from live accounts we manage and show how we report. They are examples, not a promise of results; outcomes depend on your offer, market, budget, creative, website and follow-up.",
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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Pune clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They pointed out we were speaking to students when the parents were the ones paying. The next batch of enquiries read completely differently.",
        name: "Placeholder Name",
        role: "Founder",
        company: "Placeholder Coaching Centre",
        area: "Kothrud, Pune",
        engagement: "Lead generation · Facebook Ads",
        rating: 5,
      },
      {
        quote:
          "Weekend enquiries used to go cold by Monday. After they reworked the reply path, we started getting site visits booked on Sundays.",
        name: "Placeholder Name",
        role: "Sales Manager",
        company: "Placeholder Developer",
        area: "Wakad, Pune",
        engagement: "Real estate · Meta Ads management",
        rating: 5,
      },
      {
        quote:
          "They kept the ads local and the reports honest. We always knew what to do next.",
        name: "Placeholder Name",
        role: "Co-founder",
        company: "Placeholder Café",
        area: "Koregaon Park, Pune",
        engagement: "Local business · Instagram Ads",
        rating: 5,
      },
    ],
  },

  /* ───────────── 8 · RELATED SERVICES ───────────── */
  related: {
    eyebrow: "Related services",
    h2: "Connected support around your campaigns",
    intro: "When your campaign needs more than paid social, these services may help:",
    items: [
      {
        title: "Google Ads Management",
        description: "Reach Pune buyers at the moment they search for a flat, a class, a clinic or a service.",
        href: "/services/google-ads",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages with clear proof and pricing that make the visit worth it.",
        href: "/services/web-design",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Custom Android and iOS apps for Pune startups, EdTech and service businesses.",
        href: "/services/custom-app-development/mobile-app-development",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the Google Maps listing, reviews and search presence people check before they call or visit.",
        href: "/services/seo-services",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Conversion-ready online stores built for fast mobile checkout, UPI and COD order verification.",
        href: "/services/ecommerce-development",
        verified: true,
      },
      {
        title: "Automation",
        description: "Connect forms, WhatsApp and CRM so evening and weekend enquiries get a reply and you can see what each ad produced.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Pune: what businesses ask us",
    items: [
      {
        question: "Can a Hyderabad team run Meta Ads for a Pune business?",
        answer:
          "Yes. We run campaigns for clients across India through calls, WhatsApp and shared reports, on the same time zone as you. If you'd rather meet in person, Pune is an easy trip. As a Meta Ads agency for Pune businesses, we agree copy in each language with you before anything goes live.",
      },
      {
        question: "What does Meta Ads management in Pune include?",
        answer:
          "Depending on the scope we agree, it can cover strategy, account setup or review, campaign management, copy in Marathi, Hindi and English, creative direction, WhatsApp or lead-form setup, monitoring and reporting. Creative production, landing pages, tracking implementation and CRM or WhatsApp API integrations are confirmed with you separately.",
      },
      {
        question: "Why do you talk about two Punes?",
        answer:
          "Because the old city and the IT suburbs buy differently. Families around the Peths and Kothrud often rely on reputation, Marathi-first messaging and word of mouth, while professionals around Hinjewadi, Baner and Kharadi move fast, compare online and respond to a Hindi–English mix. We build, test and report on them separately instead of averaging them together.",
      },
      {
        question: "Can you target areas like Kothrud, Baner, Wakad, Kharadi, Hadapsar or Pimpri-Chinchwad?",
        answer:
          "Yes. We can target around locations and group campaigns by area or corridor, since someone in Pimpri-Chinchwad and someone in Hadapsar are often choosing different providers. A café may want a tight radius, while an online brand may run across Maharashtra or India. We'll suggest the approach once we know where your customers come from.",
      },
      {
        question: "Can you run ads in Marathi?",
        answer:
          "Yes. We plan messaging in the language each audience responds to, whether that's Marathi, Hindi, English or a mix, and compare versions on results. You approve all copy before it runs, and we'll flag it if an audience needs a language we should confirm first.",
      },
      {
        question: "We sell to students and parents. How should the ads work?",
        answer:
          "We treat them as two audiences. Students respond to course outcomes, fun and convenience, while parents look for credibility, fees, safety and results. We write separate messages, plan around admission and intake cycles, move people to a demo class or counselling call and measure enquiries that become enrolments.",
      },
      {
        question: "What do real estate ads need in Maharashtra?",
        answer:
          "MahaRERA requires ads for registered projects, including those on social media, to show the project's registration number and a QR code linked to its MahaRERA page. We ask for your registration details before building creative. Rules get updated, so please confirm the current position with your own adviser.",
      },
      {
        question: "Does Meta work for IT, SaaS and B2B firms in Pune?",
        answer:
          "Sometimes, and mostly as one part of the mix. Meta can introduce your offer and re-engage people who already visited, but long B2B decisions often start with search, LinkedIn or direct outreach. We'll test it where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Should we use instant forms, WhatsApp, calls or a landing page?",
        answer:
          "It depends on your offer and when your team is available. Instant forms are quick to complete but can collect numbers that don't answer, so we add qualifying questions where they help. WhatsApp and calls suit fast decisions, while a landing page adds proof for bigger ones like admissions or property. We compare them on enquiry quality, not only cost.",
      },
      {
        question: "We sell online. How do you handle cash on delivery and returns?",
        answer:
          "We check how prepaid and cash-on-delivery orders show up in your tracking and, where your data allows, report delivered and paid orders separately from orders placed. That shows which campaigns lead to real sales. Changes to checkout, courier or order-confirmation calls are scoped separately.",
      },
      {
        question: "Can you advertise a clinic or wellness practice?",
        answer:
          "Yes, within the limits. Doctors and clinics in India face professional advertising restrictions, and advertising codes cover health claims, so we keep content factual, avoid exaggerated promises and ask what your approvals allow. After that, we focus on reaching people nearby who are ready to book.",
      },
      {
        question: "How do Ganeshotsav, Diwali and the intake season affect campaigns?",
        answer:
          "They change what people look for and when. Pune's Ganeshotsav and Diwali bring heavy festive buying and busy markets, admissions follow their own cycles and weekends shift who's around. We plan offers and budgets around those windows and don't promise a fixed timeline for results.",
      },
      {
        question: "Which Indian rules should we know about before we advertise?",
        answer:
          "It depends on what you sell. Property ads in Maharashtra need MahaRERA details, securities and investment ads need verification, health and education claims are restricted, and the Digital Personal Data Protection Act expects consent and clear notice when you collect personal data. We raise these early, but rules change, so please check the current position with your own legal or compliance adviser.",
      },
      {
        question: "How much should we spend to start?",
        answer:
          "There's no single figure that fits every business. It depends on your offer, the value of a customer, how much you need to test and how quickly your team can reply. We suggest agreeing a test budget and a review date up front, then adjusting after the first weeks of data.",
      },
      {
        question: "Can you take over campaigns another agency has been running?",
        answer:
          "Yes. With access to the account and its history, we can look at the goals, structure, creative, tracking and results, then tell you what we'd change first.",
      },
      {
        question: "How do Google Ads, SEO and reviews fit with Meta?",
        answer:
          "They each do a different job. Meta introduces you to people who weren't searching, Google Ads catches people who are, and your Maps listing and reviews are what many Pune buyers check before deciding. We look at how each contributes and make sure they tell the same story.",
      },
      {
        question: "Do you guarantee leads, sales or ROAS?",
        answer:
          "No, and be wary of anyone who does. Results depend on your offer, competition, budget, creative, website, tracking and how quickly you follow up. What we commit to is a clear goal, honest reporting and changes backed by evidence.",
      },
    ],
  },

  /* ───────────── 10 · FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "Let's talk",
    h2: "Let's work out how your Meta Ads management in Pune should begin",
    body: "Tell us what you sell, which part of Pune your customers come from and where enquiries are slipping away. As your Meta Ads agency in Pune, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why interest isn't turning into visits and sales.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Pune from Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default puneMetaAds;