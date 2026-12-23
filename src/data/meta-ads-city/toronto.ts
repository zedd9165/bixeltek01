import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Toronto, Ontario, Canada
 * Written for Toronto and the Greater Toronto Area (GTA). Not adapted from the Saudi pages (Riyadh, Al Khobar, Jeddah, Dammam)
 * or from the Hyderabad and Bangalore pages. Canadian spelling is used on purpose (neighbourhood, optimization, centre).
 *
 * Toronto angle (context below comes from research, not assumption):
 *  - A very crowded agency market: public listicles show dozens of small Toronto agencies selling Meta Ads, so the
 *    primary phrase is HEAVILY contested. The page therefore competes on honesty, scope and fit, and the keyword plan
 *    leans on vertical and municipality long-tail terms (home services, clinics, real estate, Mississauga/Brampton/Vaughan)
 *  - The GTA is many cities: Toronto, Mississauga, Brampton, Vaughan, Markham, Oakville, Scarborough, North York, Etobicoke.
 *    Customers live in one, work in another. Plan by municipality, service area and drive/transit time
 *  - Very multilingual: Mandarin and Cantonese are the 2nd and 3rd most common mother tongues in the Toronto census area
 *    (2021 census). Other large communities (South Asian, Filipino, Caribbean, Italian, Portuguese, Persian etc.) –
 *    VERIFY the exact language list from Statistics Canada before naming more than Mandarin and Cantonese
 *  - Local-lead economy: home services, renovation, trades, moving, clinics, dental, physio are the big paid-social verticals
 *  - Real estate: RECO advertising rules (brokerage name and registrant name shown prominently, permitted terms – RECO Bulletin 5.1),
 *    plus Meta Special Ad Categories for Housing and Financial Products and Services apply to Canada and limit targeting
 *    (no postal-code targeting, no lookalikes, limited age/gender). VERIFY current Meta wording before publishing
 *  - Privacy and consent: PIPEDA (and provincial rules where they apply) and CASL (consent for commercial electronic messages;
 *    covers email, instant messaging and social media messages). VERIFY exact CASL scope for SMS follow-up with a lawyer
 *  - Seasons shape demand: spring property market, summer renovation and moving, back-to-school, Black Friday, Boxing Day,
 *    winter furnace/snow services, plus Lunar New Year, Diwali, Eid and other community moments
 *  - Calls, instant forms, Google Business Profile reviews and web chat are where most Canadian local customers convert.
 *    WhatsApp matters in some communities but is NOT the lead path here, unlike the Saudi pages
 *  - Time zone: Toronto is 9.5 hours behind Hyderabad in daylight time and 10.5 hours in standard time. Say this plainly
 *  - Tech and startup scene (Toronto–Waterloo corridor): SaaS, fintech and B2B audiences, mostly handled in the FAQ
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush).
 * Keyword research note: "Meta Ads agency Toronto" returns a wall of agency listicles and directories, so expect
 * high competition. Confirm volume and difficulty, and plan separate vertical pages for the long-tail terms.
 *  Primary   → "Meta Ads agency Toronto" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Toronto" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency GTA / Canada, Facebook/Instagram ads Toronto, paid social Toronto, lead generation Toronto,
 *              home services / clinics / real estate / ecommerce Toronto, Mississauga and Brampton variants
 *  Spelling note: use "Toronto" as the main form. "GTA" and "Greater Toronto Area" go in supporting terms and body copy.
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Toronto from Hyderabad",
 * never "our Toronto office/team" unless a Canadian presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Toronto or the Canadian market. Platform-policy and regulatory wording changes often –
 * VERIFY current wording before publishing.
 */
