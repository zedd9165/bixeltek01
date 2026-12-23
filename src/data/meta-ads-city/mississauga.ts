import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Mississauga, Ontario, Canada
 * Written for Mississauga and the Peel / GTA catchment around it. Not adapted from the Vancouver or Toronto pages,
 * the Saudi pages or the Hyderabad and Bangalore pages. Canadian spelling is used on purpose (neighbourhood, centre, optimization).
 *
 * Mississauga angle (context below comes from research, not assumption):
 *  - Mississauga is a large suburban city inside the GTA, bordered by Toronto (Etobicoke), Brampton, Oakville and Milton.
 *    Highways 401, 403, 410, 427 and the QEW cross it, so a customer always has another option 15 minutes away. The city is
 *    made of distinct areas: City Centre / Square One, Port Credit, Streetsville, Cooksville, Erin Mills, Meadowvale,
 *    Clarkson, Lakeview, Malton, Heartland, Churchill Meadows. Plan by neighbourhood, highway and drive time, and treat
 *    Brampton / Oakville / Etobicoke as competing catchments, not separate markets
 *  - Languages: after English, the top mother tongues in Mississauga in the 2021 census were Urdu (about 36,000) and Arabic
 *    (about 33,000), with Punjabi, Polish, Mandarin, Cantonese, Tagalog and Gujarati also widely spoken (per local reporting
 *    on Statistics Canada data). VERIFY exact Mississauga / Peel figures from Statistics Canada before quoting any number.
 *    Copy stays general. Hyderabad has a large Urdu- and Hindi-speaking community: if the team can genuinely write and
 *    review Urdu / Hindi, that is a real differentiator, so confirm before naming languages
 *  - Pearson airport economy: Toronto Pearson sits in Mississauga and anchors logistics, hotels, ground transport, airport
 *    workers on shift patterns, and a large B2B and manufacturing cluster around it (Malton, Airport Corporate Centre).
 *    Shift-work and late-evening enquiries are a real pattern. VERIFY before using any airport or GDP figure (copy avoids numbers)
 *  - Hurontario corridor: the Hazel McCallion Line (formerly Hurontario LRT) construction has disrupted traffic and local
 *    businesses along Hurontario for years, and no firm opening date was confirmed in sources found. Copy mentions road works
 *    only in general terms. VERIFY current status before naming the line or a date
 *  - Competition: the local agency field is crowded. Many agencies are headquartered in Mississauga and "Mississauga Meta Ads
 *    agency" listicles already exist. So this page leans on specificity (whole journey, languages, honest scope) and
 *    answers "should we hire a local agency?" openly instead of dodging it
 *  - Real estate: RECO (Real Estate Council of Ontario) advertising rules; mortgage brokerage advertising sits with FSRA;
 *    new-home / presale marketing has its own Ontario requirements (Tarion, HCRA). Meta Special Ad Categories for Housing
 *    and Financial Products and Services apply in Canada and limit targeting (no postal-code targeting, no lookalikes).
 *    VERIFY every named regulator and current Meta wording
 *  - Health: regulated professions in Ontario have their own colleges (e.g. dentistry, medicine, physiotherapy, optometry,
 *    chiropractic) with advertising rules that differ by profession. VERIFY per profession. Ontario's PHIPA can apply to
 *    clinics that handle patient information
 *  - Privacy and consent: Ontario has no general private-sector privacy statute, so federal PIPEDA applies to most
 *    commercial activity, plus CASL for commercial electronic messages (PHIPA for health information custodians).
 *    Customer-data uploads and Conversions API use need valid consent. VERIFY with a lawyer
 *  - Pricing clarity: Ontario HST is 13%. Ads and landing pages should be clear on whether prices include tax. VERIFY
 *    Competition Act pricing rules before making any claim about them in copy (copy only says "price clarity")
 *  - Ad account currency matters (CAD vs USD sales can distort reported returns). Flag it for ecommerce
 *  - Seasons and moments: patio season, long weekends (Victoria Day, Canada Day, Civic Holiday, Labour Day, Thanksgiving,
 *    Family Day), March break, back-to-school, wedding season, Ramadan and Eid, Diwali, Vaisakhi, Lunar New Year,
 *    Black Friday, Boxing Day, and cold, snowy winter evenings
 *  - Time zone: Mississauga is on Eastern Time. Hyderabad is 10.5 hours ahead in standard time and 9.5 hours ahead in daylight
 *    time, so 9 a.m. in Mississauga is about 7:30 p.m. in Hyderabad in winter (6:30 p.m. in summer). Better overlap than
 *    Vancouver, but the client's afternoon is Bixeltek's night. Say this plainly
 *  - Calls, online bookings, forms and Google Business Profile reviews are where most local customers convert.
 *    WhatsApp matters in some communities but is NOT the lead path here
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush before locking).
 *  Selection basis: phrasing used by agencies ranking for Mississauga, "agency" and "management" modifiers, and the
 *  Facebook / Instagram / paid social variants. The primary phrase is contested, so also track long-tail variants.
 *  Primary   → "Meta Ads agency Mississauga" (title, meta description, H1, why intro, FAQ, final CTA body)
 *            → "Meta Ads management Mississauga" (scope intro, FAQ, final CTA H2)
 *  Secondary → Facebook Ads agency Mississauga, Instagram Ads agency Mississauga, paid social / social media advertising
 *              Mississauga, Meta Ads agency Peel Region / GTA / Ontario, lead generation Mississauga,
 *              restaurants / clinics / real estate / ecommerce Mississauga, Brampton and Oakville variants
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Mississauga from Hyderabad",
 * never "our Mississauga office/team" unless a Canadian presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Mississauga or the Canadian market. Platform-policy and regulatory wording changes often –
 * VERIFY current wording before publishing.
 */
