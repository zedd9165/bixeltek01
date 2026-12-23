import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Bangalore (Bengaluru)
 * Written specifically for Bangalore's market, not adapted from the Hyderabad page.
 *
 * Bangalore angle:
 *  - Crowded, comparison-driven market: customers check reviews and alternatives before enquiring
 *  - Startup / SaaS / D2C density: founders care about CAC and payback, not just CPL
 *  - Micro-markets (Koramangala vs Whitefield vs Jayanagar vs North Bangalore) behave differently
 *  - Traffic makes proximity a real factor for clinics, studios and local services
 *  - Multilingual, multi-state audience (Kannada, English, Hindi, Tamil, Telugu and more)
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Bangalore businesses",
 * never "our Bangalore office/team" unless a Bangalore presence actually exists.
 * No invented statistics about the Bangalore market.
 */
export const bangaloreMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-bangalore",
  city: "Bangalore",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-bangalore",
    // ≈ 62 chars – primary keyword first
    metaTitle: "Meta Ads Agency Bangalore | Facebook & Instagram Ads | Bixeltek",
    // ≈ 150 chars
    metaDescription:
      "Meta Ads agency for Bangalore startups, D2C brands, SaaS teams and local businesses. Facebook and Instagram campaigns focused on lead quality and CAC.",
    primaryKeyword: "Meta Ads agency Bangalore",
    supportingTerms: [
      "Meta Ads agency Bengaluru",
      "Meta Ads management Bangalore",
      "Facebook Ads agency Bangalore",
      "Instagram Ads agency Bangalore",
      "Meta Ads for startups Bangalore",
      "Instagram Ads for D2C brands Bangalore",
      "Meta Ads for SaaS lead generation",
      "Meta Ads for clinics Bangalore",
      "Facebook Ads for real estate Bangalore",
      "lead generation Bangalore",
      "performance marketing agency Bangalore",
      "social media advertising Bangalore",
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
    { section: "logoStrip" }, // ClientPartners marquee
    { section: "testimonials" },
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Agency · Bangalore",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Bangalore",
      after: " for startups, D2C brands and local businesses",
    },
    body: [
      "Bangalore customers compare before they commit. They scroll past dozens of competing ads, check reviews in another tab and expect you to get to the point fast. We build Facebook and Instagram campaigns for that reality: a sharp offer, creative that stands out in a crowded feed, and a path from ad to enquiry or order that doesn't lose people on the way.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "eye",
        title: "Built for people who compare",
        description: "We put proof, pricing clarity and a clear next step where Bangalore buyers look for them.",
      },
      {
        icon: "pin",
        title: "Micro-market targeting",
        description: "Koramangala, Whitefield and Jayanagar behave differently, so we plan for each one.",
      },
      {
        icon: "chart",
        title: "CAC-first reporting",
        description: "We judge results by what a customer costs you, not just cost per lead.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Bangalore",
        headline: "See it before you commit",
        subline: "Koramangala · Indiranagar · HSR Layout",
        cta: "Book a visit",
        likes: "962",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-29%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "94", trend: "+21%" },
        calls: { label: "Booked demos / visits", value: "27" },
        catchment: {
          label: "Bangalore micro-markets",
          areas: ["Koramangala", "Indiranagar", "Whitefield", "Jayanagar", "Hebbal"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Bangalore founders and marketing teams choose Bixeltek",
    title: "Fast-moving, evidence-first and straightforward to work with.",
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
        title: "Remote-first, Bangalore-ready",
        description:
          "We work with Bangalore teams the way many Bangalore startups already work: through calls, shared dashboards and clear documentation, without agency overhead.",
      },
      {
        icon: "chart",
        title: "CAC and payback, not just CPL",
        description:
          "Where your data allows, we tie ad results to what a customer costs you and how quickly that cost pays back.",
      },
      {
        icon: "file",
        title: "Scope and reporting agreed up front",
        description: "You'll know the deliverables, dependencies, measurement limits and reporting rhythm before work begins.",
      },
      {
        icon: "shield",
        title: "No fixed-result promises",
        description: "We won't guarantee leads, sales or ROAS. We commit to evidence-led improvement you can check.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Bangalore customers need more than a good ad",
    h2: "In Bangalore, people compare before they commit. Your ad is only the first check.",
    body: [
      "Your customer might be a product manager in Whitefield, a founder in Koramangala or a family in Jayanagar. Most have seen hundreds of ads this week, and many open a new tab to check reviews, pricing and alternatives before they enquire. A campaign can earn the click and still lose them at that comparison stage.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and destination, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'took a real next step'. Not every click or lead is worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Bangalore business, that could mean a clinic in Indiranagar showing doctor credentials and real patient reviews before asking for a booking, a D2C brand turning a first purchase into a repeat customer, or a SaaS team in HSR Layout offering a demo to decision-makers instead of collecting curious sign-ups. The right approach depends on your business model and your micro-market.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The crowded feed",
          icon: "pen",
          leak: "Your ad looks like every other ad in the feed, so people scroll past or click out of curiosity, not intent.",
          check: "We review your hook, offer and creative against what your audience already sees, and test angles to find what earns the right click.",
        },
        {
          title: "The comparison check",
          icon: "file",
          leak: "People open reviews, competitor pages and pricing, and your page doesn't give them enough proof to stay.",
          check: "We check your proof (reviews, credentials, results, pricing clarity) and whether the page loads fast and works well on mobile.",
        },
        {
          title: "Conversion data",
          icon: "database",
          leak: "You see leads and sales, but not what they cost or how good they are, so scaling feels like guesswork.",
          check: "We review which events are tracked and, where possible, tie them to lead relevance and customer acquisition cost.",
        },
        {
          title: "Follow-up speed",
          icon: "phone",
          leak: "A lead who compared three options this morning goes with whoever replies first.",
          check: "We find where your leads wait and how quickly your team responds.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Bangalore actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Bangalore businesses, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Micro-market and campaign structure",
        description:
          "Problem: Bangalore isn't one market. A Koramangala audience, a Whitefield tech-corridor audience and a Jayanagar family audience behave differently, and one blended campaign hides it. Our fix: we structure your account around the micro-markets and customer groups that matter to you, with budgets that reflect how far people will realistically travel or order from.",
        tags: ["Micro-markets", "Catchment radius", "Budget split"],
      },
      {
        icon: "users",
        title: "Language and audience strategy",
        description:
          "Problem: your customers come from across India and may respond to Kannada, English, Hindi, Tamil or Telugu, and single-language messaging leaves some of them cold. Our fix: we identify which audience groups and languages are worth testing, and compare them on results, not assumption.",
        tags: ["Kannada / English / Hindi", "Customer groups", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative built for a crowded feed",
        description:
          "Problem: generic ads get scrolled past. Our fix: we write the hook, offer and proof points around what your customer actually compares, and brief creative that earns attention in the first seconds. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Hooks", "Proof points", "Creative briefs"],
      },
      {
        icon: "sliders",
        title: "Launch and scale management",
        description:
          "Problem: launches burn budget before anything is learned, and scaling too early breaks what was working. Our fix: we set up campaigns for structured testing, watch delivery and learning closely, and scale only what the evidence supports.",
        tags: ["Test budgets", "Scaling rules", "Monitoring"],
      },
      {
        icon: "scan",
        title: "CAC, tracking and data-quality review",
        description:
          "Problem: you can see spend and leads, but not what a customer really costs. Our fix: we review your Meta Pixel and event setup where applicable, flag gaps, and help you connect ad results to customer acquisition cost and lead quality where your data allows.",
        tags: ["Meta Pixel", "Events", "CAC"],
      },
      {
        icon: "chart",
        title: "Reporting built for decisions",
        description:
          "Problem: reports that explain the past but don't say what to do next. Our fix: we report spend, delivery and conversions beside your agreed business indicators, then set out the next priorities across campaign, creative, measurement or post-click experience.",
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

  /* ───────────── 4 · USE CASES ───────────── */
  useCases: {
    eyebrow: "Who we build Meta Ads for in Bangalore",
    h2: "Different Bangalore businesses need very different Meta Ads playbooks",
    intro:
      "A D2C brand in Indiranagar, a SaaS team in HSR Layout and a clinic in Jayanagar shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "D2C & ecommerce brands",
        title: "You're launching or scaling a consumer brand",
        description:
          "Bangalore's D2C space is crowded, and new brands compete with established names and the convenience of quick delivery. We help you find a sharp angle, test creative in a planned order and judge performance on the economics of each sale, including product-page clarity, stock and repeat-purchase potential, not only ROAS in Ads Manager. Festive moments like Ugadi, Dasara and Diwali get their own planning.",
        tags: ["Launch testing", "Creative angles", "Repeat purchase", "Sale economics"],
      },
      {
        icon: "phone",
        kicker: "Startups, SaaS & B2B",
        title: "You need qualified demos, not just sign-ups",
        description:
          "If you sell software, services or training to working professionals and business owners, we build lead campaigns around a clear offer such as a demo, trial, webinar or audit. We focus on lead relevance and your cost to acquire a customer, and use retargeting only where audience size, consent and platform rules allow.",
        tags: ["Demo", "Webinar", "Lead relevance", "CAC"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, studios & local services",
        title: "You need people from the right part of the city",
        description:
          "Because crossing Bangalore takes time, a clinic, salon, gym, coaching institute or restaurant is often chosen by proximity. We help you define realistic catchments around your location, show proof such as reviews and credentials, and make booking or calling easy, so your team speaks to people who can actually come in.",
        tags: ["Catchment", "Reviews & proof", "Call", "Booking"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, education & high-consideration",
        title: "You're selling something people research for weeks",
        description:
          "For property, higher education, upskilling and other long decisions, one ad won't close the sale. We plan the sequence: awareness first, then relevant messages to people who engaged, then a clear next step like a site visit or counselling call, all within consent and platform rules.",
        tags: ["Site visits", "Counselling calls", "Engaged audiences", "Consent & platform rules"],
      },
    ],
    cta: { label: "Review What Your Campaign Needs Next" },
  },

  /* ───────────── 5 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "How we work",
    h2: "A test-and-learn process, from account review to scaling what works",
    cta: { label: "Discuss Your Campaign Requirements" },
    steps: [
      {
        phase: "Discover",
        title: "We learn your customer, market and offer",
        chips: ["Customer group", "Micro-markets", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of Bangalore (or beyond) matter, which languages they respond to, how your sales process works and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running",
        chips: ["Account history", "Creative", "Landing page", "Tracking", "Follow-up"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and lead handling, and tell you plainly what's working and what's holding you back, including accounts run by another agency.",
      },
      {
        phase: "Plan",
        title: "We agree a test plan and the numbers that matter",
        chips: ["Conversion goal", "CAC target", "Test order", "Reporting"],
        description:
          "We define the conversion goal, agree the numbers we'll judge by (including CAC or lead quality where your data supports it), set the order of our first tests and agree the reporting rhythm.",
      },
      {
        phase: "Launch",
        title: "We launch with a structure built to learn",
        chips: ["Campaign structure", "Ad copy", "Creative", "Conversion path"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by micro-market or customer group, and check the conversion path before spend begins.",
      },
      {
        phase: "Improve",
        title: "We scale what's proven and retire what isn't",
        chips: ["Delivery", "Creative results", "Lead quality", "Scaling decisions"],
        description:
          "We review delivery, creative performance and lead quality in context, document every test result, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "Ads Manager shows what Meta counted. You need to know what your business gained.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per lead help us diagnose delivery, but they don't show whether you're building a profitable customer base. We agree with you on the actions that matter, such as a booked demo, an appointment or a purchase, and, where your data allows, tie them to customer acquisition cost and payback.",
      "If you can share reliable lead or sales feedback from your team or CRM, we weigh lead relevance alongside lead volume. Without that feedback, we tell you what we can and can't conclude instead of guessing.",
      "We also check the destination: does it continue the ad, give comparison-minded visitors the proof they need, and load quickly on mobile? Tracking depends on your site, consent setup and integrations, so Pixel, Conversions API or CRM work is scoped to your actual stack.",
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
        items: ["Booked demo", "Appointment or visit", "Purchase"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Lead relevance", "Customer acquisition cost", "Payback"],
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
      "No tracking method can guarantee perfect attribution, and CAC figures are only as good as the data behind them. We'll show you where the gaps are.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Built for teams that move fast and need to know what's working",
    intro:
      "Bangalore teams don't have time for vague reports or slow agencies. We work across performance marketing, web development, search and automation, so when the real constraint is a slow landing page, a missing event or a slow lead-handling process, we can help fix it with you instead of just pointing at it.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We think in CAC and payback, not just cost per lead",
        description:
          "A cheap lead that never buys is expensive. Where your data allows, we judge campaigns by what a real customer costs you and how fast it pays back.",
      },
      {
        icon: "eye",
        title: "We design for people who compare",
        description:
          "Your buyers check reviews and alternatives. We build the proof, clarity and next step into the ad and the page so you win the comparison, not just the click.",
      },
      {
        icon: "link",
        title: "We test fast and write down what we learn",
        description:
          "Creative and audience tests run in a planned order, and every result is documented, so you build knowledge instead of repeating experiments.",
      },
      {
        icon: "file",
        title: "We work like a remote part of your team",
        description:
          "Clear scope, shared reporting and direct conversations, so you always know what's being tested and why, and who to ask.",
      },
    ],
    closingNote:
      "We work with Bangalore businesses remotely, alongside clients across India and international markets. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Bangalore clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked what a good customer is worth to us before they touched the budget. Every test after that had a clear reason.",
        name: "Kavya Nair",
        role: "Co-founder",
        company: "Kaveri Botanicals",
        area: "Indiranagar, Bangalore",
        engagement: "D2C · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Rohan Kulkarni",
        role: "Head of Growth",
        company: "StackPulse Software",
        area: "HSR Layout, Bangalore",
        engagement: "B2B lead generation · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They fixed our tracking and our booking page before asking for more budget. That made the rest of the work make sense.",
        name: "Meera Krishnan",
        role: "Founder",
        company: "Jayanagar Dental Studio",
        area: "Jayanagar, Bangalore",
        engagement: "Local lead generation · Facebook Ads",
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
        description: "Reach Bangalore buyers at the moment they search for what you offer.",
        href: "/bangalore/google-ads-management",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the organic visibility and review-ready presence people check while they compare.",
        href: "/bangalore/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build mobile apps for Bangalore startups and service brands that drive retention and repeat orders.",
        href: "/india/bangalore/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build faster, proof-led pages that turn campaign visits into demos, bookings or orders.",
        href: "/bangalore/website-design-company",
        verified: true,
      },
      {
        title: "Ecommerce Development",
        description: "Build fast, conversion-ready online stores and checkouts built for paid traffic.",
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
    h2: "Meta Ads in Bangalore: questions we get asked",
    items: [
      {
        question: "How do you work with Bangalore businesses remotely?",
        answer:
          "Meta Ads management doesn't depend on being in the same city, and many Bangalore teams already work remotely. We work through calls, shared reporting and clearly agreed scope. If an in-person meeting would help, we can discuss it.",
      },
      {
        question: "Why does advertising in Bangalore feel so competitive and expensive?",
        answer:
          "Many advertisers target the same professionals and neighbourhoods, so the auction is busy. We can't change that, and we don't promise lower costs. What we can improve is what you control: offer clarity, creative, audience structure, the page people land on and how fast you follow up.",
      },
      {
        question: "Can you target specific areas like Whitefield, Koramangala or Electronic City?",
        answer:
          "Yes. We define catchments around a location and plan them by micro-market, because audiences in Koramangala, Whitefield, Jayanagar and North Bangalore behave differently. With city traffic, a tight radius often suits clinics and local services, while an online brand may target all of Bangalore or beyond. We'll recommend the approach once we understand your service area.",
      },
      {
        question: "Can you run ads in Kannada, Hindi or English?",
        answer:
          "Yes. Bangalore's audience is multilingual, so we can plan messaging in the language your customers are most likely to respond to, test languages and angles against each other, and consider others such as Tamil or Telugu where your audience warrants it. You confirm any copy before it goes live.",
      },
      {
        question: "Can Meta Ads work for SaaS or B2B companies?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a demo, webinar or audit, and are judged on lead relevance and cost to acquire a customer, not on form-fill volume. We'll tell you honestly if another channel such as search should lead.",
      },
      {
        question: "Can a new D2C brand compete with bigger brands on Instagram?",
        answer:
          "It can, by being sharper rather than louder: a clear niche, a strong angle, proof people can check and creative tested in a planned order. We also look at the economics of each sale, so you know whether scaling is worth it.",
      },
      {
        question: "What is included in Meta Ads management?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, audience and offer testing, ad copy, creative direction, monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM integrations with you for each engagement.",
      },
      {
        question: "Should we use instant forms or a website landing page?",
        answer:
          "It depends on your offer and how much context a prospect needs. Instant forms reduce friction; a landing page can add the proof and detail comparison-minded buyers want before they enquire. Where volume allows, we compare both on lead quality and reliable conversion data.",
      },
      {
        question: "Do we need Meta Pixel or Conversions API?",
        answer:
          "Not every account needs the same setup. These tools can help measure website events, but what you need depends on your site, event definitions, consent handling, access and integrations. We review and test any implementation, and none guarantees perfect attribution.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, CAC or sales usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality and follow-up. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO builds the visibility people check while they compare. We assess each channel's contribution in the context of your customer journey and measurement.",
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
    h2: "Let's work out what your Bangalore campaigns need next",
    body: "Tell us what you're building, who you're trying to reach in Bangalore and what isn't working yet. We'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why leads aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Bangalore · Facebook and Instagram advertising",
  },
};

export default bangaloreMetaAds;