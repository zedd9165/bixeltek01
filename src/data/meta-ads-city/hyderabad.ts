import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Hyderabad
 * Source: Bixeltek_Hyderabad_Meta_Ads_Page_Copy_Revised.docx
 * Revision: first/second-person voice, problem-solving framing, Hyderabad local relevance, keyword targeting.
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → taken from bixeltek.com, confirm it's still accurate
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader. No third-person "Bixeltek does…" in body copy.
 */
export const hyderabadMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-hyderabad",
  city: "Hyderabad",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-hyderabad",
    // ≈ 62 chars – primary keyword first
    metaTitle: "Meta Ads Agency Hyderabad | Facebook & Instagram Ads | Bixeltek",
    // ≈ 155 chars
    metaDescription:
      "Bixeltek is a Hyderabad Meta Ads agency managing Facebook and Instagram campaigns for ecommerce, dental clinics, D2C brands and local businesses. Talk to us.",
    primaryKeyword: "Meta Ads agency Hyderabad",
    supportingTerms: [
      "Meta Ads management Hyderabad",
      "Facebook Ads agency Hyderabad",
      "Instagram Ads agency Hyderabad",
      "Meta Ads for ecommerce Hyderabad",
      "Meta Ads for dental clinics Hyderabad",
      "Meta Ads for D2C brands Hyderabad",
      "Meta Ads for real estate Hyderabad",
      "lead generation ads Hyderabad",
      "performance marketing agency Hyderabad",
      "social media advertising Hyderabad",
      "Facebook and Instagram advertising",
      "paid social campaign management",
    ],
  },

  /**
   * Page order + variants. Re-order, remove or swap variants per city
   * without touching a component. "external" keys are rendered from
   * the `external` prop of <MetaAdsCityTemplate />.
   */
  layout: [
    { section: "hero" },
    { section: "trust" },
    { section: "journey" },
    { section: "why" },
    { section: "scope", variant: "bento" }, // "bento" | "grid"
    { section: "useCases" },
    { section: "process", variant: "stack" }, // "stack" | "timeline"
    { section: "measurement" },
    { section: "logoStrip" }, // ClientPartners marquee
    { section: "testimonials" },
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Agency · Hyderabad",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Hyderabad",
      after: " for businesses that want real enquiries",
    },
    body: [
      "Getting clicks in Hyderabad is easy. Getting the right people in Banjara Hills, HITEC City, Kukatpally or Secunderabad to enquire, book or buy is the hard part. We plan and manage your Facebook and Instagram campaigns around the result you need, from message and creative to campaign setup, conversion path and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "target",
        title: "We start with your objective",
        description: "We plan around the action your business needs, not around vanity metrics.",
      },
      {
        icon: "link",
        title: "We fix the whole path",
        description: "We review your message, creative, page and follow-up together, so leads don't leak.",
      },
      {
        icon: "chart",
        title: "You get evidence, not noise",
        description: "You see what changed, what we learned and what we'll test next.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Hyderabad",
        headline: "Book your free consultation",
        subline: "Serving Hyderabad & Secunderabad",
        cta: "Learn more",
        likes: "1,284",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-34%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "128", trend: "+18%" },
        calls: { label: "Booked calls", value: "36" },
        catchment: {
          label: "Hyderabad catchment",
          areas: ["Banjara Hills", "HITEC City", "Gachibowli", "Kukatpally", "Secunderabad"],
        },
      },
    },
  },

  /* ───────────── TRUST (new – not in doc) ───────────── */
  trust: {
    eyebrow: "Why Hyderabad teams trust Bixeltek",
    title: "Based in Hyderabad. Clear on scope. Honest about outcomes.",
    stats: [
      { value: "5+", label: "Years running Instagram and Facebook ads" }, // VERIFY
      // VERIFY – needs documented proof; see disclaimer in the "why" section. Avoid pairing with any guarantee wording.
      { value: "7-10X", label: "ROAS achieved for DTDC, ecommerce, dental clinics and more across industries" },
      { value: "4.9/5", label: "Average client rating" }, // VERIFY source of rating
      { value: "3", label: "Markets we run ads in: India, North America, Saudi Arabia" },
    ],
    factors: [
      {
        icon: "pin",
        title: "We're based in Hyderabad",
        description:
          "We know how Hyderabad buys, from IT professionals in HITEC City to families in Secunderabad, and we also run campaigns for businesses across India and abroad.",
      },
      {
        icon: "file",
        title: "We agree scope before work begins",
        description: "You'll know the deliverables, dependencies and measurement limits up front, not after the first invoice.",
      },
      {
        icon: "chart",
        title: "We report in plain language",
        description: "Every report tells you what changed, what we learned and what we'll test next.",
      },
      {
        icon: "shield",
        title: "We don't promise fixed results",
        description: "We won't guarantee leads, sales or ROAS. We commit to evidence-led improvement you can check.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads, and why the whole journey matters",
    h2: "Your ad can earn attention in Hyderabad. What happens next decides its value.",
    body: [
      "A campaign can generate views, clicks and form submissions and still miss what your business needs. Your offer may be unclear, your creative may attract the wrong interest, your landing page may leave key questions unanswered, or your team may not be able to follow up while the lead is still warm.",
      "That's why we look beyond the ad. We connect your campaign objective to the audience, message, destination and conversion data, so you can see what happens between someone seeing your ad and taking a real next step. Not every click or lead is worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "In Hyderabad, that might mean a dental clinic in Kondapur reaching families within a realistic travel radius, a real estate brand in Kokapet qualifying serious buyers before site visits, or a D2C brand reaching shoppers beyond its existing followers. We shape the approach around your business model, your catchment and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "Creative & offer",
          icon: "pen",
          leak: "Your creative attracts the wrong interest, or the offer is unclear, so people click without knowing what they'd get.",
          check: "We test message-to-audience fit, including language and local context, and how clearly your offer and next step are stated.",
        },
        {
          title: "Destination",
          icon: "file",
          leak: "Your landing page leaves key questions unanswered, or loads slowly on mobile.",
          check: "We check whether the page continues the ad's message and makes the next action easy on a phone.",
        },
        {
          title: "Conversion data",
          icon: "database",
          leak: "Clicks and form fills are counted, but not all of them are worth the same to you.",
          check: "We review which events are tracked and how reliable the data behind them is.",
        },
        {
          title: "Follow-up",
          icon: "phone",
          leak: "Your team can't call back quickly, so interested leads go cold.",
          check: "We find where leads wait and how lead relevance can be fed back to the campaign.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT BIXELTEK MANAGES ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "A practical Meta Ads scope, shaped around your Facebook and Instagram account",
    intro:
      "We establish what your campaign needs to achieve, review what's already in place and agree the work required. Depending on your needs, our Meta Ads management in Hyderabad can include:",
    items: [
      {
        icon: "compass",
        title: "Campaign strategy and account structure",
        description:
          "Problem: spend is spread across campaigns with no clear job. Our fix: we set the objective, audience approach and budget context, then structure your account around your offer, buying cycle and conversion data.",
        tags: ["Objective", "Audience approach", "Budget context"],
      },
      {
        icon: "users",
        title: "Audience and offer strategy",
        description:
          "Problem: ads reach people who will never buy. Our fix: we identify the customer groups and messages worth testing, such as a defined Hyderabad catchment, drawing on your customer insight and campaign learning. The narrowest audience isn't automatically the best one.",
        tags: ["Customer groups", "Hyderabad catchment", "Message testing"],
      },
      {
        icon: "pen",
        title: "Ad copy and creative direction",
        description:
          "Problem: your ads look like everyone else's. Our fix: we develop messaging angles and creative briefs built around your customers' needs, the value of your product or service, likely objections and the action you want next, including English, Telugu or Hindi where it fits your audience. Video, photography and high-volume asset production are confirmed separately in scope.",
        tags: ["Messaging angles", "Creative briefs", "Telugu / Hindi / English"],
      },
      {
        icon: "sliders",
        title: "Campaign setup and management",
        description:
          "Problem: budgets drift and winning ads get paused too early. Our fix: we configure the agreed campaigns, placements, budgets, ads and conversion objectives, then monitor delivery and adjust based on performance, data quality and the stage of learning.",
        tags: ["Placements", "Budgets", "Monitoring"],
      },
      {
        icon: "scan",
        title: "Conversion tracking review",
        description:
          "Problem: you can't tell which leads or sales came from your ads. Our fix: we review your Meta Pixel and event setup where applicable, and flag measurement gaps before they influence optimisation decisions.",
        tags: ["Meta Pixel", "Events"],
      },
      {
        icon: "chart",
        title: "Reporting and improvement",
        description:
          "Problem: reports full of numbers but no decisions. Our fix: we review spend, delivery, conversion performance and your agreed business indicators, then use the findings to prioritise the next campaign, creative, measurement or post-click improvements.",
        tags: ["Spend & delivery", "Conversions", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM integrations and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM integrations",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · WHEN META ADS MAY BE THE RIGHT MOVE ───────────── */
  useCases: {
    eyebrow: "When Meta Ads may be the right move",
    h2: "Build your campaign around the decision your Hyderabad customer needs to make",
    intro:
      "Meta Ads can support different business objectives. We structure campaigns around your offer, customer journey and measurement setup, not a one-size-fits-all formula.",
    items: [
      {
        icon: "phone",
        kicker: "Clinics, services & appointment-led",
        title: "You need more relevant enquiries, not just more form fills",
        description:
          "If you run a dental clinic, salon, coaching institute or other appointment-led service in Hyderabad, we can send prospects to an instant form, website enquiry, call or another agreed contact path. We help your message and form set expectations on treatment, fees or timing and make the next step clear, so your team spends time on people who are ready to book.",
        tags: ["Dental clinics", "Instant form", "Website enquiry", "Call"],
      },
      {
        icon: "bag",
        kicker: "Ecommerce & D2C brands",
        title: "You're selling a product or offer online",
        description:
          "If you run an ecommerce or D2C brand, we use creative that explains your product's value and gives new audiences in Hyderabad and beyond a reason to explore it. When we judge performance, purchase tracking, product-page clarity, stock and the economics of each sale all matter, especially around festive peaks like Dasara, Diwali and Sankranti.",
        tags: ["Purchase tracking", "Product page", "Stock", "Sale economics"],
      },
      {
        icon: "refresh",
        kicker: "Retargeting & awareness",
        title: "You want to reconnect with interested people or build brand awareness",
        description:
          "Where audience size, consent and platform rules allow, we can give eligible site visitors, or people who engaged with your content, a relevant next message. It reflects what they did, not the same ad repeated to everyone. This works well for considered purchases such as property, healthcare and education, where people compare for days or weeks.",
        tags: ["Eligible visitors", "Engaged audiences", "Consent & platform rules"],
      },
      {
        icon: "stethoscope",
        kicker: "Account diagnosis",
        title: "Your existing campaigns need a clearer diagnosis",
        description:
          "If your spend is producing activity but not enough meaningful outcomes, we review your account, creative, offer, destination and follow-up together. The first fix may not be a new audience or a bigger budget. We also review campaigns managed by another agency in Hyderabad or elsewhere.",
        tags: ["Account", "Creative", "Offer", "Destination", "Follow-up"],
      },
    ],
    cta: { label: "Review What Your Campaign Needs Next" },
  },

  /* ───────────── 5 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "How we work",
    h2: "A clear process, from account review to your next decision",
    cta: { label: "Discuss Your Campaign Requirements" },
    steps: [
      {
        phase: "Discover",
        title: "We understand your business and offer",
        chips: ["Audience", "Offer", "Sales process", "Service area"],
        description:
          "We clarify who you want to reach, what you're offering, how your sales process works, which parts of Hyderabad and Secunderabad you serve and the outcome your campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review your account and conversion path",
        chips: ["Account history", "Campaign structure", "Creative", "Destination pages", "Tracking"],
        description:
          "Where access and data allow, we review your account history, campaign structure, creative, destination pages and tracking setup, and list what is helping and what is holding results back.",
      },
      {
        phase: "Plan",
        title: "We agree the strategy and measurement plan with you",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "We choose the initial campaign approach, define your conversion goal, and agree the first tests, reporting expectations and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We prepare and launch",
        chips: ["Ad copy", "Creative", "Campaign setup", "Conversion path"],
        description:
          "We prepare or coordinate the agreed ad copy and creative, configure your campaigns and check the conversion path before launch. Production deliverables are confirmed in scope.",
      },
      {
        phase: "Improve",
        title: "We monitor, learn and improve",
        chips: ["Delivery", "Spend", "Conversion signals", "Creative performance"],
        description:
          "We review delivery, spend, conversion signals and creative performance in context, and prioritise changes based on evidence rather than change for its own sake.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "Know what your campaign is producing, and what the data can't tell you",
    body: [
      "Platform metrics are useful, but they aren't your full business picture. We agree with you on the actions that matter, such as a completed enquiry, a booked appointment or a purchase, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback, we can weigh lead relevance alongside lead volume. We also look at your destination experience: does the page continue the ad's message, answer the questions your customer is likely to have, load quickly on a mobile connection and make the next action easy?",
      "Tracking options depend on your website, access, consent requirements and existing integrations, so we scope Pixel, Conversions API or CRM work to your actual setup.",
    ],
    layers: [
      {
        icon: "eye",
        label: "Platform metrics",
        caption: "Useful signals, not the full picture",
        items: ["Reach", "Clicks", "Cost per lead"],
      },
      {
        icon: "click",
        label: "Agreed actions",
        caption: "The events that matter to you",
        items: ["Completed enquiry", "Booked appointment", "Purchase"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where dependable feedback exists",
        items: ["Lead relevance", "Sales feedback"],
      },
    ],
    outcomesLabel: "You get a clearer basis for decisions",
    outcomes: [
      "What changed",
      "What we learned",
      "What remains uncertain",
      "What to test next",
    ],
    caution: "No tracking method can guarantee perfect attribution, and we'll tell you where the gaps are.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Paid social, connected to the rest of your digital growth",
    intro:
      "We work across web development, performance marketing, search and automation. That matters when your campaign's next constraint sits outside Ads Manager: on a landing page, in conversion measurement or in the process that handles new enquiries. As a Hyderabad performance marketing team, we can fix those problems with you instead of handing you a list.",
    capabilities: ["Web development", "Performance marketing", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We start with your business objective",
        description:
          "Our plan begins with the action your business needs, then connects audience, message and measurement to it.",
      },
      {
        icon: "eye",
        title: "We look beyond platform activity",
        description:
          "Reach, clicks and cost per lead are useful signals. Where reliable data exists, we also consider what those actions mean for your business and sales process.",
      },
      {
        icon: "link",
        title: "We connect your ad to the customer journey",
        description:
          "When your destination experience needs attention, our web and digital capabilities can help create a more coherent journey from ad to enquiry or purchase.",
      },
      {
        icon: "file",
        title: "We make scope and evidence clear",
        description:
          "Our recommendations explain what to change and why. We discuss deliverables, dependencies and measurement limits openly with you, not hide them behind broad promises.",
      },
    ],
    closingNote:
      "We're based in Hyderabad and work with businesses across India and international markets. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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

  /* ───────────── TESTIMONIALS (new – not in doc) ───────────── */
  testimonials: {
    eyebrow: "Client voices",
    h2: "What working with Bixeltek feels like",
    // PLACEHOLDER – all three. Replace with real, approved client quotes.
    // NOTE: your copy doc says not to publish unverified testimonials – these are layout stand-ins only.
    items: [
      {
        quote:
          "They started by asking what a good enquiry looks like for us, not by showing us a dashboard. That changed how we judged every campaign after.",
        name: "Ananya Reddy",
        role: "Founder",
        company: "Deccan Dental Studio",
        area: "Banjara Hills, Hyderabad",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting, and no inflated promises. We always knew what was being tested and why.",
        name: "Vikram Nair",
        role: "Marketing Head",
        company: "Kora Living Interiors",
        area: "Gachibowli, Hyderabad",
        engagement: "Account review · Facebook Ads",
        rating: 5,
      },
      {
        quote:
          "They flagged a tracking gap on our site before touching the budget. Fixing that first made the rest of the work make sense.",
        name: "Rohan Mehta",
        role: "Co-founder",
        company: "Veda Botanics",
        area: "Hyderabad",
        engagement: "Ecommerce · Meta Ads management",
        rating: 5,
      },
    ],
  },

  /* ───────────── 8 · RELATED SERVICES (external section) ───────────── */
  related: {
    eyebrow: "Related services",
    h2: "The connected capabilities around your campaigns",
    intro: "When your campaign needs support beyond paid social, these services may help:",
    items: [
      {
        title: "Google Ads Management",
        description: "Reach people in Hyderabad who are actively searching for your products and services.",
        href: "/google-ads-agency-hyderabad",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build organic search visibility among people researching and comparing options.",
        href: "/seo-agency-hyderabad",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build native or cross-platform mobile apps that keep repeat customers engaged beyond the ad.",
        href: "/india/hyderabad/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Improve the page experience that turns your campaign visits into enquiries or purchases.",
        href: "/web-design-services-hyderabad",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Build fast, conversion-ready online stores and checkouts built for paid traffic.",
        href: "/india/hyderabad/ecommerce-development",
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

  /* ───────────── 9 · FAQ (external section) ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Hyderabad: frequently asked questions",
    items: [
      {
        question: "What is included in Meta Ads management?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, audience and offer testing, ad copy, creative direction, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM integrations with you for each engagement.",
      },
      {
        question: "Are Meta Ads the same as Facebook Ads?",
        answer:
          "Meta Ads is the broader term for advertising across Meta's platforms, including Facebook and Instagram. Whether we use Facebook, Instagram or both depends on your campaign objective, audience, creative and performance data.",
      },
      {
        question: "Are Meta Ads suitable for lead generation in Hyderabad?",
        answer:
          "They can be, when your offer, audience, creative and follow-up process align. Leads can come through instant forms, website forms, calls or another agreed path. We consider lead relevance and your team's ability to respond, not just submission volume.",
      },
      {
        question: "Can you target specific areas like HITEC City, Gachibowli or Secunderabad?",
        answer:
          "Yes. Meta lets us define a catchment around a location, and we choose it based on where your customers realistically live, work or travel from. For a clinic, that may be a tight radius; for an online brand, it may be all of Hyderabad or beyond. We'll recommend the approach after we understand your service area.",
      },
      {
        question: "Can you run ads in Telugu, Hindi or English?",
        answer:
          "Yes. We can plan messaging in the language your audience is most likely to respond to, and test language and creative angles against each other. You'll confirm any copy before it goes live.",
      },
      {
        question: "Should we use instant forms or a website landing page?",
        answer:
          "It depends on your offer and how much context a prospect needs. Instant forms reduce friction; a landing page can explain a more considered service and answer questions before the enquiry. Where volume allows, we compare both on lead quality and reliable conversion data.",
      },
      {
        question: "Do we need Meta Pixel or Conversions API?",
        answer:
          "Not every account needs the same setup. These tools can help measure website events, but what you need depends on your site, event definitions, consent handling, access and integrations. We review and test any implementation, and none guarantees perfect attribution.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, market, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality or sales usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality and follow-up. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Each channel plays a different role: Meta can introduce your offer or reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO builds organic visibility over time. We assess their contribution in the context of your customer journey and measurement.",
      },
      {
        question: "Do you guarantee leads, sales or ROAS?",
        answer:
          "No. No responsible campaign plan can guarantee a specific number of leads, sales or return on ad spend. Results depend on your offer, market, competition, budget, creative, website experience, measurement and follow-up. We focus on clear objectives, transparent reporting and evidence-led improvement.",
      },
    ],
  },

  /* ───────────── 10 · FINAL CTA (external section) ───────────── */
  finalCta: {
    eyebrow: "Let's talk",
    h2: "Let's identify what your Meta Ads need next",
    body: "Tell us what you're trying to achieve, what you're running today and where you're seeing friction. We'll talk through the practical priorities and the scope that makes sense for your Hyderabad business, whether you're launching a campaign, reviewing an account or trying to understand lead quality.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default hyderabadMetaAds;