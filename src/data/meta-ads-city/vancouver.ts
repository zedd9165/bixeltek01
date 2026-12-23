import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Vancouver, British Columbia, Canada
 * Written for Vancouver and Metro Vancouver. Not adapted from the Toronto page, the Saudi pages (Riyadh, Al Khobar,
 * Jeddah, Dammam) or the Hyderabad and Bangalore pages. Canadian spelling is used on purpose (neighbourhood, centre, optimization).
 *
 * Vancouver angle (context below comes from research, not assumption):
 *  - Metro Vancouver is a string of cities split by water, mountains and bridges: Vancouver, Burnaby, Richmond, Surrey,
 *    Coquitlam and the Tri-Cities, Langley, Delta, New Westminster and the North Shore (North Vancouver, West Vancouver).
 *    A customer on the North Shore or in Surrey will not cross to downtown for every service. Plan by municipality,
 *    bridge/SkyTrain/drive time and customer group
 *  - Languages: Cantonese is the second most common first language in the City of Vancouver (about 4.25%, 2021 census).
 *    Mandarin, Punjabi and Tagalog speakers are growing across B.C. VERIFY exact Metro Vancouver figures (and Punjabi in
 *    Surrey) from Statistics Canada before quoting any number
 *  - Visitor economy: Destination Vancouver reports 11.3 million overnight visitors and about $8.8B in tourism revenue
 *    for 2025, and says demand outstrips hotel supply in summer. VERIFY before using any figure in copy (copy stays general)
 *  - Lifestyle and wellness: outdoor, fitness, yoga, physio and chiropractic, specialty food and coffee, ski season,
 *    a rainy autumn and winter. Many shoppers respond to brands that feel local and genuine
 *  - Real estate: BCFSA advertising rules (brokerage name clear and prominent, approved team names, unlicensed team
 *    members identified, no misleading or unsupported claims). Presale and new-development marketing has its own rules in B.C.
 *    (VERIFY the exact development-marketing requirements). Meta Special Ad Categories for Housing and Financial Products
 *    and Services apply to Canada and limit targeting (no postal-code targeting, no lookalikes). VERIFY current Meta wording
 *  - Privacy and consent: B.C. has its own private-sector privacy law (PIPA), alongside federal PIPEDA and CASL for
 *    commercial electronic messages. Customer-data uploads and Conversions API use need valid consent. VERIFY with a lawyer
 *  - Ad account currency matters (CAD vs USD sales can distort reported returns). Flag it for ecommerce
 *  - Seasons and moments: summer visitor peak, ski season, back-to-school, Lunar New Year, Vaisakhi, Diwali, Black Friday,
 *    Boxing Day, and long weekends (Victoria Day, Canada Day, B.C. Day, Labour Day)
 *  - Time zone: Vancouver is 12.5 hours behind Hyderabad in daylight time and 13.5 hours in standard time, so the client's
 *    morning is Bixeltek's late evening. Say this plainly
 *  - The public agency field looks smaller than Toronto's (listicles show roughly a dozen local Meta Ads agencies), so the
 *    primary phrase may be less contested. Confirm with real volume and difficulty data
 *  - Calls, online bookings, forms and Google Business Profile reviews are where most local customers convert.
 *    WhatsApp matters in some communities but is NOT the lead path here
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush).
 *  Primary   → "Meta Ads agency Vancouver" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Vancouver" (scope intro, FAQ, final CTA H2)
 *  Secondary → Meta Ads agency Metro Vancouver / British Columbia, Facebook/Instagram ads Vancouver, paid social Vancouver,
 *              lead generation Vancouver, restaurants / clinics / real estate / ecommerce Vancouver, Surrey and Burnaby variants
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Vancouver from Hyderabad",
 * never "our Vancouver office/team" unless a Canadian presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Vancouver or the Canadian market. Platform-policy and regulatory wording changes often –
 * VERIFY current wording before publishing.
 */