export const torontoMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-toronto",
  city: "Toronto",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-toronto",
    // ≈ 59 chars – primary keyword first
    metaTitle: "Meta Ads Agency Toronto | Facebook & Instagram Ads | Bixeltek",
    // ≈ 158 chars
    metaDescription:
      "Meta Ads agency Toronto for home services, clinics, real estate and ecommerce. Facebook and Instagram campaigns built for booked quotes, calls and real sales.",
    primaryKeyword: "Meta Ads agency Toronto",
    supportingTerms: [
      "Meta Ads management Toronto",
      "Meta Ads agency GTA",
      "Meta Ads agency Canada",
      "Facebook Ads agency Toronto",
      "Instagram Ads agency Toronto",
      "paid social agency Toronto",
      "social media advertising Toronto",
      "lead generation Toronto",
      "Meta Ads for home services Toronto",
      "Meta Ads for clinics Toronto",
      "Meta Ads for real estate Toronto",
      "Meta Ads for ecommerce Canada",
      "Meta Ads Mississauga and Brampton",
      "performance marketing agency Toronto",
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
    { section: "logoStrip" }, // external – your existing client-logo marquee
    { section: "measurement" },
    { section: "testimonials" },
    { section: "related" }, // external
    { section: "faq" }, // external
    { section: "finalCta" }, // external
  ],

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "Meta Ads Agency · Toronto, Ontario",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Toronto",
      after: " for home services, clinics, property and online brands",
    },
    body: [
      "In the Greater Toronto Area, your customer may live in Scarborough, work downtown, shop in Mississauga and speak English, Mandarin or Punjabi at home. They also have plenty of businesses like yours to choose from, and plenty of agencies offering to help you reach them. Getting seen is the easy part. Getting the right person in your real service area to call, book a quote or buy is the hard part. We plan and manage your Facebook and Instagram campaigns around that reality, from message and creative to calls, forms, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned by service area, not by postal code guesswork",
        description: "The GTA is many cities, so we plan by municipality, neighbourhood and travel time, not as one blended audience.",
      },
      {
        icon: "eye",
        title: "Built to earn trust in a comparison market",
        description: "We write the hook, offer and proof so you hold up when people check reviews and compare three quotes.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to call, form or booking, and check that someone follows up quickly and within the rules.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Toronto",
        headline: "Get a free quote or call us",
        subline: "Downtown · North York · Scarborough",
        cta: "Get quote",
        likes: "1,248",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-26%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "104", trend: "+18%" },
        calls: { label: "Booked quotes", value: "47" },
        catchment: {
          label: "GTA service areas",
          areas: ["Downtown", "North York", "Scarborough", "Etobicoke", "Mississauga"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Toronto businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for the GTA's buyers.",
    stats: [
      { value: "5+", label: "Years of Experience running Instagram and Facebook ads" }, // VERIFY
      // VERIFY – needs documented proof; avoid pairing with any guarantee wording.
      { value: "7-10X", label: "ROAS achieved for DTDC, ecommerce, dental clinics and more across industries" },
      { value: "4.9/5", label: "Average client rating" }, // VERIFY source of rating
      { value: "3", label: "Markets we run ads in: India, North America, Saudi Arabia" },
    ],
    factors: [
      {
        icon: "pin",
        title: "Remote, and upfront about it",
        description:
          "We run campaigns for Canadian businesses remotely through video calls, messaging and shared dashboards, scheduling calls and reviews in your morning with an agreed response window in scope.",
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
        description: "We won't guarantee leads, sales or ROAS, and we won't run campaigns that ignore Meta's policies or Canadian advertising and privacy rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Toronto need more than a good ad",
    h2: "In Toronto, credibility and speed decide who wins the enquiry.",
    body: [
      "Your customer might be a homeowner in Etobicoke comparing three roofers, a family in Scarborough choosing a dentist, a first-time condo buyer downtown or a newcomer to Canada searching in their own language. They compare before they enquire: your Google reviews, your website, your Instagram and often a recommendation from a community group. A campaign can win the click and still lose the enquiry in that credibility check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A form fill, a booked quote and a paid job are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Toronto business, that could mean a roofing company in Mississauga reaching homeowners inside its real service radius, a physiotherapy clinic in North York reaching people who can get there after work, or a real estate team building ads that meet RECO's rules and Meta's housing category limits before launch. The right approach depends on your business model, your service area and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The crowded GTA feed",
          icon: "pen",
          leak: "Your ad looks like every other contractor, clinic or brand in the GTA, so people scroll past or click out of curiosity, not intent.",
          check: "We review your hook, offer and proof against what your audience already sees, and test angles to find what earns the right click, not just the cheapest one.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before enquiring, people open your Google reviews, website and Instagram, and find few reviews, no real photos or a site that is slow on a phone.",
          check: "We look at the proof around the ad (reviews, credentials, real project photos and, where required, licence or registration details) and whether your page works on mobile.",
        },
        {
          title: "Service area and commute",
          icon: "database",
          leak: "Your budget reaches people across the GTA who won't cross it for a quote or an appointment, or who sit outside the area you can actually serve.",
          check: "We check your catchment by municipality, neighbourhood and travel time, and whether budget follows where real customers live and work.",
        },
        {
          title: "Follow-up speed and consent",
          icon: "phone",
          leak: "An enquiry arrives after hours and sits unanswered, or a follow-up email or text goes out without proper consent, and the customer chooses whoever replied first.",
          check: "We check response times against your hours, where leads wait, and whether your follow-up meets Canadian consent rules.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how the GTA actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Toronto, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Municipality and service-area structure",
        description:
          "Problem: one GTA-wide campaign treats Toronto, Mississauga, Brampton, Vaughan and Markham as the same audience, and spends where you can't serve or customers won't travel. Our fix: we structure your account around the municipalities, neighbourhoods and customer groups that matter to you, with budgets that follow your real service area and travel time.",
        tags: ["Municipalities", "Service area", "Budget split"],
      },
      {
        icon: "users",
        title: "Multilingual and community audience strategy",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this line.
        description:
          "Problem: English-only ads miss communities that search and decide in another language, while machine-translated copy damages trust. Our fix: we write clear English first, then test additional languages where your customers use them, such as Mandarin, Cantonese or Punjabi, with a native reader checking the copy before it runs.",
        tags: ["Clear English copy", "Community languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that earns trust before the click",
        description:
          "Problem: stock photos and generic claims that look like every competitor. Our fix: we brief mobile-first creative built on real project photos, reviews, plain pricing cues and a strong first-second hook, planned around the spring property market, summer renovation and moving season, back-to-school, Black Friday, Boxing Day and community moments such as Lunar New Year and Diwali. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Real proof", "Short video", "Seasonal calendar"],
      },
      {
        icon: "sliders",
        title: "Lead paths: calls, instant forms and messaging",
        description:
          "Problem: instant forms flood your team with low-intent leads, or good enquiries go cold because nobody called back. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's a call, a form with qualifying questions, a landing page or Messenger and Instagram messaging, then monitor delivery and response.",
        tags: ["Calls", "Qualifying forms", "Landing pages"],
      },
      {
        icon: "scan",
        title: "Tracking, privacy and consent review",
        description:
          "Problem: reports that count every form fill as a win, tracking weakened by browser privacy limits, and follow-up that may not meet Canadian consent rules. Our fix: we review your Meta Pixel and Conversions API setup where applicable, check how checkout and booking events appear in your data, discuss feeding closed jobs back to Meta, and flag consent gaps.",
        tags: ["Pixel & CAPI", "Offline results", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and ad-category checks",
        description:
          "Problem: ads rejected or limited because they fall under Meta's housing, employment or financial-products rules or make health claims, and reports that explain the past but don't say what to do next. Our fix: we check category and policy requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Category checks", "Spend & delivery", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM integrations, call tracking and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM & call tracking",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · USE CASES ───────────── */
  useCases: {
    eyebrow: "Who we build Meta Ads for in Toronto",
    h2: "Different Toronto businesses need very different Meta Ads playbooks",
    intro:
      "A roofer in Mississauga, a physio clinic in North York and a condo realtor downtown shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Home services, renovation, trades & moving",
        title: "You need booked quotes from homeowners inside your real service area",
        description:
          "GTA homeowners usually compare several quotes before they choose, and demand moves with the seasons: roofing, landscaping and renovation in the warmer months, heating, plumbing and snow services in winter, and moving around peak dates. We build lead campaigns around a clear next step such as a call or a booked quote, aimed at the municipalities you can serve, and judge them on qualified calls, booked quotes and jobs won, not form-fill volume.",
        tags: ["Booked quotes", "Service area", "Call tracking", "Seasonal demand"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, physio, beauty & wellness",
        title: "You need appointments from people who can actually reach you",
        // VERIFY – Ontario's regulatory colleges set advertising rules for many health professions; confirm wording per profession.
        description:
          "Patients compare clinics on location, reviews and how quickly someone answers. We build lead campaigns around a clear next step such as a call or an online booking, aimed at the neighbourhoods people can reach by car or transit. Health professions in Ontario are regulated and their colleges set advertising rules, so we ask what applies to you, keep claims factual and help you reply fast, because the first clinic to answer often gets the appointment.",
        tags: ["Online booking", "Call", "Professional rules", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, mortgage & PropTech",
        title: "You're marketing property in a market where the rules shape the ad",
        description:
          "Ontario real estate advertising has to name the brokerage and any agent clearly, using registered names and permitted terms, and Meta treats housing and financial-product ads as special categories in Canada, which limits targeting options such as postal codes and lookalike audiences. We plan the sequence around those limits: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. You confirm the final rules with your brokerage or your own adviser.",
        tags: ["RECO-ready creative", "Meta housing category", "Viewings", "Engaged audiences"],
      },
      {
        icon: "phone",
        kicker: "Ecommerce, retail, restaurants & direct-to-consumer brands",
        title: "You're selling to shoppers with every option one tap away",
        description:
          "Toronto shoppers compare your store with national chains and global marketplaces in a single scroll. We help you build offers and creative that stand out, judge performance on profit and blended acquisition cost, not just reported purchases, and plan around peaks like Black Friday, Boxing Day and the holiday season. For restaurants and venues, we focus on visits, orders and Google Maps actions.",
        tags: ["Blended CAC", "Shopify / Interac / Apple Pay", "Offer testing", "Visits & orders"],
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
        title: "We learn your customer, service area and offer",
        chips: ["Customer group", "Service area", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of the GTA you can really serve, which languages and tone they respond to, how your sales process works and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running and what rules apply",
        chips: ["Account history", "Creative", "Lead follow-up", "Tracking", "Compliance"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and how enquiries are handled, and check which category and professional requirements apply to you, including accounts run by another agency.",
      },
      {
        phase: "Plan",
        title: "We agree the plan, the rules and the numbers that matter",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "We choose the initial campaign approach, define your conversion goal (a qualified call, a booked quote, an appointment, a viewing, a paid order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with real proof and a working response path",
        chips: ["Copy", "Creative", "Campaign setup", "Call / form path"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by municipality or customer group, and check that the call, form or booking path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the season and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around the property market, renovation season, back-to-school, Black Friday and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimization",
    h2: "In a crowded auction, the advertiser who knows what each lead is worth wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per lead help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as a qualified call, a booked quote, an appointment, a viewing or a paid order, and review how reliable the data behind them is.",
      "If you can share dependable lead or sales feedback from your team, your booking system, your CRM or your store, we weigh lead quality alongside lead volume. For home services and clinics, we look at close rates, show-up rates and revenue per job as well as enquiries. For property campaigns, where a sale takes weeks or months, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at profit and blended acquisition cost, not only the purchases Meta reports.",
      "Canadian privacy law applies to personal information collected from people in Canada, and Canada's anti-spam law requires consent for many commercial email, text and social media messages. Browser privacy limits also affect tracking. Pixel, Conversions API and CRM work is therefore scoped to your actual stack and consent setup and reviewed with you, and you should confirm legal requirements with your own adviser.",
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
        items: ["Qualified call", "Booked quote or appointment", "Paid order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Close rate & revenue per job", "Show-up rate", "Blended acquisition cost"],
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
    h2: "Paid social for a market where everyone already has an agency pitch",
    intro:
      "As a Meta Ads agency serving Toronto, we work across performance marketing, web development, search and automation. You have plenty of choice in the GTA, so we keep the offer simple: clear scope, honest reporting and help with the parts outside Ads Manager that often hold results back, such as a slow mobile page, a form that loses people or an inbox where new leads wait. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the GTA you actually serve",
        description:
          "Your customers cross city lines every day, so we plan around municipality, service area and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of follow-up.",
      },
      {
        icon: "eye",
        title: "We write plain English, and community languages where they matter",
        description:
          "Copy is clear and direct for a comparison-minded audience, and we test additional languages, reviewed by native readers, for the communities that search and decide in them.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, booking or checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag Canadian and platform rules early",
        description:
          "Meta's special ad categories, RECO advertising rules, professional-college rules, privacy law and anti-spam consent can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Toronto and the GTA, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Canadian clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked how many quotes turn into jobs before they touched the budget. Every test after that had a clear reason.",
        name: "Daniel Kowalski",
        role: "Owner",
        company: "WestEnd Roofing & Exteriors",
        area: "Mississauga, ON",
        engagement: "Lead generation · Facebook Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Priya Patel",
        role: "Clinic Manager",
        company: "North York Active Physio",
        area: "North York, Toronto",
        engagement: "Appointment leads · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They judged our campaigns on profit, not just reported purchases. That changed how we spent every dollar after.",
        name: "Hannah Tremblay",
        role: "Marketing Manager",
        company: "Harbourfront Goods",
        area: "Toronto, ON",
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
        description: "Reach people across the GTA at the moment they search for what you offer.",
        href: "/toronto/google-ads-management",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the Google Business Profile, reviews and local search visibility people check before they call you.",
        href: "/toronto/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build custom mobile apps for Toronto businesses that turn repeat customers into loyal users.",
        href: "/canada/toronto/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages and booking flows that turn campaign visits into calls, quotes, appointments or orders.",
        href: "/toronto/web-design",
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
        description: "Connect Meta leads to CRM routing and automated follow-up so enquiries never go cold.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Toronto and the GTA: questions we get asked",
    items: [
      {
        question: "How do you work with Toronto businesses remotely?",
        answer:
          "As a Meta Ads agency for Toronto businesses, we work remotely through video calls, messaging and shared reporting, scheduling calls and reviews in your morning with an agreed response window in the scope. If you need someone on site, we're not the right fit, and we'll say so.",
      },
      {
        question: "What does Meta Ads management in Toronto include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, ad copy, creative direction, lead path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or call-tracking integrations with you for each engagement.",
      },
      {
        question: "Toronto has a lot of agencies. Why choose a remote one?",
        answer:
          "You may not need to, and that's a fair question to ask any agency. Whoever you hire, ask who actually builds and manages the campaigns, how fees are structured, what is included in the scope and for references at a budget like yours. Our case is clear scope, plain-language reporting and a focus on the whole journey, including the page, follow-up and measurement, not only the ad.",
      },
      {
        question: "Can you target neighbourhoods and municipalities across the GTA?",
        answer:
          "Yes. The GTA is many cities, so we plan catchments by municipality, neighbourhood, travel time and customer group, from downtown Toronto to Mississauga, Brampton, Vaughan and Markham. A trades business may need a tight service area, while an online brand may target all of Canada. We'll recommend the approach once we understand where you can serve customers.",
      },
      {
        question: "Can you run ads in languages other than English?",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this answer.
        answer:
          "Yes, where it makes commercial sense. Mandarin and Cantonese are among the most common first languages in the Toronto area, and many other communities respond best to ads in their own language. We write clear English first, test additional languages with a native reader checking the copy, and you confirm everything before it goes live.",
      },
      {
        question: "Should we send people to a call, an instant form, messaging or a landing page?",
        answer:
          "It depends on your offer and how your team works. Calls suit urgent, high-value services, forms with qualifying questions can filter out low-intent leads, and a landing page adds proof and detail for bigger decisions such as renovations or property. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can follow up quickly.",
      },
      {
        question: "Do Meta Ads work in Canada, or should we use Google, TikTok or LinkedIn?",
        answer:
          "Meta reaches a large share of Canadian adults across Facebook and Instagram, but Google captures people who are already searching, TikTok reaches younger audiences, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Can Meta Ads work for home services and trades in the GTA?",
        answer:
          "They can, with the right offer and service area. We focus on booked quotes and jobs won, plan around seasonal demand and make sure calls and forms are answered quickly. We also check whether search should capture part of the demand, because homeowners often search when a problem is urgent.",
      },
      {
        question: "Can you advertise a clinic, dental practice or wellness centre?",
        answer:
          "Yes, within the rules. Health professions in Ontario are regulated, and their colleges set advertising rules that differ by profession, so we ask what applies to you, keep claims factual and avoid exaggerated promises. We then focus on getting qualified patients to call or book, and on how quickly your team replies.",
      },
      {
        question: "Can you run Meta Ads for real estate and mortgage businesses?",
        answer:
          "Yes, with care. Ontario real estate ads must name the brokerage and agent clearly, using registered names and permitted terms, and Meta applies special ad category rules to housing and financial-product ads in Canada, which limit targeting such as postal codes and lookalike audiences. We build creative and audiences around those limits, and you confirm the final rules with your brokerage or your own adviser.",
      },
      {
        question: "We sell online. How do you handle checkout events and profit reporting?",
        answer:
          "We review how purchases, add-to-carts and checkout events appear in your tracking and check that Pixel and Conversions API data agree with your store. Where your data allows, we judge campaigns on profit and blended acquisition cost, not only the purchases Meta reports. Checkout and tracking changes are scoped with you separately.",
      },
      {
        question: "Can Meta Ads work for SaaS, startups and B2B companies?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a demo, trial, webinar or consultation, and are judged on lead relevance and cost to win a customer, not form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "Can you advertise immigration, education or professional services?",
        // VERIFY – confirm the regulators and Meta policy wording for immigration and education advertisers before publishing.
        answer:
          "In many cases, yes, but these categories are regulated and platform policies are strict about misleading claims. We ask for your registration or licence details, keep promises accurate and avoid guaranteeing outcomes. You should confirm what applies to your business with the relevant regulator or your own adviser.",
      },
      {
        question: "What Canadian privacy and advertising rules should we know about?",
        answer:
          "Several can apply depending on what you do. Canadian privacy law covers how you collect and use personal information, and Canada's anti-spam law requires consent for many commercial email, text and social media messages. Real estate advertising has its own rules, regulated health professions have college rules, and Meta limits targeting for housing, employment and financial-product ads. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, close rates, show-up rates or profit usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around the property market, renovation season and the holiday period. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO and your Google Business Profile build the trust people check before they call. We assess each channel's contribution in the context of your customer journey and measurement.",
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
    h2: "Let's work out what your Meta Ads management in Toronto needs next",
    body: "Tell us what you're selling, where in the GTA you can serve customers and what isn't working yet. As your Meta Ads agency in Toronto, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Toronto · Facebook and Instagram advertising",
  },
};

export default torontoMetaAds;