export const mississaugaMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-mississauga",
  city: "Mississauga",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-mississauga",
    // ≈ 64 chars – primary keyword first
    metaTitle: "Meta Ads Agency Mississauga | Facebook & Instagram Ads | Bixeltek",
    // ≈ 156 chars
    metaDescription:
      "Meta Ads agency Mississauga for clinics, restaurants, real estate and ecommerce. Facebook and Instagram campaigns built for bookings, calls and real sales.",
    primaryKeyword: "Meta Ads agency Mississauga",
    supportingTerms: [
      "Meta Ads management Mississauga",
      "Facebook Ads agency Mississauga",
      "Instagram Ads agency Mississauga",
      "paid social agency Mississauga",
      "social media advertising Mississauga",
      "Meta Ads agency Peel Region",
      "Meta Ads agency GTA",
      "Meta Ads agency Ontario",
      "lead generation Mississauga",
      "Meta Ads for restaurants Mississauga",
      "Meta Ads for clinics Mississauga",
      "Meta Ads for real estate Mississauga",
      "Meta Ads for ecommerce Canada",
      "Meta Ads Brampton and Oakville",
      "performance marketing agency Mississauga",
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
    eyebrow: "Meta Ads Agency · Mississauga, Ontario",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Mississauga",
      after: " for clinics, restaurants and local brands",
    },
    body: [
      "Mississauga sits between Toronto, Brampton and Oakville, with the 401, 403, QEW and 427 running through it, so your customer always has another option fifteen minutes away. A family in Erin Mills may book a dentist in Oakville, a couple in Malton may drive to Brampton for dinner, and a condo buyer near Square One may be comparing you with a Toronto developer. Getting seen is the easy part. Getting someone who can realistically reach you to book, call or buy is the hard part. We plan and manage your Facebook and Instagram campaigns around that reality, from message and creative to bookings, calls, checkout and performance review.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "pin",
        title: "Planned by neighbourhood and commute",
        description: "Port Credit, Streetsville, Meadowvale and Malton don't behave like one audience, so we plan by neighbourhood, highway and drive time.",
      },
      {
        icon: "eye",
        title: "Written for a multilingual city",
        description: "We write clear English first, then test the languages your customers use at home, with a native reader checking every line.",
      },
      {
        icon: "phone",
        title: "Enquiries your team can handle",
        description: "We build the path from ad to booking, call or checkout, and check that someone replies fast, including evenings and shift-work hours.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Mississauga",
        headline: "Book a visit or class this week",
        subline: "Port Credit · Square One · Streetsville",
        cta: "Book now",
        likes: "812",
      },
      cards: {
        cpl: { label: "Cost per qualified lead", value: "-21%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "88", trend: "+15%" },
        calls: { label: "Online bookings", value: "47" },
        catchment: {
          label: "Mississauga areas",
          areas: ["Square One", "Port Credit", "Streetsville", "Meadowvale", "Malton"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Mississauga businesses work with Bixeltek",
    title: "Clear on scope. Honest about outcomes. Built for a city where the next option is fifteen minutes away.",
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
          "We run campaigns for Ontario businesses remotely through video calls, messaging and shared dashboards, with morning overlap and an agreed response window in scope.",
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
        description: "We won't promise leads, sales or ROAS, and we won't run campaigns that ignore Meta's policies or Ontario and Canadian advertising and privacy rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Mississauga need more than a good ad",
    h2: "In Mississauga, customers book whoever feels trusted, nearby and quick to reply.",
    body: [
      "Your customer might be a Streetsville parent booking a dentist, a Port Credit couple choosing Friday dinner, an airport worker on night shifts looking for a physio, or a first-time buyer in City Centre watching presale launches. All of them have scrolled past a dozen polished ads this week. Before they enquire, they open your Google profile, read the reviews, check your Instagram and often ask family or a community group. A campaign can win the click and still lose the booking at that credibility check.",
      "So we don't stop at the ad. We connect your objective to the audience, message, proof and reply path, and to the conversion data behind it, so you can see where people fall away between 'saw the ad' and 'became a customer'. A booking, a show-up and a repeat customer are not worth the same, and we won't report them as if they are.",
    ],
    localNote:
      "For a Mississauga business, that could mean a Meadowvale clinic reaching the neighbourhoods people can get to without sitting on the 401, a Port Credit restaurant timing offers for patio season and cold Friday nights, a Malton service business writing in Punjabi and English for the families it already serves, or a real estate team building ads that meet RECO's rules and Meta's housing category limits before launch. The right approach depends on your business model, your area and the action you want people to take.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → real next step",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The generic GTA ad",
          icon: "pen",
          leak: "Your ad looks like every other Toronto-area competitor's, with nothing to show you're the practice, restaurant or shop around the corner.",
          check: "We review your hook, offer and imagery against what your audience already sees, and test angles built on real people, real places and real proof.",
        },
        {
          title: "The credibility check",
          icon: "file",
          leak: "Before booking, people open your Google reviews, Instagram and website and find a few old reviews, no photos of the actual place, or a site that crawls on a phone.",
          check: "We look at the proof around the ad (reviews, credentials, real photos and, where required, registration or licence details) and whether your page loads fast on mobile.",
        },
        {
          title: "Highways, traffic and overlapping catchments",
          icon: "database",
          leak: "A family in Erin Mills or Malton may skip you for a closer option in Oakville or Brampton, and rush-hour traffic on the 401 or road works on Hurontario Street can cost you the visit.",
          check: "We map your catchment by neighbourhood, highway and drive time, and check whether budget follows where real customers live and work, not where the city boundary falls.",
        },
        {
          title: "Shift work, evenings and reply speed",
          icon: "phone",
          leak: "Enquiries arrive after 9 p.m. from airport staff, shift workers and parents after school pickup, then sit until morning while another business replies first.",
          check: "We check response times against your hours, long weekends and seasonal peaks, and find where leads wait.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management shaped around how Mississauga actually buys",
    intro:
      "We establish what your campaign needs to achieve, review what's already running and agree the work required. For Meta Ads management in Mississauga, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Neighbourhood, highway and drive-time structure",
        description:
          "Problem: one 'Mississauga' campaign treats Port Credit, Streetsville, Malton and Meadowvale as the same audience, and spends where customers won't drive. Our fix: we structure your account around the neighbourhoods, corridors and neighbouring cities that matter to you, including Brampton, Oakville or Etobicoke when they feed your business, with budgets that follow real drive time.",
        tags: ["Neighbourhoods", "Drive time", "Budget split"],
      },
      {
        icon: "users",
        title: "Multilingual and community audience strategy",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this line.
        description:
          "Problem: English-only ads miss families who decide in Urdu, Arabic, Punjabi, Hindi, Polish or Mandarin at home, while machine-translated copy costs you trust. Our fix: we write clear English first, then test additional languages where your customers use them, with a native reader checking the copy before it runs.",
        tags: ["Clear English copy", "Community languages", "Message testing"],
      },
      {
        icon: "pen",
        title: "Creative that looks like your real business",
        description:
          "Problem: stock-photo creative that could be from anywhere in Ontario. Our fix: we brief mobile-first creative built on real people, places and results, planned around patio season, March break, back-to-school, Ramadan and Eid, Diwali, Vaisakhi, Lunar New Year, Black Friday and Boxing Day. Video, photography and high-volume production are confirmed separately in scope.",
        tags: ["Real people & places", "Short video", "Seasonal calendar"],
      },
      {
        icon: "sliders",
        title: "Bookings, calls, forms and messaging",
        description:
          "Problem: leads arrive from forms but go cold because the reply comes next morning, or bookings drop because the path from ad to calendar has one step too many. Our fix: we set up the agreed campaigns, placements and budgets, and build the path you need, whether that's an online booking, a call, a qualifying form, a landing page or Instagram and Messenger messaging, then monitor delivery and response.",
        tags: ["Online booking", "Calls", "Qualifying forms"],
      },
      {
        icon: "scan",
        title: "Tracking, privacy, currency and price review",
        description:
          "Problem: reports that count every click as progress, tracking weakened by browser privacy limits, sales in Canadian and US dollars that distort return figures, prices that don't make clear whether HST is included, and follow-up that may not meet Canadian consent rules. Our fix: we review your Meta Pixel and Conversions API setup where applicable, check your ad account currency, event data and price clarity, and flag consent gaps.",
        tags: ["Pixel & CAPI", "Currency & HST", "Consent"],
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
    eyebrow: "Who we build Meta Ads for in Mississauga",
    h2: "Different Mississauga businesses need very different Meta Ads playbooks",
    intro:
      "A Port Credit restaurant, a Meadowvale dental clinic and a presale condo near Square One shouldn't run the same campaign. Here's how we approach each.",
    items: [
      {
        icon: "bag",
        kicker: "Restaurants, cafés, banquet halls, hotels & airport-area hospitality",
        title: "You're competing for a Friday night with the whole GTA",
        description:
          "Mississauga diners will drive to Toronto, Brampton or Oakville for a good meal, while business travellers and visitors stay near Pearson. We build campaigns around a clear next step such as a reservation, a catering enquiry or a banquet booking, choose audiences by who lives nearby and who is passing through, and judge results on bookings, visits and Google Maps actions, not likes. We plan around patio season, wedding season, long weekends, Eid and Diwali gatherings, and cold evenings when people decide fast.",
        tags: ["Reservations", "Banquet & catering enquiries", "Google Maps actions", "Seasonal peaks"],
      },
      {
        icon: "stethoscope",
        kicker: "Clinics, dental, physio, optometry, fitness & wellness studios",
        title: "You need patients and members who can realistically show up",
        // VERIFY – Ontario health regulatory colleges set advertising rules by profession; confirm wording for each profession.
        description:
          "Mississauga has no shortage of clinics, and people compare them on reviews, location, language spoken and how easy it is to book. We build lead campaigns around a clear next step such as an online booking, a consultation or a call, aimed at the neighbourhoods people can reach. Many health professions in Ontario are regulated by colleges that set their own advertising rules, so we ask what applies to you, keep claims factual and help you reply fast, including in the evenings when many enquiries arrive.",
        tags: ["Online booking", "Consultations", "Professional rules", "Response speed"],
      },
      {
        icon: "refresh",
        kicker: "Real estate, presales, mortgage & PropTech",
        title: "You're marketing property where both the regulator and Meta set the limits",
        // VERIFY – confirm RECO, FSRA and Ontario new-home marketing rules before naming them.
        description:
          "In Ontario, real estate advertising falls under RECO's rules, which cover clear brokerage identification and accurate, supportable claims, and mortgage advertising has its own regulator in FSRA. Meta also treats housing and financial-product ads as special categories in Canada, which limits targeting such as postal codes and lookalike audiences. With new towers rising around City Centre and the Hurontario corridor, we plan the sequence around those limits: awareness, then relevant messages to people who engaged, then a clear next step like a viewing or a call. You confirm the final rules with your brokerage or your own adviser.",
        tags: ["RECO-ready creative", "Meta housing category", "Presale launches", "Viewings"],
      },
      {
        icon: "phone",
        kicker: "Ecommerce, logistics, B2B, local brands & startups",
        title: "You're selling to buyers who compare you with national names and check the total price",
        description:
          "Mississauga has a large base of logistics, manufacturing and professional-services firms around Pearson, along with independent shops and online brands that share one scroll with national retailers. We help you build offers and creative that show your real story, judge performance on profit and blended acquisition cost, not just reported purchases, and sort out account currency and HST-inclusive pricing so reported returns match reality. For B2B, software and startup teams, we build lead campaigns around a demo, quote or consultation, and tell you if LinkedIn or search should lead.",
        tags: ["Blended CAC", "Account currency", "Shopify / Apple Pay", "Demo / quote"],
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
        chips: ["Customer group", "Neighbourhoods", "Language", "Offer"],
        description:
          "We clarify who you want to reach, which parts of Mississauga and neighbouring cities your customers travel from, which languages and tone they respond to, who you compete with within a short drive, and what outcome the campaign should support.",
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
          "We prepare or coordinate the agreed copy and creative, set up campaigns by neighbourhood or customer group, and check that the booking, call or checkout path works before spend begins.",
      },
      {
        phase: "Improve",
        title: "We learn, adjust to the season and scale what's proven",
        chips: ["Delivery", "Creative results", "Lead quality", "Seasonal timing"],
        description:
          "We review delivery, creative performance and lead quality in context, adjust timing around patio season, March break, Ramadan and Eid, Diwali, back-to-school, Black Friday and the holidays, and scale only what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimization",
    h2: "In a city where customers can drive to three alternatives, the advertiser who knows which leads actually show up wins.",
    body: [
      "Platform numbers such as reach, CPM, click-through rate and cost per lead help us diagnose delivery, but they don't show what your business gained. We agree with you on the actions that matter, such as an online booking, a call, a consultation, a viewing or a paid order, and review how reliable the data behind them is.",
      "If you can share dependable feedback from your team, your booking system, your CRM or your store, we weigh lead quality alongside lead volume. For clinics and studios, we look at show-up rates and repeat visits as well as bookings. For presales and property, where decisions take weeks or months, that feedback matters most: the cheapest lead is rarely the one that buys. For online stores, we look at profit and blended acquisition cost, and check that your ad account currency matches how you sell, because mixed Canadian and US dollar sales can distort the numbers Meta reports.",
      "Most Ontario businesses are covered by federal privacy law, health practices that handle patient information may also fall under Ontario's health privacy law, and Canada's anti-spam law requires consent for many commercial email, text and social media messages. Browser privacy limits also affect tracking. Pixel, Conversions API and CRM work is therefore scoped to your actual stack and consent setup and reviewed with you, and you should confirm legal requirements with your own adviser.", // VERIFY – PIPEDA / PHIPA / CASL wording with a lawyer.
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
        items: ["Online booking or call", "Consultation or viewing", "Paid order"],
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
    h2: "Paid social for a city where local trust and fast replies win",
    intro:
      "As a Meta Ads agency serving Mississauga, we work across performance marketing, web development, search and automation. Mississauga's agency market is crowded with local names, so we don't pretend to be one. What we offer instead is a focus on what happens around the ad: a slow mobile page, a booking flow that loses people, or an inbox where new enquiries wait overnight are often your campaign's real constraint. We can help you fix those instead of handing you a list.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "target",
        title: "We plan for the catchment you actually serve",
        description:
          "Your customers cross highways and city borders, so we plan around neighbourhood, drive time and customer group, and focus on what you control: your offer, proof, creative, audience structure and speed of follow-up.",
      },
      {
        icon: "eye",
        title: "We write for how Mississauga's communities read",
        description:
          "Copy is clear, direct and grounded in real proof, and we test additional languages, reviewed by native readers, for the families who search and decide in them.",
      },
      {
        icon: "link",
        title: "We connect your ad to what happens next",
        description:
          "Where the destination needs attention, our web and automation capabilities can help join the ad, page, booking or checkout and enquiry handling into one journey.",
      },
      {
        icon: "file",
        title: "We flag Ontario, Canadian and platform rules early",
        description:
          "Meta's special ad categories, RECO and health-college advertising rules, federal and Ontario privacy law and anti-spam consent can all affect what you may run. We raise them before launch, and you confirm final requirements with your own legal or compliance adviser.",
      },
    ],
    closingNote:
      "We work with businesses across India, North America and Saudi Arabia, including Mississauga and the wider GTA, remotely. We don't promise a fixed number of leads, sales or return on ad spend; outcomes depend on your offer, market, budget, creative, customer journey and follow-up.",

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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Ontario clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked how many enquiries turn into completed appointments before they touched the budget. Every test after that had a clear reason.",
        name: "Nadia Singh",
        role: "Practice Manager",
        company: "Meadowvale Family Dental",
        area: "Meadowvale, Mississauga",
        engagement: "Appointment leads · Meta Ads",
        rating: 5,
      },
      {
        quote:
          "Reports told us what to stop as well as what to scale. Nothing was dressed up, and we always knew why a change was made.",
        name: "Marco Rossi",
        role: "Owner",
        company: "Port Credit Trattoria",
        area: "Port Credit, Mississauga",
        engagement: "Reservations · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "We stopped judging ads on reported purchases and started judging them on profit. That changed where every dollar went.",
        name: "Claire Bennett",
        role: "Marketing Manager",
        company: "Lakeview Home Co.",
        area: "Mississauga, ON",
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
        description: "Reach people across Mississauga and Peel at the moment they search for what you offer.",
        href: "/mississauga/google-ads",
        verified: true,
      },
      {
        title: "SEO Services",
        description: "Build the Google Business Profile, reviews and local search visibility people check before they book.",
        href: "/mississauga/seo-services",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Build custom mobile apps for Mississauga businesses that keep customers booking and ordering.",
        href: "/canada/mississauga/mobile-app-development",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages and booking flows that turn campaign visits into bookings, calls or orders.",
        href: "/mississauga/web-design",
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
    h2: "Meta Ads in Mississauga and the GTA: questions we get asked",
    items: [
      {
        question: "How do you work with Mississauga businesses remotely?",
        answer:
          "As a Meta Ads agency for Mississauga businesses, we work remotely through video calls, messaging and shared reporting, with morning overlap and an agreed response window in scope. If you need someone on site, we're not the right fit, and we'll say so.",
      },
      {
        question: "What does Meta Ads management in Mississauga include?",
        answer:
          "Your agreed scope may include strategy, account setup or review, campaign management, ad copy, creative direction, booking or lead path setup, performance monitoring and reporting. We confirm creative production, landing-page development, tracking implementation and CRM or booking integrations with you for each engagement.",
      },
      {
        question: "Should we hire a Mississauga-based agency instead?",
        answer:
          "It's a fair question, because there are many agencies headquartered here. A local agency can meet you in person and may know your street well. Whoever you choose, ask who actually builds and manages your campaigns, how fees are structured, what the scope includes and for references at a budget like yours. Our case is clear scope, plain-language reporting and attention to the whole journey, including the page, booking flow and measurement, not only the ad.",
      },
      {
        question: "Can you target Mississauga, Brampton, Oakville and Etobicoke?",
        answer:
          "Yes. Mississauga sits inside a connected region, so we plan catchments by neighbourhood, highway, drive time and customer group rather than by city limits. A clinic may need a tight radius around Erin Mills or Streetsville, while a banquet hall, tour operator or online brand may target Peel, the whole GTA or Ontario. We'll recommend the approach once we understand where your customers come from.",
      },
      {
        question: "Can you run ads in languages other than English?",
        // VERIFY – confirm which community languages the team can write and review before keeping the named languages in this answer.
        answer:
          "Yes, where it makes commercial sense. Urdu and Arabic are the most common mother tongues in Mississauga after English, and Punjabi, Polish, Mandarin and other communities respond best to ads in their own language. We write clear English first, test additional languages with a native reader checking the copy, and you confirm everything before it goes live.",
      },
      {
        question: "Should we send people to an online booking, a call, a form or a landing page?",
        answer:
          "It depends on your offer and how your team works. Online booking suits clinics and studios, calls suit urgent services, forms with qualifying questions can filter out low-intent leads, and a landing page adds proof and detail for bigger decisions such as presales, events or packages. Where volume allows, we compare the paths on lead quality and reliable conversion data, and we check that someone can reply quickly.",
      },
      {
        question: "Do Meta Ads work in Ontario, or should we use Google, TikTok or LinkedIn?",
        answer:
          "Meta reaches a large share of Canadian adults across Facebook and Instagram, but Google captures people who are already searching, TikTok reaches younger audiences, and LinkedIn can suit senior B2B buyers. The right mix depends on your audience, offer and budget. We start by testing Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "Can Meta Ads work for restaurants, banquet halls and hotels?",
        answer:
          "They can, when the offer and timing are right. We focus on reservations, event enquiries, bookings and Google Maps actions rather than likes, and we plan around patio season, wedding season, long weekends, festival periods and cold evenings. For hotels near Pearson, we also test whether reaching travellers before they arrive is worth the spend for your property.",
      },
      {
        question: "Can you advertise a clinic, dental practice, fitness studio or wellness centre?",
        answer:
          "Yes, within the rules. Many health professions in Ontario are regulated, and their colleges set advertising rules that differ by profession, so we ask what applies to you, keep claims factual and avoid exaggerated promises. We then focus on getting qualified people to book, and on how quickly your team replies.",
      },
      {
        question: "Can you run Meta Ads for real estate, presales and developers?",
        answer:
          "Yes, with care. Ontario real estate advertising is covered by RECO's rules, mortgage advertising has its own regulator, and new-home marketing carries further requirements. Meta also applies special ad category rules to housing and financial-product ads in Canada, which limit targeting such as postal codes and lookalike audiences. We build creative and audiences around those limits, and you confirm the final rules with your brokerage or your own adviser.",
      },
      {
        question: "We sell online. How do you handle account currency, HST and profit reporting?",
        answer:
          "We check that your Meta ad account currency matches how you sell, because mixing Canadian and US dollar sales can distort the returns Meta reports. We also review how purchases and checkout events appear in your tracking, check that ad prices are clear about whether HST is included, and, where your data allows, judge campaigns on profit and blended acquisition cost, not only reported purchases. Checkout and tracking changes are scoped with you separately.",
      },
      {
        question: "Can Meta Ads work for logistics, manufacturing and B2B companies near the airport?",
        answer:
          "They can, with the right offer. B2B campaigns usually work best around a specific offer such as a quote, demo, site visit or consultation, and are judged on lead relevance and cost to win a customer, not form-fill volume. Sales cycles can be long, so we agree early how you'll feed back which leads were worth pursuing, and we tell you if search or LinkedIn should lead.",
      },
      {
        question: "Can you advertise home services and trades in Mississauga?",
        answer:
          "Yes. We focus on booked quotes and jobs won, aim at the neighbourhoods you can serve, and plan around snow season, spring and summer renovation, and moving peaks. We also check whether search should capture part of the demand, because homeowners often search when a problem is urgent.",
      },
      {
        question: "Can you advertise education, immigration or international-student services?",
        // VERIFY – confirm the regulators and Meta policy wording for education and immigration advertisers before publishing.
        answer:
          "In many cases, yes, but these categories are regulated and platform policies are strict about misleading claims. We ask for your registration or licence details, keep promises accurate and avoid guaranteeing outcomes. You should confirm what applies to your business with the relevant regulator or your own adviser.",
      },
      {
        question: "What Ontario and Canadian privacy and advertising rules should we know about?",
        answer:
          "Several can apply depending on what you do. Federal privacy law covers most commercial activity in Ontario, health practices may also fall under Ontario's health privacy law, and Canada's anti-spam law requires consent for many commercial email, text and social media messages. Real estate advertising has RECO rules, regulated health professions have college rules, and Meta limits targeting for housing, employment and financial-product ads. We raise these before launch, but rules change, so please confirm current requirements with your own legal or compliance adviser.",
      },
      {
        question: "How much budget do we need?",
        answer:
          "There's no single budget that suits every business. It depends on your offer, expected conversion costs, sales economics, creative needs and how much data is needed to make useful decisions. We recommend agreeing a realistic test budget and review plan with you before launch.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Delivery and engagement signals may appear early, but reliable conclusions about lead quality, show-up rates or profit usually take longer. Timing depends on your objective, budget, conversion volume, buying cycle, tracking quality, follow-up and seasonal timing around patio season, back-to-school and the holiday period. We don't promise a fixed timeline.",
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
    h2: "Let's work out what your Meta Ads management in Mississauga needs next",
    body: "Tell us what you're selling, which parts of Mississauga and the GTA your customers come from and what isn't working yet. As your Meta Ads agency in Mississauga, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why enquiries aren't becoming customers.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Mississauga · Facebook and Instagram advertising",
  },
};

export default mississaugaMetaAds;