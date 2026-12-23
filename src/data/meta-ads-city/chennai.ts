import type { MetaAdsCityPageData } from "./types";
import resultsOverviewImg from "@/assets/meta-results/results-overview.jpg";
import campaignListImg from "@/assets/meta-results/campaign-list.jpg";
import resultsDetailImg from "@/assets/meta-results/results-detail.jpg";

/**
 * Meta Ads Agency – Chennai, India
 * Written for Chennai specifically. Not adapted from the Hyderabad, Bangalore, Dammam, Riyadh or Mumbai pages.
 *
 * Chennai angle (from research; sources listed in the delivery note):
 *  - A trust-first, reference-driven market: people check reviews, ask family and friends, and compare before they commit.
 *    The ad's job is often to earn a visit, a call or a WhatsApp chat, not an instant purchase
 *  - Tamil-first communication: Tamil, "Tanglish" (Tamil–English mix) and English; Telugu and Malayalam pockets; Hindi for some
 *    trade, North Indian and migrant-worker audiences  // VERIFY which languages the team can deliver
 *  - Geography: North (Ambattur, Perambur, Madhavaram), Central (T. Nagar, Mylapore, Nungambakkam, Egmore, Anna Nagar),
 *    South / OMR IT corridor (Adyar, Velachery, Perungudi, Sholinganallur, Navalur), South-west (Guindy, Tambaram, Porur,
 *    Chromepet), plus Sriperumbudur / Oragadam industrial belt. Chennai Metro Phase 2 is being rolled out in stages
 *    // VERIFY current opening status before naming any stretch (last source seen: Sept 2025 article with planned dates)
 *  - Sector mix: clinics, hospitals, dental, fertility and wellness; schools, colleges and coaching; silk, jewellery and retail
 *    (T. Nagar, Pondy Bazaar); real estate; D2C and ecommerce; restaurants and cloud kitchens; auto-component and
 *    manufacturing suppliers (B2B); IT / GCC hiring in the OMR corridor
 *  - Calendar: Pongal, Tamil New Year, Aadi sales, Deepavali, wedding (muhurtham) season, Navaratri / Golu, school admissions,
 *    and the northeast monsoon (Oct–Dec), when flooding and disruption change demand and delivery
 *  - Rules: TNRERA (registration number and Form-C QR code in the top-right corner, plus a clickable link to the Authority's site on
 *    social media; travel-time claims and vague disclaimers banned; per a July 2025 report. The report gave NO penalty amount –
 *    do not publish one without checking the circular), Meta's SEBI verification for securities / investment ads in India,
 *    DPDP Act and DPDP Rules (notified 14 Nov 2025, phased), ASCI codes and professional advertising limits for medical practitioners
 *  - Not used in copy because unverified: Chennai search volumes; footfall or festival spend figures; Metro Phase 2 opening dates
 *
 * ⚠️  PLACEHOLDER MARKERS
 *   `// PLACEHOLDER`  → invented temp value, replace before publishing
 *   `// VERIFY`       → needs confirming before publishing
 *   `isPlaceholder`   → shows an amber "PLACEHOLDER" tag in dev builds only
 *
 * KEYWORD PLAN (search volumes NOT verified – confirm in Google Keyword Planner / Semrush):
 *  Primary   → "Meta Ads agency Chennai" (title, meta description, H1, why intro, FAQ, final CTA)
 *            → "Meta Ads management Chennai" (scope intro, FAQ, final CTA H2)
 *  Secondary → Facebook Ads agency Chennai, Instagram Ads agency Chennai, performance marketing agency Chennai,
 *              lead generation Chennai, Meta Ads for clinics / real estate / retail / schools Chennai, Tamil ads
 *
 * Voice rule: "we / our" = Bixeltek, "you / your" = the reader.
 * Positioning rule: Bixeltek is Hyderabad-based. This page says "serving Chennai from Hyderabad",
 * never "our Chennai office/team" unless a Chennai presence actually exists.
 * Compliance rule: copy flags regulation but never gives legal advice; readers are told to confirm with their own adviser.
 * No invented statistics about Chennai or Indian ad costs. No sentence is reused from other city pages
 * apart from company facts (trust stats) and proof-screen alt text.
 */
