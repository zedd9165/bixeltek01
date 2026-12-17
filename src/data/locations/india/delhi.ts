import type { CityPageData } from "@/types/cityPage";
import delhiHeroImg from "@/assets/india-gate-delhi-1-attr-hero.jpeg";
import delhiThinkingImg from "@/assets/cro-overview.png";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import bikeRepairImg from "@/assets/bike-repairing-services.jpg";
import tumblewashImg from "@/assets/tumblewash.jpg";
import dentalImg from "@/assets/google-ads-dentists-reporting-dashboard.webp";
import googleAdsImg from "@/assets/grow.jpg";
import seoImg from "@/assets/why-choose-bixeltek-for-seo.jpg";
import webDesignImg from "@/assets/why-choose-bixeltek-for-webdesign.jpg";
import ecomImg from "@/assets/ecom-overview.webp";
import mobileAppImg from "@/assets/why-choose-bixeltek-for-app-development.png";
import metaAdsImg from "@/assets/meta-ads-overview.png";
import automationImg from "@/assets/ai-automation-overview.jpg";
import processTeamImg from "@/assets/bixeltek-team-3.jpeg";
import processAuditImg from "@/assets/why-choose-bixeltek-for-growth-audit.webp";
import processAnalyticsImg from "@/assets/analytics-overview.webp";
import processWebImg from "@/assets/webdev-overview.webp";
import processDashboardImg from "@/assets/benefits-all-in-one-marketing-analytics-dashboard.webp";