export const vancouverMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-vancouver",
  city: "Vancouver",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-vancouver",
    // ≈ 60 chars – primary keyword first
    metaTitle: "Meta Ads Agency Vancouver | Facebook & Instagram Ads | Bixeltek",
    // ≈ 157 chars
    metaDescription:
      "Meta Ads agency Vancouver for hospitality, wellness, real estate and ecommerce. Facebook and Instagram campaigns built for bookings, calls and real sales.",
    primaryKeyword: "Meta Ads agency Vancouver",
    supportingTerms: [
      "Meta Ads management Vancouver",
      "Meta Ads agency Metro Vancouver",
      "Meta Ads agency British Columbia",
      "Facebook Ads agency Vancouver",
      "Instagram Ads agency Vancouver",
      "paid social agency Vancouver",
      "social media advertising Vancouver",
      "lead generation Vancouver",
      "Meta Ads for restaurants Vancouver",
      "Meta Ads for clinics Vancouver",
      "Meta Ads for real estate Vancouver",
      "Meta Ads for ecommerce Canada",
      "Meta Ads Surrey and Burnaby",
      "performance marketing agency Vancouver",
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
    eyebrow: "Meta Ads Agency · Vancouver, British Columbia",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Vancouver",
      after: " for hospitality, wellness, property and online brands",
    },
    body: [
      "Metro Vancouver is a string of cities held apart by water, mountains and bridges. Your customer may live in Burnaby, work downtown, train in North Vancouver and speak English, Cantonese or Punjabi at home, and whether they cross a bridge for you depends on how much they trust you. Getting seen is the easy part. Getting the right person within reach to book, call or buy is the hard part. We plan and manage your Facebook and Instagram campaigns around that reality, from message and creative to bookings, calls, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned around bridges and neighbourhoods",
        description: "Metro Vancouver is split by water, so we plan by municipality, neighbourhood and travel time, not as one audience.",
      },
      {
        icon: "eye",
        title: "Built to feel local and genuine",
        description: "We write the hook, offer and proof so your ad reads like a real neighbourhood business, not a template.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to booking, call or checkout, and check that someone follows up quickly and within the rules.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Vancouver",
        headline: "Book a class or visit us",
        subline: "Downtown · Kitsilano · Burnaby",
        cta: "Book now",
        likes: "876",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-24%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "96", trend: "+17%" },
        calls: { label: "Online bookings", value: "52" },
        catchment: {
          label: "Metro Vancouver areas",
          areas: ["Downtown", "Burnaby", "Richmond", "Surrey", "North Shore"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Vancouver businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for Metro Vancouver's buyers.",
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
        title: "Remote, and upfront about the time difference",
        description:
          "We run campaigns for Canadian businesses remotely through video calls, messaging and shared dashboards, scheduling calls and reviews in your morning with an agreed response window in scope.",
      },
      {
        icon: "file",
        title: "Scope agreed before work begins",
        description: "You'll see the deliverables, dependencies, measurement limits and reporting rhythm up front, before any invoice arrives.",
      },
      {
        icon: "chart",
        title: "Reporting that supports decisions",
        description: "Each report says what changed, what we learned and what we'll scale, stop or test next, in plain language.",
      },
      {
        icon: "shield",
        title: "No fixed-result promises, no rule-bending",
        description: "We won't guarantee leads, sales or ROAS, and we won't run campaigns that ignore Meta's policies or Canadian and B.C. advertising and privacy rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Vancouver need more than a good ad",
    h2: "In Metro Vancouver, the enquiry goes to whoever feels local and replies first.",
    body: [
      "Your customer might be a Kitsilano runner looking for a physio, a family in Surrey choosing a dentist, a visitor planning a long weekend, or a first-time buyer in Burnaby watching presale launches. Each has seen a feed full of polished ads. Before they enquire, they check your Google reviews, your Instagram and often what friends or local community groups say. A campaign can win the click and still lose the booking in that credibility check.",
      "That's why we look at the whole journey. We connect your objective to the audience, message, proof and response path, and to the conversion data behind it, so you can see where people drop off between 'saw the ad' and 'became a customer'. A booking, a show-up and a repeat customer are not worth the same, and we don't treat them as if they are.",
    ],
    localNote:
      "For a Vancouver business, that could mean a yoga studio in Kitsilano reaching people who can realistically get there by bike, bus or SkyTrain, a North Shore restaurant timing its offers for rainy evenings and ski-season weekends, or a real estate team building ads that meet BCFSA's rules and Meta's housing category limits before launch. The right approach depends on your business model, your area and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The template ad",
          icon: "pen",
          leak: "Your ad looks like a national brand or a stock template, in a region where people respond to businesses that feel local and genuine.",
          check: "We review your hook, offer and imagery against what your audience already sees, and test angles built on real people, places and proof.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before booking, people open your Google reviews, Instagram and website, and find few reviews, old posts or a site that is slow on a phone.",
          check: "We look at the proof around the ad (reviews, credentials, real photos and, where required, registration or licence details) and whether your page works on mobile.",
        },
        {
          title: "Bridges, traffic and neighbourhoods",
          icon: "database",
          leak: "Metro Vancouver is split by water and bridges, so a customer on the North Shore or in Surrey may not cross town for your clinic, studio or café at rush hour.",
          check: "We check your catchment by municipality, bridge, SkyTrain and drive time, and whether budget follows where real customers live and work.",
        },
        {
          title: "Weather, seasons and reply speed",
          icon: "phone",
          leak: "A message lands during a rainy commute, a long weekend or a ski-season peak and sits unanswered, and the customer books whoever replied first.",
          check: "We check response times against your hours, long weekends and seasonal peaks, and where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Metro Vancouver actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Vancouver, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Municipality, bridge and transit-aware structure",
        description:
          "Problem: one Metro Vancouver campaign treats Vancouver, Burnaby, Richmond, Surrey and the North Shore as the same audience, and spends where bridges and traffic keep customers away. Our fix: we structure your account around the municipalities, neighbourhoods and customer groups that matter to you, with budgets that follow real travel time and your service area.",
        tags: ["Municipalities", "Travel time", "Budget split"],
      },
      {
        icon: "users",
        title: "Multilingual and community audience strategy",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this line.
        description:
          "Problem: English-only ads miss communities that search and decide in another language, while machine-translated copy damages trust. Our fix: we write clear English first, then test additional languages where your customers use them, such as Cantonese, Mandarin or Punjabi, with a native reader checking the copy before it runs.",
        tags: ["Clear English copy", "Community languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that feels local and genuine",
        description:
          "Problem: glossy, generic creative that could be from anywhere. Our fix: we brief mobile-first creative built on real people, places and results, planned around the summer visitor season, ski season, back-to-school, Lunar New Year, Vaisakhi, Diwali, Black Friday and Boxing Day. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Real people & places", "Short video", "Seasonal calendar"],
      },
      {
        icon: "sliders",
        title: "Bookings, calls, forms and messaging",
        description:
          "Problem: leads arrive from forms but go cold, or bookings drop because the path from ad to calendar has one step too many. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's an online booking, a call, a qualifying form, a landing page or Instagram and Messenger messaging, then monitor delivery and response.",
        tags: ["Online booking", "Calls", "Qualifying forms"],
      },
      {
        icon: "scan",
        title: "Tracking, privacy and currency review",
        description:
          "Problem: reports that count every click as progress, tracking weakened by browser privacy limits, sales in Canadian and US dollars that distort return figures, and follow-up that may not meet B.C. or federal consent rules. Our fix: we review your Meta Pixel and Conversions API setup where applicable, check your ad account currency and event data, and flag consent gaps.",
        tags: ["Pixel & CAPI", "Account currency", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting and category-rule checks",
        description:
          "Problem: ads rejected or limited because they fall under Meta's housing or financial-products rules or make health claims, and reports that explain the past but don't say what to do next. Our fix: we check category and policy requirements before launch, then report spend, delivery and conversions beside your agreed business indicators, and set out what to scale, stop or test next.",
        tags: ["Category checks", "Spend & delivery", "Next priorities"],
      },
    ],
    note: {
      label: "Scope note",
      text: "Landing-page development, new creative production, Pixel or Conversions API implementation, CRM integrations, booking-system connections and automated follow-up may need separate scoping. We confirm deliverables with you before work begins.",
      separate: [
        "Landing pages",
        "Creative production",
        "Pixel / Conversions API",
        "CRM & booking integrations",
        "Automated follow-up",
      ],
    },
  },

  /* ───────────── 4 · USE CASES ───────────── */
  useCases: {
    eyebrow: "Who we build Meta Ads for in Vancouver",
    h2: "Different Vancouver businesses need very different Meta Ads playbooks",
    intro:
      "A Gastown restaurant, a Kitsilano yoga studio and a presale condo project in Burnaby shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Restaurants, cafés, hotels, tours & experiences",
        title: "You're selling to residents and visitors who all have a view and an option",
        description:
          "Vancouver draws millions of overnight visitors a year, and residents are just as quick to try somewhere new. We build campaigns around a clear next step such as a reservation, a booking or a visit, choose audiences by who is in town and who lives nearby, and judge results on bookings, visits and Google Maps actions, not likes. We plan around the summer visitor peak, ski season, long weekends and rainy evenings, when people choose where to go quickly.",
        tags: ["Reservations", "Visits & bookings", "Google Maps actions", "Seasonal peaks"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, physio, fitness & wellness studios",
        title: "You need members and patients who can realistically show up",
        // VERIFY – B.C. health regulatory colleges set advertising rules by profession; confirm wording for each profession.
        description:
          "Wellness is a serious category here, and people compare studios, clinics and practitioners on reviews, location and how easy it is to book. We build lead campaigns around a clear next step such as an online booking, a trial class or a call, aimed at the neighbourhoods people can reach. Many health professions in B.C. are regulated and their colleges set advertising rules, so we ask what applies to you, keep claims factual and help you reply fast.",
        tags: ["Trial classes", "Online booking", "Professional rules", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, presales, developers & PropTech",
        title: "You're marketing property where both the regulator and Meta set the limits",
        // VERIFY – confirm B.C. development-marketing rules for presales before naming them.
        description:
          "BCFSA's advertising rules require the brokerage name to be clear and prominent, team names to be approved and claims to be accurate and supportable, and new-development marketing in B.C. carries its own requirements. Meta also treats housing and financial-product ads as special categories in Canada, which limits targeting such as postal codes and lookalike audiences. We plan the sequence around those limits: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. You confirm the final rules with your brokerage or your own adviser.",
        tags: ["BCFSA-ready creative", "Meta housing category", "Presale launches", "Viewings"],
      },
      {
        icon: "phone",
        kicker: "Ecommerce, local brands, tech & startups",
        title: "You're selling to a market that notices whether you're genuine",
        description:
          "Outdoor, apparel, food, wellness and design brands compete with national and global names in one scroll, and many shoppers pay attention to whether a brand feels local and honest. We help you build offers and creative that show your real story, judge performance on profit and blended acquisition cost, not just reported purchases, and sort out account currency so reported returns match reality. For software and startup teams, we build lead campaigns around a demo, trial or consultation.",
        tags: ["Blended CAC", "Account currency", "Shopify / Apple Pay", "Demo / trial"],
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
        chips: ["Customer group", "Municipalities", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of Metro Vancouver your customers can reach you from, which languages and tone they respond to, how your sales or booking process works and what outcome the campaign should support.",
      },
      {
        phase: "Audit",
        title: "We review what's already running and what rules apply",
        chips: ["Account history", "Creative", "Booking flow", "Tracking", "Compliance"],
        description:
          "Where access allows, we review campaigns, creative, pages, tracking and how enquiries are handled, and check which category and professional requirements apply to you, including accounts run by another agency.",
      },
      {
        phase: "Plan",
        title: "We agree the plan, the rules and the numbers that matter",
        chips: ["Conversion goal", "First tests", "Reporting", "Measurement limits"],
        description:
          "We choose the initial campaign approach, define your conversion goal (a booking, a show-up, a viewing, a paid order), and agree the first tests, reporting rhythm and any known measurement limits.",
      },
      {
        phase: "Launch",
        title: "We launch with real proof and a working booking path",
        chips: ["Copy", "Creative", "Campaign setup", "Booking / call path"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by municipality or customer group, and check that the booking, call or checkout path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the season and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around visitor season, ski season, long weekends, back-to-school and other peaks, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimization",
    h2: "In a region split by water and bridges, the advertiser who knows which leads can actually show up wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per lead help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as an online booking, a call, a trial class, a viewing or a paid order, and review how reliable the data behind them is.",
      "If you can share dependable feedback from your team, your booking system, your CRM or your store, we weigh lead quality alongside lead volume. For studios and clinics, we look at show-up rates and repeat visits as well as bookings. For presales and property, where decisions take weeks or months, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at profit and blended acquisition cost, and check that your ad account currency matches how you sell, because mixed Canadian and US dollar sales can distort the numbers Meta reports.",
      "British Columbia has its own privacy law for private-sector organizations, alongside federal privacy law and Canada's anti-spam law, which requires consent for many commercial email, text and social media messages. Browser privacy limits also affect tracking. Pixel, Conversions API and CRM work is therefore scoped to your actual stack and consent setup and reviewed with you, and you should confirm legal requirements with your own adviser.",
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
        items: ["Online booking or call", "Trial class or viewing", "Paid order"],
      },
      {
        icon: "badge",
        label: "Business signal",
        caption: "Where your data allows",
        items: ["Show-up & repeat rate", "Lead-to-sale rate", "Blended acquisition cost"],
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
    h2: "Paid social for a region where local feel and fast replies win",
    intro:
      "As a Meta Ads agency serving Vancouver, we work across performance marketing, web development, search and automation. In a region where customers check reviews and compare options before they book, your campaign's next constraint is often outside Ads Manager: a slow mobile page, a booking flow that loses people, or an inbox where new enquiries wait overnight. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the region you actually serve",
        description:
          "Your customers cross bridges, transit lines and municipal borders, so we plan around neighbourhood, travel time and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of follow-up.",
      },
      {
        icon: "eye",
        title: "We write for how Vancouver reads",
        description:
          "Copy is clear, direct and grounded in real proof, and we test additional languages, reviewed by native readers, for the communities that search and decide in them.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, booking or checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag B.C., Canadian and platform rules early",
        description:
          "Meta's special ad categories, BCFSA advertising rules, professional-college rules, B.C. and federal privacy law and anti-spam consent can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Vancouver and Metro Vancouver, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
          "They asked how many bookings turn into regular members before they touched the budget. Every test after that had a clear reason.",
        name: "Maya Chen",
        role: "Owner",
        company: "Kitsilano Movement Studio",
        area: "Kitsilano, Vancouver",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Clear scope, honest reporting and no inflated promises. We always knew what was being tested and why.",
        name: "Liam Gallagher",
        role: "Clinic Manager",
        company: "Metrotown Smile Care",
        area: "Burnaby, BC",
        engagement: "Appointment leads · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "They fixed our account currency and judged campaigns on profit, not just reported purchases. That changed how we spent every dollar after.",
        name: "Sienna Brooks",
        role: "Marketing Manager",
        company: "Pacific Ridge Gear",
        area: "Vancouver, BC",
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
        description: "Reach people across Metro Vancouver at the moment they search for what you offer.",
        href: "/vancouver/google-ads",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the Google Business Profile, reviews and local search visibility people check before they book.",
        href: "/vancouver/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build custom mobile apps for Vancouver businesses that keep customers engaged beyond the ad.",
        href: "/canada/vancouver/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages and booking flows that turn campaign visits into bookings, calls or orders.",
        href: "/vancouver/web-design-services",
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
    h2: "Meta Ads in Vancouver and Metro Vancouver: questions we get asked",
    items: [
      {
        question: "How do you work with Vancouver businesses remotely?",
        answer:
          "As a Meta Ads agency for Vancouver businesses, we work remotely through video calls, messaging and shared reporting, scheduling calls and reviews in your morning with an agreed response window in the scope. If you need someone on site, we're not the right fit, and we'll say so.",
      },
      {
        question: "What does Meta Ads management in Vancouver include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, ad copy, creative direction, booking or lead path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or booking integrations with you for each engagement.",
      },
      {
        question: "Should we hire a Vancouver-based agency instead?",
        answer:
          "Maybe, and it's a fair thing to weigh. A local agency can meet you in person and may know your neighbourhood well. Whoever you choose, ask who actually builds and manages the campaigns, how fees are structured, what the scope includes and for references at a budget like yours. Our case is clear scope, plain-language reporting and a focus on the whole journey, including the page, booking flow and measurement, not only the ad.",
      },
      {
        question: "Can you target Vancouver, Burnaby, Richmond, Surrey and the North Shore?",
        answer:
          "Yes. Metro Vancouver is many cities split by water and bridges, so we plan catchments by municipality, neighbourhood, travel time and customer group. A studio may need a tight radius, while a tour operator or online brand may target the whole region, B.C. or all of Canada. We'll recommend the approach once we understand where your customers come from.",
      },
      {
        question: "Can you run ads in languages other than English?",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this answer.
        answer:
          "Yes, where it makes commercial sense. Cantonese is the second most common first language in the City of Vancouver, and other communities, including Mandarin and Punjabi speakers, respond best to ads in their own language. We write clear English first, test additional languages with a native reader checking the copy, and you confirm everything before it goes live.",
      },
      {
        question: "Should we send people to an online booking, a call, a form or a landing page?",
        answer:
          "It depends on your offer and how your team works. Online booking suits studios and clinics, calls suit urgent services, forms with qualifying questions can filter out low-intent leads, and a landing page adds proof and detail for bigger decisions such as presales or packages. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can follow up quickly.",
      },
      {
        question: "Do Meta Ads work in Canada, or should we use Google, TikTok or LinkedIn?",
        answer:
          "Meta reaches a large share of Canadian adults across Facebook and Instagram, but Google captures people who are already searching, TikTok reaches younger audiences, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Can Meta Ads work for restaurants, hotels and tourism businesses?",
        answer:
          "They can, when the offer and timing are right. We focus on reservations, bookings, visits and Google Maps actions rather than likes, and we plan around the summer visitor season, ski season, long weekends and rainy evenings. We also test whether reaching visitors before they arrive is worth the spend for your venue or experience.",
      },
      {
        question: "Can you advertise a clinic, dental practice, fitness studio or wellness centre?",
        answer:
          "Yes, within the rules. Many health professions in B.C. are regulated, and their colleges set advertising rules that differ by profession, so we ask what applies to you, keep claims factual and avoid exaggerated promises. We then focus on getting qualified people to book, and on how quickly your team replies.",
      },
      {
        question: "Can you run Meta Ads for real estate, presales and developers?",
        answer:
          "Yes, with care. BCFSA's advertising rules require the brokerage name to be clear and prominent, team names to be approved and claims to be accurate and supportable, and new-development marketing in B.C. has its own requirements. Meta also applies special ad category rules to housing and financial-product ads in Canada, which limit targeting such as postal codes and lookalike audiences. We build creative and audiences around those limits, and you confirm the final rules with your brokerage or your own adviser.",
      },
      {
        question: "We sell online. How do you handle account currency and profit reporting?",
        answer:
          "We check that your Meta ad account currency matches how you sell, because mixing Canadian and US dollar sales can distort the returns Meta reports. We also review how purchases and checkout events appear in your tracking and, where your data allows, judge campaigns on profit and blended acquisition cost, not only reported purchases. Checkout and tracking changes are scoped with you separately.",
      },
      {
        question: "Can Meta Ads work for tech, software, film and startup companies?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a demo, trial, webinar or consultation, and are judged on lead relevance and cost to win a customer, not form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "Can you advertise home services and trades in Metro Vancouver?",
        answer:
          "Yes. We focus on booked quotes and jobs won, aim at the municipalities you can serve, and plan around the rainy season, spring and summer renovation, and moving peaks. We also check whether search should capture part of the demand, because homeowners often search when a problem is urgent.",
      },
      {
        question: "Can you advertise education, immigration or international-student services?",
        // VERIFY – confirm the regulators and Meta policy wording for education and immigration advertisers before publishing.
        answer:
          "In many cases, yes, but these categories are regulated and platform policies are strict about misleading claims. We ask for your registration or licence details, keep promises accurate and avoid guaranteeing outcomes. You should confirm what applies to your business with the relevant regulator or your own adviser.",
      },
      {
        question: "What B.C. and Canadian privacy and advertising rules should we know about?",
        answer:
          "Several can apply depending on what you do. British Columbia has its own privacy law for private-sector organizations, and federal privacy law and Canada's anti-spam law can apply too, including consent for many commercial email, text and social media messages. Real estate advertising has BCFSA rules, regulated health professions have college rules, and Meta limits targeting for housing, employment and financial-product ads. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, show-up rates or profit usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around visitor season, ski season and the holiday period. We don't promise a fixed timeline.",
      },
      {
        question: "Can you review campaigns managed by another agency?",
        answer:
          "Yes. With the necessary account access and history, we can review your objectives, structure, creative, tracking, destination pages and business outcomes before recommending priorities.",
      },
      {
        question: "Can Meta Ads work alongside Google Ads and SEO?",
        answer:
          "Yes. Meta can introduce your offer and reconnect with eligible audiences, Google Ads can reach people actively searching, and SEO and your Google Business Profile build the trust people check before they book. We assess each channel's contribution in the context of your customer journey and measurement.",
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
    h2: "Let's work out what your Meta Ads management in Vancouver needs next",
    body: "Tell us what you're selling, which parts of Metro Vancouver your customers come from and what isn't working yet. As your Meta Ads agency in Vancouver, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Vancouver · Facebook and Instagram advertising",
  },
};

export default vancouverMetaAds;