export const chennaiMetaAds: MetaAdsCityPageData = {
  slug: "meta-ads-agency-chennai",
  city: "Chennai",

  seo: {
    url: "https://bixeltek.com/meta-ads-agency-chennai",
    // ≈ 59 chars – primary keyword first
    metaTitle: "Meta Ads Agency Chennai | Facebook & Instagram Ads | Bixeltek",
    // ≈ 158 chars
    metaDescription:
      "Meta Ads agency Chennai for clinics, retail, schools and property. Facebook and Instagram campaigns in Tamil, Tanglish and English, built for real enquiries.",
    primaryKeyword: "Meta Ads agency Chennai",
    supportingTerms: [
      "Meta Ads management Chennai",
      "Facebook Ads agency Chennai",
      "Instagram Ads agency Chennai",
      "performance marketing agency Chennai",
      "Facebook advertising Chennai",
      "social media advertising Chennai",
      "lead generation Chennai",
      "Meta Ads for clinics Chennai",
      "Meta Ads for real estate Chennai",
      "Meta Ads for retail and jewellery Chennai",
      "Meta Ads for schools and colleges Chennai",
      "Tamil Facebook ads",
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
    eyebrow: "Meta Ads Agency · Chennai, India",
    h1: {
      before: "Meta Ads agency in ",
      highlight: "Chennai",
      after: " for clinics, retailers, schools and growing brands",
    },
    body: [
      "Chennai buyers take their time and ask around. Before they book the consultation, walk into the showroom or send the deposit, they read your reviews, check your page and ask an aunt, a colleague or the WhatsApp group. We plan and manage your Facebook and Instagram campaigns for that kind of decision, in Tamil, Tanglish and English where it fits, so your ad earns the trust that leads to a visit, a call or an order instead of a click that goes nowhere.",
    ],
    cta: { label: "Discuss Your Meta Ads" },
    secondaryLink: { label: "See what we manage", href: "#scope" },
    proofPoints: [
      {
        icon: "users",
        title: "Tamil, Tanglish and English creative",
        description: "We write the way your customers actually talk, from formal Tamil for families to the Tamil–English mix younger audiences scroll past in.",
      },
      {
        icon: "pin",
        title: "Planned by zone: T. Nagar to OMR to Ambattur",
        description: "Chennai's zones behave like separate markets, so your budget and message follow where your customers live and travel.",
      },
      {
        icon: "shield",
        title: "Checked against TNRERA and health-ad limits",
        description: "We raise property, medical and data-consent requirements before launch, not after an ad is pulled.",
      },
    ],
    // PLACEHOLDER – decorative phone + cards. Numbers are illustrative, not client results.
    visual: {
      isPlaceholder: true,
      sampleLabel: "Example",
      phone: {
        brand: "Your Brand",
        sponsored: "Sponsored · Chennai",
        headline: "Book your consultation this week",
        subline: "Anna Nagar · Adyar · Velachery",
        cta: "Chat on WhatsApp",
        likes: "1,962",
      },
      cards: {
        cpl: { label: "Cost per qualified enquiry", value: "-29%", trend: "vs. last 30 days" },
        enquiries: { label: "Qualified enquiries", value: "142", trend: "+21%" },
        calls: { label: "WhatsApp chats & calls", value: "76" },
        catchment: {
          label: "Chennai zones",
          areas: ["Anna Nagar", "T. Nagar", "Adyar", "OMR", "Tambaram"],
        },
      },
    },
  },

  /* ───────────── TRUST ───────────── */
  trust: {
    eyebrow: "Why Chennai businesses work with Bixeltek",
    title: "Same time zone. Plain answers. Reports you can act on.",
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
        title: "Same clock, one flight away",
        description:
          "We work from Hyderabad on your time zone, so a question at 10 a.m. gets an answer the same morning. When a face-to-face meeting helps, Chennai is a short trip.",
      },
      {
        icon: "file",
        title: "A written scope before spend",
        description: "You'll know what we handle, what we need from your team and what the numbers can't prove before the first rupee goes out.",
      },
      {
        icon: "chart",
        title: "Reports that end with a decision",
        description: "Each report closes with what we'll push, what we'll drop and what we'll try next.",
      },
      {
        icon: "shield",
        title: "No promised numbers, no shortcuts",
        description: "We don't guarantee leads, sales or ROAS, and we won't run claims that break Indian advertising or data rules.",
      },
    ],
  },

  /* ───────────── 2 · WHY THE WHOLE JOURNEY MATTERS ───────────── */
  journey: {
    eyebrow: "Why Meta Ads in Chennai need more than a good ad",
    h2: "In Chennai, an ad starts a conversation. The decision happens after it.",
    body: [
      "Picture a family in Anna Nagar looking at fertility clinics, a Velachery parent shortlisting schools, or a shopper in Mylapore choosing a silk saree store for a wedding. None of them buy from a single ad. They look at your Instagram, read your Google reviews, send the link to a relative and wait for an opinion. If your ad is catchy but your page is thin, your reviews are old or nobody replies in Tamil, the interest cools and they go to the name someone else recommended.",
      "So we look at the whole trail, from the first scroll to the visit or payment. We connect your goal to the audience, the language, the proof you show and the way your team follows up, then to the data behind each step, so you can see where interested people stop. Forms in India often collect numbers that never answer, and cash-on-delivery orders can come back, so a lead or an order isn't a result until it's been checked.",
    ],
    localNote:
      "For a Chennai business, that could mean a dental clinic in Adyar reaching families who can realistically reach it, a T. Nagar jeweller reaching serious wedding buyers well before the muhurtham dates, or a developer on OMR showing the TNRERA number and QR code before asking for a site visit. What works depends on what you sell, who decides and which part of the city they're in.",
    cta: { label: "Talk Through Your Campaign Goals" },

    board: {
      hubLabel: "Ad → visit, call or paid order",
      labels: { stage: "Stage", leak: "Where it can leak", check: "What we check" },
      stages: [
        {
          title: "The first look",
          icon: "pen",
          leak: "The ad is in English-only corporate language, so a Tamil-speaking family scrolls past something that doesn't sound like it's for them.",
          check: "We review language, tone and offer for each audience, and compare Tamil, Tanglish and English versions on results.",
        },
        {
          title: "The proof check",
          icon: "eye",
          leak: "Interested people open your page, profile and Google listing and find few reviews, no photos or no clear price.",
          check: "We check reviews, photos, pricing, licence or RERA details and whether the page backs up what the ad promised.",
        },
        {
          title: "The family forward",
          icon: "users",
          leak: "The person who tapped isn't the person who decides, and the link they pass on is slow, confusing or has nothing for the other decision-maker.",
          check: "We look at mobile speed, how clearly the offer reads at a glance and whether a second person can understand it in one scroll.",
        },
        {
          title: "The reply",
          icon: "phone",
          leak: "Enquiries land after hours or in a language your team doesn't use, and a competitor answers first.",
          check: "We check reply speed, WhatsApp and call handling, language fit and how many leads are unreachable.",
        },
      ],
    },
  },

  /* ───────────── 3 · WHAT WE MANAGE ───────────── */
  scope: {
    eyebrow: "What we manage",
    h2: "Meta Ads management that speaks Tamil, respects the family and follows the zones",
    intro:
      "We start by agreeing what the campaign must achieve, reviewing what's already running and settling the work required. For Meta Ads management in Chennai, our scope can include:",
    items: [
      {
        icon: "compass",
        title: "Zone-by-zone account structure",
        description:
          "Problem: a single 'Chennai' audience mixes Ambattur, T. Nagar, OMR and Tambaram, though customers there rarely cross the city for a routine visit. Our fix: we group your campaigns by zone or catchment and set budgets by how far your customers will actually travel or order from.",
        tags: ["North / Central / South", "OMR corridor", "Catchment radius"],
      },
      {
        icon: "users",
        title: "Tamil, Tanglish and English messaging",
        description:
          "Problem: translated English can sound stiff, and English-only copy can feel like it's meant for someone else. Our fix: we write natural Tamil and the Tamil–English mix your audience uses, add Telugu, Malayalam or Hindi where your customers need it, and test each version against the others.", // VERIFY which languages the team will deliver
        tags: ["Tamil", "Tanglish", "English", "Regional add-ons"],
      },
      {
        icon: "pen",
        title: "Creative that earns trust first",
        description:
          "Problem: polished ads with no faces, no reviews and no price give a cautious buyer nothing to hold on to. Our fix: we brief real photos and video, patient and customer stories where permitted, clear pricing or ranges and the details a family looks for, planned around Pongal, Tamil New Year, Aadi sales, Deepavali and wedding season. Production and large asset volumes are scoped separately.",
        tags: ["Reviews & faces", "Clear pricing", "Festive calendar"],
      },
      {
        icon: "sliders",
        title: "Enquiry handling that fits your team",
        description:
          "Problem: enquiries come in at 9 p.m., your team replies the next afternoon and the person has already booked somewhere else. Our fix: we choose between click-to-WhatsApp, calls, instant forms and landing pages, add a few qualifying questions and agree who replies, how fast and in which language.",
        tags: ["Click-to-WhatsApp", "Calls", "Qualifying questions", "Reply time"],
      },
      {
        icon: "scan",
        title: "Tracking, order quality and consent",
        description:
          "Problem: reports count cash-on-delivery orders that never reach the customer, and consent expectations under India's data protection rules are rising. Our fix: we review your Meta Pixel and events, separate paid and delivered orders from orders merely placed, and point out where consent or notices may need attention.",
        tags: ["Meta Pixel", "COD", "Delivered orders", "Consent"],
      },
      {
        icon: "chart",
        title: "Reporting with category checks",
        description:
          "Problem: ads pulled for a missing TNRERA number or an over-promising health claim, and reports that stop at numbers. Our fix: we check your category's requirements before launch, then report spend, delivery and results against your goals with a short list of next steps.",
        tags: ["TNRERA", "Health-ad limits", "Next steps"],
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
    eyebrow: "Who we build Meta Ads for in Chennai",
    h2: "An Adyar dental clinic and a T. Nagar jeweller shouldn't run the same ads",
    intro:
      "Chennai rewards businesses that understand who decides and what that person needs to see. Here's how we approach the ones we work with most.",
    items: [
      {
        icon: "stethoscope",
        kicker: "Clinics, hospitals, dental & wellness",
        title: "You're asking people to trust you with their health",
        description:
          "Chennai has a strong reputation for healthcare, so your patients are comparing you with well-known names. We build campaigns around real doctors, clear consultation steps, honest information and a simple WhatsApp or call path, aimed at people who can reach you. Medical advertising is restricted in India, so we keep content factual and you confirm what your council allows.",
        tags: ["Consultation bookings", "Doctor & patient trust", "Local catchments", "Health-ad limits"],
      },
      {
        icon: "badge",
        kicker: "Schools, colleges & coaching",
        title: "You're earning a decision that takes a family and a season",
        description:
          "Parents compare fees, results, location and reputation, and they decide together, usually around admission windows. We plan a sequence: awareness, then follow-up with parents who engaged, then a campus visit or counselling call. We use proof such as results and facilities where you can verify them, and we measure enquiries that turn into visits and admissions, not just clicks.",
        tags: ["Admission season", "Campus visits", "Parent follow-up", "Counselling calls"],
      },
      {
        icon: "bag",
        kicker: "Silk, jewellery, retail & ecommerce",
        title: "You're competing with the biggest names in the neighbourhood",
        description:
          "T. Nagar and Pondy Bazaar set a high bar, and shoppers compare designs, prices and trust before a purchase, especially for weddings and festivals. We help you stand out with a clear hook, real product photography and offers timed to Pongal, Aadi, Deepavali and muhurtham season. Online, we judge results on orders delivered and paid, not orders placed.",
        tags: ["Wedding & festive timing", "Delivered orders", "Store visits", "Repeat buyers"],
      },
      {
        icon: "refresh",
        kicker: "Real estate & developers",
        title: "You're selling something buyers research for months",
        description:
          "Buyers weigh projects across OMR, Porur, Tambaram, Anna Nagar and the north for weeks. We plan the sequence from awareness to a site-visit enquiry. TNRERA's advertising guidelines call for the registration number and a QR code in ads, including on social media, and bar travel-time claims, so we build those into creative first. Please confirm the current rules with your own adviser.",
        tags: ["TNRERA number & QR code", "Site visits", "Engaged audiences", "No travel-time claims"],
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
        title: "We learn who decides, where they live and how they talk",
        chips: ["Decision-makers", "Zones", "Language", "Offer"],
        description:
          "We ask who buys from you, who influences them, which parts of Chennai they come from, which language they respond to and what a good month looks like.",
      },
      {
        phase: "Audit",
        title: "We look at your proof and what's already running",
        chips: ["Reviews", "Page & profile", "Past campaigns", "Lead handling", "Rules"],
        description:
          "We review the things a cautious buyer checks first: reviews, photos, pricing and page speed. Where access allows, we also look at past campaigns, tracking and reply time, and note which category rules apply.",
      },
      {
        phase: "Plan",
        title: "We agree the goal, the language mix and the limits",
        chips: ["Conversion goal", "Languages", "First tests", "Limits of the data"],
        description:
          "We settle on the result that matters, such as a consultation booked, a campus visit, a site visit or a delivered order, choose the first tests and agree how we'll report and what we can't measure.",
      },
      {
        phase: "Launch",
        title: "We launch with local-language creative and a tested reply path",
        chips: ["Copy & creative", "Campaign setup", "WhatsApp / call path", "Compliance"],
        description:
          "We prepare or coordinate the agreed copy and creative, set up campaigns by zone or audience, and try the form, WhatsApp, call or checkout path ourselves before the budget starts.",
      },
      {
        phase: "Improve",
        title: "We read quality, follow the calendar and back what works",
        chips: ["Delivery", "Enquiry quality", "Creative results", "Festive & monsoon timing"],
        description:
          "We review delivery and the quality of what came in, adjust around festivals, admission windows, wedding season and the northeast monsoon, and put more behind what the evidence supports.",
      },
    ],
  },

  /* ───────────── 6 · MEASUREMENT ───────────── */
  measurement: {
    eyebrow: "Measurement and optimisation",
    h2: "An enquiry nobody answers in Tamil is an enquiry you paid to lose.",
    body: [
      "Reach, clicks and cost per lead show how an ad delivered, not whether it helped your business. We agree on the moments that count, such as a booked consultation, a campus visit, a site visit or a delivered and paid order, and we look at how reliable the data behind each one is.",
      "If your team can tell us which enquiries were genuine, from reception, sales or a CRM, we weigh quality as well as volume. For online stores we compare orders placed with orders delivered and paid. Where we don't have that feedback, we say plainly what we can and can't conclude.",
      "India's Digital Personal Data Protection Act and its Rules, notified in November 2025, bring consent and notice duties for businesses that handle personal data, and they are being phased in over roughly 12 to 18 months. What can be tracked depends on your site, your consent set-up and your tools, so any Pixel, Conversions API, WhatsApp or CRM work is scoped to your real stack. Please confirm which obligations apply to you now with your own adviser.",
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
        items: ["Consultation or visit booked", "WhatsApp chat started", "Order placed"],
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
      "No tracking is perfect, and enquiry-quality feedback only works if your team shares it. We'll point out where the picture is incomplete.",
  },

  /* ───────────── 7 · WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "Why Bixeltek",
    h2: "Performance marketing for a city that decides together",
    intro:
      "As a Meta Ads agency serving Chennai, we work across performance marketing, web development, search and automation. In a market where people check reviews and ask family before they act, the fix is often outside Ads Manager: a page that doesn't back up the ad, a Google listing with a handful of old reviews or a team that replies in English to a Tamil message. We help you fix those instead of just reporting them.",
    capabilities: ["Performance marketing", "Web development", "Search", "Automation"],
    principles: [
      {
        icon: "users",
        title: "We write in the language people trust",
        description:
          "Tamil, Tanglish and English each reach different people. We pick the voice for your audience and test it against the others on results.",
      },
      {
        icon: "eye",
        title: "We build for the second opinion",
        description:
          "Your buyer will show your ad to someone else. We make sure your page, reviews and offer hold up when they do.",
      },
      {
        icon: "pin",
        title: "We plan by zone, not by city name",
        description:
          "OMR, Anna Nagar, T. Nagar, Tambaram and Ambattur serve different customers, so we split campaigns and budgets by where yours actually come from.",
      },
      {
        icon: "file",
        title: "We flag Indian ad rules early",
        description:
          "TNRERA details, health-ad limits, SEBI verification and data consent can all shape what you may run. We raise them before launch, and you confirm final requirements with your own adviser.",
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
    // PLACEHOLDER – all three. Replace with real, approved client quotes (ideally from Chennai clients),
    // or hide this section until you have them.
    items: [
      {
        quote:
          "They asked who in the family actually makes the decision, and rewrote our ads for her. Our enquiries started sounding different.",
        name: "Placeholder Name",
        role: "Director",
        company: "Placeholder Dental Clinic",
        area: "Adyar, Chennai",
        engagement: "Lead generation · Instagram Ads",
        rating: 5,
      },
      {
        quote:
          "Our Tamil ads finally sounded like us. They also showed us how many chats went unanswered after 8 p.m.",
        name: "Placeholder Name",
        role: "Owner",
        company: "Placeholder Boutique",
        area: "T. Nagar, Chennai",
        engagement: "Retail · Meta Ads management",
        rating: 5,
      },
      {
        quote:
          "They checked our TNRERA number and QR code before anything went live, and told us to stop quoting travel times.",
        name: "Placeholder Name",
        role: "Sales Head",
        company: "Placeholder Developer",
        area: "OMR, Chennai",
        engagement: "Real estate · Facebook Ads",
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
        description: "Reach Chennai buyers the moment they search for a clinic, school, store or service, in Tamil or English.",
        href: "/services/google-ads",
        verified: true,
      },
      {
        title: "Web Design & Development",
        description: "Build fast, mobile-first pages with clear pricing and proof that hold up when an ad is forwarded to family.",
        href: "/services/web-design",
        verified: true,
      },
      {
        title: "Mobile App Development",
        description: "Custom Android and iOS apps for Chennai healthcare, retail and service brands.",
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
        description: "Connect forms, WhatsApp and CRM so every enquiry gets a prompt reply and you can see what each ad produced.",
        href: "/services/automation",
        verified: true,
      },
    ],
  },

  /* ───────────── 9 · FAQ ───────────── */
  faq: {
    eyebrow: "FAQ",
    h2: "Meta Ads in Chennai: what businesses ask us",
    items: [
      {
        question: "Our customers are in Chennai. Can a Hyderabad team really run our ads?",
        answer:
          "Yes. We already run campaigns for clients across India through calls, WhatsApp and shared reports, on the same time zone as you. If a meeting in person would help, Chennai is a short trip. As a Meta Ads agency for Chennai businesses, we agree Tamil and English copy with you before anything runs.",
      },
      {
        question: "What does Meta Ads management in Chennai include?",
        answer:
          "Depending on the scope we agree, it can cover strategy, account setup or review, campaign management, copy in Tamil, Tanglish and English, creative direction, WhatsApp or lead-form setup, monitoring and reporting. Creative production, landing pages, tracking implementation and CRM or WhatsApp API integrations are confirmed with you separately.",
      },
      {
        question: "Can you write and run ads in Tamil?",
        answer:
          "Yes. We plan messaging in the language each audience responds to, whether that's formal Tamil, everyday Tanglish or English, and compare them on results. You approve all copy before it goes live, and we'll tell you if a particular audience needs a language we should confirm first.",
      },
      {
        question: "Can you target by area, like Anna Nagar, Adyar, Velachery, OMR, Tambaram or Ambattur?",
        answer:
          "Yes. We can target around locations and group campaigns by zone, since someone in Ambattur and someone in Sholinganallur are rarely choosing between the same clinics or stores. A dentist may want a tight radius, while an online brand may run across Tamil Nadu or India. We'll suggest the approach once we know where your customers come from.",
      },
      {
        question: "Our buyers compare a lot and ask family before they decide. How do ads help with that?",
        answer:
          "By giving them something worth checking. We pair the ad with the proof a cautious buyer looks for, such as reviews, real photos, a clear price or range and a page that loads quickly on a phone, so the link holds up when it's forwarded. Then we measure visits and bookings, not just taps.",
      },
      {
        question: "Should we use instant forms, WhatsApp, calls or a landing page?",
        answer:
          "It depends on your offer and your team. Instant forms are easy to complete but can collect numbers that don't answer, so we add qualifying questions where they help. WhatsApp and calls suit quick decisions, while a landing page adds proof for bigger ones such as admissions or property. We compare them on enquiry quality, not only cost.",
      },
      {
        question: "We sell online. How do you deal with cash on delivery and returns?",
        answer:
          "We check how prepaid and cash-on-delivery orders appear in your tracking and, where your data allows, report delivered and paid orders separately from orders placed. That shows which campaigns lead to real sales. Changes to checkout, courier or confirmation calls are scoped separately.",
      },
      {
        question: "Can you advertise a clinic, hospital or wellness centre?",
        answer:
          "Yes, within the limits. Doctors and clinics in India face professional advertising restrictions, and advertising codes cover health claims, so we keep content factual, avoid exaggerated promises and ask what your approvals allow. After that, we focus on bringing the right people nearby to book or message.",
      },
      {
        question: "What do property ads need in Tamil Nadu?",
        answer:
          "Reports on TNRERA's advertising guidelines say ads for registered projects, including on social media, should show the registration number and a QR code linked to the project's details, and that travel-time claims and vague disclaimers are not allowed. We ask for your registration details before building creative. Guidelines can be revised, so please confirm the current position with your own adviser.",
      },
      {
        question: "Can you run ads for schools, colleges and coaching centres?",
        answer:
          "Yes. We plan around admission windows and the way parents decide, moving from awareness to a follow-up and then to a campus visit or counselling call. We use only claims you can support, such as results and facilities, and we measure enquiries that become visits and admissions.",
      },
      {
        question: "Can Meta Ads work for manufacturers, suppliers and other B2B firms around Chennai?",
        answer:
          "Sometimes. Meta can help you reach buyers, dealers or distributors with a new product or re-engage past customers. But long B2B decisions often start with search, LinkedIn or direct outreach. We'll test Meta where it fits and tell you honestly if another channel should lead.",
      },
      {
        question: "When is the best time to advertise in Chennai, and how does the monsoon matter?",
        answer:
          "It depends on what you sell. Pongal, Tamil New Year, Aadi sales, Deepavali, wedding season and school admissions each change what people look for, so we plan around them. The northeast monsoon can disrupt travel and delivery, so we adjust budgets and offers when conditions affect your customers. We don't promise a fixed timeline for results.",
      },
      {
        question: "Which Indian rules should we know about before we advertise?",
        answer:
          "It depends on what you sell. Property ads need TNRERA details, securities and investment ads need verification, health claims are restricted, and the Digital Personal Data Protection Act expects consent and clear notice when you collect personal data. We raise these early, but rules change, so please check the current position with your own legal or compliance adviser.",
      },
      {
        question: "How much should we budget?",
        answer:
          "There's no single figure that suits everyone. It depends on your offer, what a customer is worth, how much you need to test and how quickly you can reply. We suggest agreeing a realistic test budget and a review date before launch, then adjusting based on what the first weeks show.",
      },
      {
        question: "Can you review campaigns another agency has been running?",
        answer:
          "Yes. With access to the account and its history, we can look at the goals, structure, creative, tracking and results, then tell you what we'd change first.",
      },
      {
        question: "How do Google Ads, SEO and reviews fit alongside Meta?",
        answer:
          "They each do a different job. Meta introduces you to people who weren't searching, Google Ads catches people who are, and your reviews and Maps listing are what many Chennai buyers check before they decide. We look at how each contributes and make sure they tell the same story.",
      },
      {
        question: "Do you guarantee leads, sales or ROAS?",
        answer:
          "No, and be careful with anyone who does. Results depend on your offer, competition, budget, creative, website, tracking and how quickly you follow up. What we commit to is a clear goal, honest reporting and improvements backed by evidence.",
      },
    ],
  },

  /* ───────────── 10 · FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "Let's talk",
    h2: "Let's work out how your Meta Ads management in Chennai should begin",
    body: "Tell us what you sell, which parts of Chennai your customers come from and where enquiries are slipping away. As your Meta Ads agency in Chennai, we'll talk through the practical priorities and the scope that fits, whether you're launching, scaling or trying to find out why interest isn't turning into visits and sales.",
    cta: { label: "Discuss Your Meta Ads" },
    footerLine: "Bixeltek · Serving Chennai from Hyderabad, India · Facebook and Instagram advertising",
  },
};

export default chennaiMetaAds;