export const delhiCityData: CityPageData = {
  slug: {
    country: "india",
    city: "delhi",
  },
  countryName: "India",
  cityName: "Delhi",
  visualProfile: {
    heroDiagnosticTitle: "Enquiry Quality Diagnostic",
    heroDiagnosticSubtitle:
      "Where enquiries lose relevance or stall between click and reply",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Delhi | Bixeltek",
    description:
      "Digital marketing agency in Delhi for better enquiries: Google Ads, Meta Ads, SEO, websites, apps and automation, planned around your business.",
    canonicalUrl: "https://bixeltek.com/delhi",
    breadcrumbLabel: "Delhi",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · DELHI NCR",
    h1: "Digital Marketing and Lead Generation for Delhi NCR Businesses",
    supportingStatement:
      "For a trade order, knowing the quantity and delivery area can make the first call a quotation conversation.",
    body: "One way to evaluate a digital marketing agency in Delhi is to show it two recent enquiries, one your team accepted and one it turned down. We use that distinction to shape your targeting, the questions on your website and the details that reach the person returning the call.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#delhi-services",
    },
    recognitionLines: [
      "Too many price-only enquiries?",
      "Calls from places you cannot serve?",
      "WhatsApp leads nobody followed up?",
    ],
    visualAlt:
      "New Delhi India Gate landmark and city skyline",
    backgroundImage: delhiHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "A Google Partner agency, with work you can check.",
    body: "We are a Google Partner agency working with businesses across India, Canada, the US and Saudi Arabia. Before you decide, look at our projects, where each client is based and what we did for them.",
    cta: {
      label: "Explore Our Work",
      kind: "link",
      href: "/case-studies",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Top Digital Marketing Company on GoodFirms",
    clientLogos: [
      {
        id: "tumblewash",
        name: "TumbleWash",
        src: tumblewashLogo,
        href: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "daddyshark",
        name: "Daddy Shark",
        src: daddysharkLogo,
      },
      {
        id: "revita",
        name: "Revita",
        src: revitaLogo,
      },
      {
        id: "markham",
        name: "Markham Gateway Dentistry",
        src: markhamLogo,
      },
      {
        id: "durrat",
        name: "Durrat",
        src: durratLogo,
      },
      {
        id: "oma",
        name: "OMA Computer System",
        src: omaLogo,
        href: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
    ],
  },
  problem: {
    eyebrow: "MORE ENQUIRIES IS NOT ALWAYS BETTER",
    heading: "A busy phone can still mean a slow month.",
    intro:
      "A request for one piece and a distributor's enquiry for 500 units can each count as one lead. If your form asks only for a phone number, your salesperson has to call both to find out which order you can fulfil. Showing your minimum order before the form gives both buyers a better starting point.",
    listIntro:
      "Here are the enquiry gaps we regularly help businesses work through:",
    situations: [
      {
        step: "01",
        stage: "Price-Only Enquiries",
        description:
          "People ask for the price and disappear. Your team spends time on buyers your offer or minimum order was never meant for.",
      },
      {
        step: "02",
        stage: "Out-of-Area Calls",
        description:
          "Enquiries come from areas across NCR that you do not cover. You pay for demand you cannot fulfil.",
      },
      {
        step: "03",
        stage: "Mixed Buyer Intent",
        description:
          "Retail shoppers contact you when you sell in bulk. Trade buyers get slower attention while your team filters.",
      },
      {
        step: "04",
        stage: "Untracked Calls & Chats",
        description:
          "Calls and WhatsApp chats are not recorded against a campaign. You cannot tell which spend brings customers.",
      },
      {
        step: "05",
        stage: "Leads Stuck on One Phone",
        description:
          "Leads sit on one person's phone. Follow-up depends on memory, and the history leaves when that person does.",
      },
    ],
    consequenceBody:
      "Before we suggest spending more, we look at which enquiries you want and where the others are coming from.",
    diagnosticQuestion:
      "If you cannot tell which campaigns bring serious buyers and which bring noise, that is where we start.",
    cta: {
      label: "Talk Through Your Enquiry Problem",
      kind: "modal",
    },
    bridgeLine:
      "Better enquiries start before the click and continue after it.",
  },
  approach: {
    eyebrow: "BUILD, GROW, AUTOMATE",
    heading: "Better enquiries start before the click and continue after it.",
    supportingStatement:
      "We find where enquiry quality breaks down first, then align Build, Grow and Automate around the buyers you actually want.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Clarify your offer and service areas.",
        summary:
          "We make your offer, service areas, terms and next step clear on your website, store or app.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Reach the buyers and areas you serve.",
        summary:
          "We aim Google Ads, Meta Ads and SEO at the buyers and locations that matter to you.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Route and track every enquiry.",
        summary:
          "We route calls, forms and messages to the right person and keep the status visible.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "If this is your situation, we may start with",
    matrixIntro:
      "Select a common enquiry bottleneck to see how Build, Grow and Automate work together.",
    matrixRows: [
      {
        problem: "Plenty of enquiries, few sales",
        whatChanges:
          "Search terms, audience, landing page wording and qualifying questions.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "You serve only part of NCR",
        whatChanges:
          "Location targeting, service-area pages and local search.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "You sell both wholesale and retail",
        whatChanges: "Separate pages, campaigns and enquiry routes.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "Demand rises sharply in certain seasons",
        whatChanges:
          "Preparing pages, tracking and follow-up before the budget goes up.",
        capabilities: ["Build", "Grow", "Automate"],
      },
    ],
    closingLine:
      "One connected team aligning your pages, targeting and follow-up around qualified enquiries.",
    bridgeLine:
      "You may need only one of these capabilities. We will tell you where we would start and why.",
  },
  services: {
    anchorId: "delhi-services",
    eyebrow: "WHAT WE CAN HELP YOU FIX",
    heading: "Choose by the problem, not the service name.",
    supportingStatement:
      "You may need only one of these. We will tell you where we would start and why.",
    items: [
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed:
          "You are paying for clicks from people who were never going to buy from you.",
        whenYouNeedIt:
          "You want enquiries from buyers actively searching in the parts of Delhi NCR you serve, and you need to filter out out-of-area or low-intent clicks.",
        whatWeDo:
          "We choose searches by buying intent, exclude irrelevant terms, set locations around where you serve and track calls and forms.",
        whatItShouldImprove:
          "The share of enquiries your team considers worth pursuing, and your view of what they cost.",
        ctaLabel: "Explore Google Ads Management",
        href: "/services/google-ads",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "When someone nearby or a trade buyer searches for what you offer, they find directories and competitors first.",
        whenYouNeedIt:
          "You want buyers searching for your products, services or service areas in Delhi NCR to find your business organically without relying solely on ads.",
        whatWeDo:
          "We improve technical foundations, service pages, content and internal links. If customers visit you or you serve defined areas, we also work on local SEO and your Google Business Profile.",
        whatItShouldImprove:
          "Your organic visibility for searches that match your products, services and locations.",
        ctaLabel: "Explore SEO Services",
        href: "/services/seo-services",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed:
          "Your product is something people discover by seeing it, or past visitors forget you before they decide.",
        whenYouNeedIt:
          "You sell visually or want to reach audiences on Instagram and Facebook with clear messaging, retargeting and message-based enquiry flows.",
        whatWeDo:
          "We plan audiences, creative direction, landing pages or message-based enquiry flows, retargeting and conversion events together.",
        whatItShouldImprove:
          "Relevant enquiries or purchases, judged by more than likes and reach.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/services/meta-ads",
      },
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed:
          "Visitors cannot quickly tell what you sell, who it is for, where you serve or how to order, so they call to ask or leave.",
        whenYouNeedIt:
          "Your current site fails to qualify visitors by order size, buyer type or service area, or cannot support focused campaign landing pages.",
        whatWeDo:
          "We plan and build websites, landing pages and ecommerce stores on WordPress, Shopify, WooCommerce, modern frameworks or custom code, depending on your needs.",
        whatItShouldImprove:
          "How well visitors qualify themselves and how easily the right ones take the next step.",
        ctaLabel: "Explore Web Design & Development",
        href: "/services/web-design",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "Repeat orders, bookings or field work are being managed through calls and chat threads.",
        whenYouNeedIt:
          "Your customers or field staff need a reliable way to place repeat orders, manage bookings or update job status beyond what a website can support.",
        whatWeDo:
          "We design and develop iOS and Android apps around your users and business rules, after checking whether a web solution would be enough.",
        whatItShouldImprove:
          "How reliably customers or staff complete repeat tasks.",
        ctaLabel: "Explore Mobile App Development",
        href: "/services/custom-app-development/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "Leads arrive in several places and nobody can say which have been answered.",
        whenYouNeedIt:
          "Enquiries come through calls, forms and WhatsApp but sit on individual phones without routing, reminders or status visibility.",
        whatWeDo:
          "We connect forms, CRM, WhatsApp, email and internal tools where those systems allow, with lead routing, reminders and status reporting.",
        whatItShouldImprove:
          "Speed and consistency of follow-up, with less manual copying.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automate",
      },
    ],
    ctaPrompt:
      "Not sure where the problem is? Tell us what your enquiries look like today.",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "Who you sell to changes what a good enquiry looks like.",
  },
  serviceShowcase: {
    id: "delhi-services",
    eyebrow: "CORE SERVICES",
    heading: "Built for better enquiries, not just more clicks.",
    headingAccent: "better enquiries",
    description:
      "Seven core capabilities we connect for Delhi NCR businesses: intent-filtered Google Ads, Meta Ads, local SEO, qualifying websites, ecommerce stores, mobile apps and automated lead follow-up.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Tell Us What Your Enquiries Look Like", kind: "modal" },
    cards: [
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Buying Intent & Area Targeting",
        title: "Google Ads Management",
        description:
          "Search campaigns built around buying intent, negative keywords, service-area targeting and call or form tracking.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance and search growth strategy",
        href: "/services/google-ads",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Retargeting",
        title: "Meta Ads Management",
        description:
          "Facebook and Instagram campaigns built with audience filtering, creative testing and conversion tracking.",
        image: metaAdsImg,
        imageAlt: "Meta Ads campaign performance for Delhi NCR businesses",
        href: "/services/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Technical & Local Search",
        title: "SEO Services",
        description:
          "Technical foundations, service-area pages and Google Business Profile work for local and trade buyers.",
        image: seoImg,
        imageAlt: "SEO strategy and organic search visibility for Delhi NCR",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Websites & Landing Pages",
        title: "Website Development",
        description:
          "Clear offer, minimum-order and service-area websites built on WordPress or custom code to qualify leads.",
        image: webDesignImg,
        imageAlt: "Modern website design and development for Delhi businesses",
        href: "/services/web-design",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "Conversion-ready online stores with clean category navigation, fast checkouts and payment gateway integrations.",
        image: ecomImg,
        imageAlt: "Ecommerce store development for Delhi NCR brands",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom mobile applications for iOS and Android built to streamline customer ordering, bookings and service delivery.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Delhi NCR businesses",
        href: "/services/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM, WhatsApp & Routing",
        title: "Business Automation",
        description:
          "Lead routing, reminders and status reporting across forms, WhatsApp, email and your CRM.",
        image: automationImg,
        imageAlt: "Business workflow and CRM automation dashboard",
        href: "/services/automate",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "BUSINESSES WE CAN HELP",
    heading: "Who you sell to changes what a good enquiry looks like.",
    supportingStatement:
      "A wholesaler, a clinic and a home-service business in Delhi NCR do not need the same kind of enquiry. Here is how the challenge changes by sector.",
    rows: [
      {
        id: "wholesalers-traders",
        sector: "Wholesalers, traders and manufacturers",
        challenge:
          "New trade buyers need to know your pack sizes, order minimum and delivery coverage before asking for a rate.",
        approach:
          "Product catalogue pages, minimum-order clarity, trade enquiry forms, search campaigns and CRM follow-up.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "retail-d2c",
        sector: "Retail, fashion and D2C",
        challenge:
          "You need online orders or store visits without relying only on discounts.",
        approach:
          "Ecommerce, Meta Ads, retargeting, local search and order workflows.",
        evidenceLabel: "Guerr Clothing case study",
        evidenceHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        id: "education-coaching",
        sector: "Education, coaching and training",
        challenge:
          "Enquiries bunch around admission cycles and counsellors cannot keep up.",
        approach:
          "Show intake dates and pass the selected course to the counsellor handling that enquiry.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
      {
        id: "clinics-healthcare",
        sector: "Clinics and healthcare",
        challenge:
          "Patients search for a specific treatment near them and want to call or book.",
        approach:
          "Treatment pages, local SEO, search ads and call tracking.",
        evidenceLabel: "Dental clinic case study (Canada)",
        evidenceHref: "/case-studies/digital-marketing-for-dentists-case-study",
      },
      {
        id: "home-local-services",
        sector: "Home and local services",
        challenge: "You are paying for calls outside your service area.",
        approach:
          "State pickup or service limits on the landing page and check the location callers actually request.",
        evidenceLabel: "Eazy Bike Repairs (Hyderabad); TumbleWash (Gurugram)",
        evidenceHref: "/case-studies/Tumblewash-Casestudy",
      },
      {
        id: "hospitality-property",
        sector: "Hospitality, events, travel and property",
        challenge: "High-value enquiries need quick, repeated follow-up.",
        approach:
          "Focused landing pages, qualifying questions, routing and reminders.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "Across Delhi NCR, buyers have plenty of alternatives. Making your offer, minimum terms and service area clear helps the right enquiries reach your team.",
    cta: {
      label: "Discuss Your Business",
      kind: "modal",
    },
    bridgeLine: "First we agree what a good enquiry is.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "First we agree what a good enquiry is.",
    supportingStatement:
      "Before we recommend spending more or rebuilding pages, we align on which buyers you want and where the current journey loses them.",
    stages: [
      {
        number: "01",
        title: "Define your buyer",
        whatHappens:
          "We ask what you sell, to whom, where, and which enquiries waste your time.",
        whatToExpect: "A shared definition of a qualified enquiry.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Trace the journey",
        whatHappens:
          "We review ads, search presence, website, tracking and follow-up.",
        whatToExpect: "The main points where value is being lost.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Set priorities",
        whatHappens: "We recommend what to fix first and what can wait.",
        whatToExpect: "A proposed scope and sequence.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Build and launch",
        whatHappens:
          "We carry out the agreed website, campaign or system work.",
        whatToExpect: "Visibility into progress and decisions.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Learn and refine",
        whatHappens:
          "We compare results with your team's feedback on lead quality.",
        whatToExpect:
          "A view of which sources produced enquiries sales accepted and why others were declined.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Tell Us Which Enquiries You Want More Of",
      kind: "modal",
    },
    bridgeLine: "Here is what that looks like in practice.",
  },
  proof: {
    eyebrow: "WORK YOU CAN EXAMINE",
    heading: "Local-intent campaigns, including one in Delhi NCR.",
    supportingStatement:
      "Each project shows where the client is based. Past results show what happened for that business and are not a forecast for yours.",
    caseStudies: [
      {
        id: "tumblewash",
        title: "Monthly calls from 170 to 477+.",
        client: "TumbleWash",
        locationLabel: "Gurugram (Delhi NCR, not Delhi)",
        isLocalCity: false,
        headlineMetric: "477+",
        headlineMetricLabel: "Monthly calls (up from 170)",
        secondaryMetrics: [
          { value: "436%", label: "Reported ROAS" },
          { value: "Aug–Nov 2024", label: "Measured period" },
        ],
        challenge:
          "Google Ads spending Rs 2,000 a day was drawing unqualified leads, and the owner was close to stopping paid ads altogether.",
        whatChanged:
          "We rebuilt the campaign around local, high-intent searches, improved the mobile landing page, added negative keywords and reviewed calls and reporting.",
        measuredOutcome:
          "Monthly calls increased from 170 to 477+ between August and November 2024.",
        whyItMatters:
          "If you serve a defined area, which searches you exclude matters as much as which you target.",
        ctaLabel: "Read the TumbleWash case study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: tumblewashImg,
        imageAlt: "TumbleWash Google Ads results dashboard",
      },
      {
        id: "eazy-bike-repairs",
        title: "From a suspended ads account to 340+ calls in 30 days.",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad (not Delhi)",
        isLocalCity: false,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "19,500+", label: "Ad impressions" },
          { value: "2,370+", label: "Website visits" },
        ],
        challenge:
          "A local service business with a strong offline reputation had been let down by wasted ad spend, poor-quality leads and a suspended Google Ads account.",
        whatChanged:
          "We restored the account, rebuilt campaigns around high-intent searches and tracked calls.",
        measuredOutcome: "340+ phone calls in 30 days.",
        whyItMatters:
          "If your customers search online for a local service and then call you, connecting high-intent searches with call tracking shows which campaigns produce real enquiries.",
        ctaLabel: "Read the Eazy Bike Repairs case study",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs Google Ads campaign results",
      },
      {
        id: "dental-clinic-canada",
        title: "212 calls and 72 new patient leads in 30 days.",
        client: "Dental Clinic",
        locationLabel: "Canada (not Delhi)",
        isLocalCity: false,
        headlineMetric: "212",
        headlineMetricLabel: "Phone calls from Google Ads",
        secondaryMetrics: [
          { value: "72", label: "New patient leads (18 Mar–16 Apr 2025)" },
          { value: "36,000+", label: "Impressions" },
        ],
        challenge:
          "A full-service clinic in a crowded market wanted more patients searching for higher-value treatments such as implants and root canals.",
        whatChanged:
          "Google Ads for high-intent treatment searches, local SEO, a treatment landing page and call tracking.",
        measuredOutcome:
          "212 Google Ads calls and 72 new patient leads, 18 March to 16 April 2025.",
        whyItMatters:
          "For appointment-led businesses, aligning treatment searches, landing pages and call tracking helps you see which enquiries become bookings.",
        ctaLabel: "Read the dental clinic case study",
        href: "/case-studies/digital-marketing-for-dentists-case-study",
        image: dentalImg,
        imageAlt: "Dental clinic Google Ads call results",
      },
    ],
    pullQuote: {
      quote:
        "We thought Google Ads didn't work. Now, we're getting 15 to 20 quality calls every day.",
      attribution:
        "Founder, laundry service in Gurugram (TumbleWash case study)",
    },
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "That is what happens when campaign targeting, landing pages and lead tracking are judged by enquiry quality.",
  },
  whyBixeltek: {
    eyebrow: "WHY WORK WITH US",
    heading: "We care what happens after the lead arrives.",
    supportingStatement:
      "Reports can look busy while your team is still sorting through irrelevant calls. We work across marketing, websites and follow-up systems to fix the gap.",
    points: [
      {
        lead: "We ask your sales team about lead quality.",
        body: "Campaign decisions are not based on form counts alone.",
      },
      {
        lead: "We build as well as advertise.",
        body: "If the page or system is the problem, we can work on it too.",
      },
      {
        lead: "We recommend only what fits.",
        body: "You are not asked to buy all six services.",
      },
      {
        lead: "We define scope before starting.",
        body: "You know the deliverables, responsibilities and access needed.",
      },
    ],
    cta: {
      label: "See What We've Built",
      kind: "link",
      href: "/case-studies",
    },
  },
  thinking: {
    eyebrow: "THE THINKING BEHIND BIXELTEK",
    heading:
      "Marketing should be useful to the person who answers the phone.",
    paragraphs: [
      "A report can look healthy while your team says the leads are poor. We want both views in the same conversation. That is why we connect creative work and measurable performance with the websites and systems your business uses every day.",
    ],
    image: delhiThinkingImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "SERVING DELHI NCR",
    heading:
      "Remote delivery built around the parts of Delhi NCR you serve.",
    paragraphs: [
      "We work with businesses across Delhi NCR remotely. Before your project starts, we agree your main point of contact, how we stay in touch, review times and approvals.",
      "Whether you serve one neighbourhood, specific commercial or industrial zones, or buyers across the wider NCR, we align your location targeting, service-area pages and enquiry routing so your team spends time on leads you can actually fulfil.",
    ],
    cta: {
      label: "Start a Conversation",
      kind: "modal",
    },
    bridgeLine:
      "If you are comparing partners, these are the questions businesses ask us before starting.",
    image: delhiHeroImg,
  },
  faq: {
    eyebrow: "QUESTIONS BUSINESSES ASK",
    heading: "Questions to ask before you choose.",
    items: [
      {
        question: "How do I choose a digital marketing agency in Delhi?",
        answer:
          "Ask to see work with a similar sales journey, who will manage your account, what you will own and how lead quality will be reviewed. Treat guaranteed rankings or lead numbers with caution.",
      },
      {
        question: "How do we decide which enquiries count as qualified?",
        answer:
          "Agree with sales on the details that make a request worth pursuing. For a wholesaler, that might be the product, quantity and delivery area. Record whether sales accepted the enquiry and why, then compare that with the campaign that brought it in.",
      },
      {
        question: "Can you target only the parts of Delhi NCR we serve?",
        answer:
          "Yes. Ad platforms offer location targeting, and we can pair it with clear service-area wording. Location targeting is not exact, so we also review where enquiries actually come from.",
      },
      {
        question: "We get many leads but few are serious. Can you help?",
        answer:
          "We can review search terms, audiences, ad wording, landing pages and follow-up. We will need your team's feedback on which leads were useful and why.",
      },
      {
        question: "Can you help a wholesale or B2B business?",
        answer:
          "Yes. We can show pack sizes and order minimums on catalogue pages, give trade buyers a quote form and pass the product, quantity and destination to the salesperson handling the request.",
      },
      {
        question: "How much do digital marketing services cost in Delhi?",
        answer:
          "It depends on your goals, competition, platforms, creative and technical work, and level of management. Advertising spend and our fees are separate items to ask about. We discuss your requirements before preparing a scope.",
      },
      {
        question: "Should we start with Google Ads or SEO?",
        answer:
          "Google Ads can reach active searches sooner. SEO builds organic visibility over time. Your timeline, budget, website and demand decide the order.",
      },
      {
        question: "Can you improve our current website?",
        answer:
          "Often, yes. We check the platform, structure and required changes first, and explain why if a rebuild is the better choice.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "START WITH ONE QUESTION",
    heading: "Which enquiries do you wish you had more of?",
    body: "Describe one recent enquiry you wanted and one you couldn't fulfil. Leave out personal details. The difference gives us a practical starting point. Prefer to talk? Call +91 9100032301.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
