import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import riyadhSkylineImg from "@/assets/Riyadh_Skyline.jpg";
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

export const riyadhCityData: CityPageData = {
  slug: {
    country: "saudi-arabia",
    city: "riyadh",
  },
  countryName: "Saudi Arabia",
  cityName: "Riyadh",
  visualProfile: {
    heroDiagnosticTitle: "B2B Buyer Journey Diagnostic",
    heroDiagnosticSubtitle: "Where enterprise enquiries stall between search and proposal",
    accentTone: "green",
  },
  seo: {
    title: "Digital Marketing Agency in Riyadh for B2B Firms – Bixeltek",
    description:
      "Bixeltek helps technology firms and consultancies in Riyadh reach business buyers with SEO, paid campaigns, service websites and CRM follow-up.",
    canonicalUrl: "https://bixeltek.com/saudi-arabia/riyadh",
    breadcrumbLabel: "Riyadh",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · RIYADH",
    h1: "B2B Digital Marketing for Technology and Professional Services Firms in Riyadh",
    supportingStatement:
      "Give enterprise buyers a clear picture of the work you can deliver before they invite you to bid.",
    body: "If you’re choosing a digital marketing agency in Riyadh to bring in more project work, start with the engagements you want to win. We build websites that explain those services, use search and paid campaigns to reach the people buying them, and connect enquiries to your CRM so the right consultant gets the brief.",
    primaryCta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    secondaryCta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#riyadh-work",
    },
    recognitionLines: [
      "A prospect cannot build a case for the shortlist?",
      "Arabic campaigns opening a general English homepage?",
      "Enquiries arriving without service scope or consultant routing?",
    ],
    visualAlt: "Riyadh skyline and B2B digital marketing strategy overview",
    backgroundImage: riyadhSkylineImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Two B2B website projects you can inspect",
    body: "For InnovWayz, we rebuilt the pages buyers use to evaluate individual services. For Scorpion Arabia, we connected specialist infrastructure methods with project examples and a route to request a technical proposal.",
    cta: {
      label: "View the Projects",
      kind: "scroll",
      href: "#riyadh-work",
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
    eyebrow: "THE BUSINESS PROBLEM AND ITS COST",
    heading: "Your referral has to make sense to the people who weren’t in the meeting",
    intro:
      "Consider a technology firm bidding to migrate systems for a new regional office in Riyadh. The operations director has met the team and likes its approach. When she circulates the website, IT asks whether implementation includes cutover support. Procurement asks what the client must supply. If the page says only “end-to-end delivery”, she has to arrange another call just to establish the scope.",
    listIntro:
      "Here is what buyers see versus what they still need before shortlisting you:",
    situations: [
      {
        step: "01",
        stage: "Engagement Boundaries",
        description:
          "What the buyer sees: One description for assessment, implementation and managed support. What they still need: The boundary between the three engagements, so they can ask for the right one.",
      },
      {
        step: "02",
        stage: "Substantiated Proof",
        description:
          "What the buyer sees: A client logo beside a project name. What they still need: The work your team owned and a result the client has approved for publication.",
      },
      {
        step: "03",
        stage: "Bilingual Continuity",
        description:
          "What the buyer sees: An Arabic campaign for a specific service that opens a general English homepage. What they still need: The same offer, evidence and enquiry option in the language they chose.",
      },
      {
        step: "04",
        stage: "Qualified Routing",
        description:
          "What the buyer sees: A request to book a call before the buyer knows who will join it. What they still need: A way to identify their requirement and reach someone equipped to discuss it.",
      },
    ],
    consequenceBody:
      "When the first person who finds you cannot build a case for the shortlist, your team loses deals before a discovery call ever happens. Giving technical, procurement and leadership stakeholders clear scope and evidence turns referrals and search traffic into meetings with a clear project brief.",
    diagnosticQuestion:
      "If a prospect cannot tell which engagement fits their requirement, that is where we start.",
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Build, Grow and Automate work together on a single engagement so buyers move from search to a scoped proposal.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "How Build, Grow and Automate work on one engagement",
    supportingStatement:
      "For a cybersecurity assessment, for example, we align the service page, search targeting and CRM handover around the exact engagement you want to win.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Explain the engagement clearly.",
        summary:
          "For a cybersecurity assessment, for example, create a page that explains what is reviewed, what the client supplies and what the final report contains.",
        ctaLabel: "Explore Web Design & Development",
        href: "/saudi-arabia/riyadh/web-design-services",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Reach teams commissioning the work.",
        summary:
          "Use SEO and Google Ads to reach teams commissioning an assessment. Review search terms that bring in students looking for a course.",
        ctaLabel: "Explore Google Ads Management",
        href: "/saudi-arabia/riyadh/google-ads-management",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Route the brief to the right consultant.",
        summary:
          "Send the requested assessment and preferred contact language to the consultant handling the enquiry. Record whether the conversation leads to a proposal.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "One engagement, aligned across teams",
    matrixIntro:
      "See how Build, Grow and Automate resolve common B2B lead and scope bottlenecks together.",
    matrixRows: [
      {
        problem: "A prospect cannot build a case for the shortlist",
        whatChanges:
          "Dedicated service pages with clear engagement boundaries, approved case evidence and matching campaign landing pages.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Paid search attracts job seekers or students",
        whatChanges:
          "Campaigns grouped by the engagement you want to sell, negative keyword exclusions and landing pages built for enterprise buyers.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "Arabic campaigns land on an English homepage",
        whatChanges:
          "Consistent offer, evidence and enquiry options in the buyer's chosen language, routed to a consultant who speaks it.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "New briefs and support requests hit the same inbox",
        whatChanges:
          "Mapped routing rules, CRM field integration, assigned owners and proposal tracking from first enquiry.",
        capabilities: ["Automate", "Build"],
      },
    ],
    closingLine:
      "One connected team aligning your service pages, campaigns and CRM handover — so enterprise enquiries become scoped proposals.",
    bridgeLine:
      "Here are the marketing and development capabilities we bring together for B2B sales in Riyadh.",
  },
  services: {
    anchorId: "riyadh-services",
    eyebrow: "SERVICES AND CAPABILITIES",
    heading: "Marketing and development services for B2B sales",
    supportingStatement:
      "We build websites around the engagements a buyer can commission, reach decision-makers through search and social campaigns, and connect enquiries to your CRM.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed:
          "Buyers circulate your website internally, but vague service descriptions leave IT and procurement unsure what is included.",
        whenYouNeedIt:
          "An advisory or technology firm needs separate pages for a readiness assessment and an implementation project, each with its own scope and case evidence.",
        whatWeDo:
          "We build websites around the engagements a buyer can commission. An advisory firm might need separate pages for a readiness assessment and an implementation project, each with its own scope and case evidence. If you also sell a fixed-price workshop or toolkit, we can build a checkout for that purchase and keep bespoke work on an enquiry route.",
        whatItShouldImprove:
          "Scope clarity for technical and procurement stakeholders, and qualified project enquiries.",
        ctaLabel: "Explore Web Design & Development",
        href: "/saudi-arabia/riyadh/web-design-services",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "A product name alone rarely tells you what someone needs, and buyers searching for an implementation partner cannot find your delivery experience.",
        whenYouNeedIt:
          "You want enterprise buyers researching evaluation, rollout or ongoing support to reach your specialist service pages directly.",
        whatWeDo:
          "A product name alone rarely tells you what someone needs. We research the terms buyers use for evaluation, rollout and ongoing support, then organise pages and internal links around those needs. A buyer searching for an implementation partner can reach your delivery experience directly.",
        whatItShouldImprove:
          "Organic visibility for commercial evaluation terms and direct traffic to specialist service pages.",
        ctaLabel: "Explore SEO Services",
        href: "/saudi-arabia/riyadh/seo-services",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed:
          "Paid search campaigns attract job applications, student queries or existing customer support calls instead of enterprise buyers.",
        whenYouNeedIt:
          "You want to reach teams actively commissioning a specific engagement and compare what it costs to generate enquiries that sales accepts for a meeting.",
        whatWeDo:
          "We group campaigns by the engagement you want to sell. If ERP ads produce job applications or support calls, we review the searches behind them, refine exclusions and check the landing page. Your team can then compare what it costs to generate enquiries that sales accepts for a meeting.",
        whatItShouldImprove:
          "Search term relevance, cost per accepted sales meeting and proposal pipeline quality.",
        ctaLabel: "Explore Google Ads Management",
        href: "/saudi-arabia/riyadh/google-ads-management",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed:
          "Specialist workshops, executive briefings or niche B2B offers need targeted demand among the right decision-makers.",
        whenYouNeedIt:
          "You are promoting a specialist workshop or team session and want to test which message attracts potential buyers.",
        whatWeDo:
          "For a specialist workshop, a preview of an exercise can give the right person a reason to register on Facebook or Instagram. We can test the invitation and connect it to the registration page. Comparing sign-ups, attendance and requests for a team session shows which message attracted potential buyers.",
        whatItShouldImprove:
          "Workshop registrations, qualified attendance and requests for private team sessions.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/services/meta-ads",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "Clients or field teams have a recurring operational task that a standard website cannot handle cleanly.",
        whenYouNeedIt:
          "Clients need to perform a task often, such as logging a site issue, adding a photograph and checking progress.",
        whatWeDo:
          "An app earns its place when clients have a task they perform often. A facilities customer might need to log a site issue, add a photograph and check progress. We can design the mobile experience around those steps and scope how the request reaches the team handling it.",
        whatItShouldImprove:
          "Task completion speed, client self-service and structured request intake.",
        ctaLabel: "Explore Mobile App Development",
        href: "/services/custom-app-development/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "A new implementation brief and an existing customer’s support request arrive through the same form without clear ownership.",
        whenYouNeedIt:
          "Enquiries are forwarded manually between inboxes, or sales cannot see which opportunities are still awaiting a reply.",
        whatWeDo:
          "A new implementation brief and an existing customer’s support request can arrive through the same form. We can map the routing rules, connect the form to your CRM where supported, and record an owner and next action. Sales can see which opportunities are still awaiting a reply.",
        whatItShouldImprove:
          "Consultant routing accuracy, response speed and visibility into open opportunities.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt:
      "Not sure whether to start with a service page, search campaigns or CRM routing? Share your website and priority service, and we will tell you where we would look first.",
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "What a buyer checks before shortlisting you depends on your line of work.",
  },
  serviceShowcase: {
    id: "riyadh-services",
    eyebrow: "CORE SERVICES",
    heading: "Built to win enterprise briefs, not just clicks.",
    headingAccent: "enterprise briefs",
    description:
      "Seven core disciplines we connect for B2B firms in Riyadh — from service-led websites, ecommerce storefronts and mobile apps to search visibility, Google Ads, Meta Ads and CRM routing.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "B2B Service Pages & Scope",
        title: "Website Development",
        description:
          "Bilingual service websites structured around the engagements enterprise buyers commission and evaluate.",
        image: webDesignImg,
        imageAlt: "B2B website design and service architecture for Riyadh firms",
        href: "/saudi-arabia/riyadh/web-design-services",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Online Stores & B2B Portals",
        title: "Ecommerce Development",
        description:
          "Dedicated ecommerce storefronts and checkout experiences for retail brands, workshops, toolkits and B2B ordering.",
        image: ecomImg,
        imageAlt: "Ecommerce development for Riyadh businesses",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Enterprise Apps",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and cross-platform mobile applications for enterprise clients, field teams and customer portals.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Riyadh enterprises",
        href: "/saudi-arabia/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Evaluation & Rollout Search",
        title: "SEO Services",
        description:
          "Pages and internal links organised around the terms enterprise buyers use for evaluation, rollout and ongoing support.",
        image: seoImg,
        imageAlt: "SEO strategy and B2B search visibility in Riyadh",
        href: "/saudi-arabia/riyadh/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "google-ads",
        tag: "GROW",
        meta: "High-Intent Enterprise Search",
        title: "Google Ads Management",
        description:
          "Campaigns grouped by the engagement you want to sell, with search-term exclusions to filter out non-buyers.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance and enterprise lead generation",
        href: "/saudi-arabia/riyadh/google-ads-management",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Retargeting",
        title: "Meta Ads Management",
        description:
          "Targeted Facebook and Instagram campaigns for B2B awareness, retargeting and qualified lead capture.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management for Riyadh businesses",
        href: "/services/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM Routing & Handover",
        title: "Business Automation",
        description:
          "Mapped routing rules and CRM integration so every brief reaches the right consultant with an assigned owner.",
        image: automationImg,
        imageAlt: "Business workflow and CRM lead routing automation",
        href: "/services/automation",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "INDUSTRIES AND BUSINESS TYPES",
    heading: "What a buyer needs to see in your line of work",
    supportingStatement:
      "These are examples of capability fit across B2B sectors in Riyadh. See our named case studies below for verified project work.",
    rows: [
      {
        id: "technology-software",
        sector: "Technology and software firms",
        challenge:
          "A finance lead wants to see how an approval moves through your product. IT needs to check the integration requirements.",
        approach:
          "Give the sponsor a workflow they can share, with approved technical details and a demo request that names the task to demonstrate.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "consultancies-advisory",
        sector: "Consultancies and advisory firms",
        challenge:
          "A director comparing proposals needs to know whether they are buying a diagnosis, a roadmap or hands-on delivery.",
        approach:
          "Show a representative engagement from opening question to final deliverable. Explain what your consultants owned and what decision the work enabled.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "corporate-training",
        sector: "Corporate training providers",
        challenge:
          "HR needs to check the level, language and format of a programme with the department head who will send the team.",
        approach:
          "Give team bookings their own route. Capture group size, starting skill level and what the employer wants participants to do afterwards.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "outsourced-business-services",
        sector: "Outsourced business services",
        challenge:
          "A regional office may need temporary setup support now and ongoing operations later. Each involves different responsibilities.",
        approach:
          "Separate mobilisation from recurring work. Show the handover point and let the buyer enquire about the phase they need.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "With regional headquarters and enterprise buyers evaluating vendors across Riyadh, giving each stakeholder clear technical and commercial detail helps your team reach the shortlist.",
    cta: {
      label: "Discuss Your Sector",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Before we recommend a larger build, we set the scope around one priority engagement.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "How we set the scope before you commit budget",
    supportingStatement:
      "We examine a recent opportunity, trace the current buyer route and test the sales handover before expanding the scope.",
    stages: [
      {
        number: "01",
        title: "Choose a priority",
        whatHappens:
          "A recent opportunity you wanted, the questions the buyer asked and what made the work commercially worthwhile.",
        whatToExpect: "Decides which engagement the first phase should support.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Check the current route",
        whatHappens:
          "Follow a buyer from the search result to the page, its evidence and the first reply. Include both language routes where relevant.",
        whatToExpect:
          "Decides whether the first fix belongs in targeting, content, the form or the sales handover.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the scope",
        whatHappens:
          "Identify the pages, campaigns and integrations that need work, along with who can approve technical claims and language.",
        whatToExpect:
          "Decides what is included, what your team supplies and which changes can wait.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Test the handover",
        whatHappens:
          "Submit a representative enquiry. Check what the buyer sees and what the receiving consultant gets.",
        whatToExpect:
          "Confirms whether the request arrives once, with the correct service and owner.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Review opportunities",
        whatHappens:
          "Examine actual enquiries with the sales lead. Separate meetings held, proposals requested and unsuitable requests.",
        whatToExpect:
          "Decides what to improve, pause or expand in the next phase.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine: "Here are two B2B website projects you can inspect.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "What changed for InnovWayz and Scorpion Arabia",
    supportingStatement:
      "Inspect how we structured service pages, resolved technical indexing issues and connected proposal requests to the information buyers use to evaluate the work.",
    caseStudies: [
      {
        id: "innovwayz",
        title: "InnovWayz: from a specialist service page to an enquiry",
        client: "InnovWayz",
        locationLabel: "B2B Services",
        isLocalCity: false,
        headlineMetric: "Indexed",
        headlineMetricLabel: "PDPL service page confirmed in search index",
        secondaryMetrics: [
          { value: "Reusable", label: "Service page layouts" },
          { value: "Connected", label: "Enquiry-to-email routing" },
        ],
        challenge:
          "InnovWayz needed a website it could maintain as its services evolved. One specialist service page also had an indexing issue.",
        whatChanged:
          "We built reusable service layouts, connected the enquiry forms to email and investigated why the PDPL service page was missing from the search index.",
        measuredOutcome:
          "We confirmed that the affected page was indexed. The team also had a consistent layout for new services and a working email route for prospective clients.",
        whyItMatters:
          "When a specialist service page is missing from the search index or hard to update, prospective buyers never see the work you can deliver.",
        ctaLabel: "Read the InnovWayz Case Study",
        href: "/case-studies/innovwayz-website-case-study",
        image: processWebImg,
        imageAlt: "InnovWayz service page with a project enquiry option",
      },
      {
        id: "scorpion-arabia",
        title: "Scorpion Arabia: helping a buyer request a technical proposal",
        client: "Scorpion Arabia",
        locationLabel: "Infrastructure & B2B",
        isLocalCity: false,
        headlineMetric: "More",
        headlineMetricLabel: "Client-reported conversions and form submissions",
        secondaryMetrics: [
          { value: "By Application", label: "Methods organised for buyers" },
          { value: "Integrated", label: "Technical proposal request route" },
        ],
        challenge:
          "Scorpion Arabia offers several trenchless infrastructure methods. Prospective clients needed enough information to judge which method might suit a site before requesting a technical proposal.",
        whatChanged:
          "We organised the methods by application, connected them with equipment and project examples, and placed the proposal request beside the information buyers used to evaluate the work.",
        measuredOutcome:
          "Scorpion Arabia reported more conversions and form submissions after the rebuild.",
        whyItMatters:
          "Putting technical method details, equipment context and project examples beside the proposal form helps buyers evaluate fit before reaching out.",
        ctaLabel: "Read the Scorpion Arabia Case Study",
        href: "/case-studies/scorpion-arabia-enterprise-website-case-study",
        image: processDashboardImg,
        imageAlt:
          "Scorpion Arabia technical service and proposal request experience",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "Good reporting should match what your sales team actually experiences.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "When leads look good in the report and poor to sales",
    supportingStatement:
      "Here is what your team notices when marketing and sales are disconnected, and where we can help:",
    points: [
      {
        lead: "The campaign generates calls, but many come from existing customers.",
        body: "Compare the searches and ads with the requests. Refine targeting and give existing customers a clear support route.",
      },
      {
        lead: "Suitable companies visit, but still ask what a package includes.",
        body: "Work with your delivery lead to spell out the deliverable, the client’s responsibilities and a relevant example.",
      },
      {
        lead: "A suitable enquiry arrives, but the first reply sends the buyer to another inbox.",
        body: "Review routing and field mapping so the consultant receives the service, source and requirement together.",
      },
      {
        lead: "One campaign brings fewer forms but more proposal requests.",
        body: "Review sales outcomes alongside spend before deciding which campaign deserves more budget.",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
  },
  thinking: {
    eyebrow: "COMPANY PHILOSOPHY",
    heading: "Be precise about the work",
    paragraphs: [
      "When we write about a project, we want to know what the client asked for, what your team delivered and what you can substantiate. “We migrated the reporting system and trained the finance team” gives a buyer something concrete to evaluate. That is the standard we bring to your service pages and to our own case studies.",
    ],
    image: automationImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "SERVING RIYADH",
    heading: "Built for enterprise buyers evaluating partners in Riyadh",
    paragraphs: [
      "Whether you are a technology firm, a consultancy, a corporate training provider or an outsourced business services team serving Riyadh, your website and campaigns need to give the first person who finds you enough evidence to recommend you to the colleagues who approve a proposal.",
      "We align Arabic and English buyer routes, technical scope details and CRM follow-up so procurement, IT and leadership stakeholders get clear answers before the discovery call.",
    ],
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Here are the questions B2B teams in Riyadh ask about scope, language and measurement.",
    image: riyadhSkylineImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions about scope, language and measurement",
    items: [
      {
        question:
          "How should we choose a digital marketing agency in Riyadh for B2B work?",
        answer:
          "Ask each agency to walk through one service you sell. Which searches would it pursue? What would the buyer see? How would it learn whether the enquiry became a proposal? A relevant project and clear answers give you a practical way to compare agencies.",
      },
      {
        question: "Should we run campaigns in Arabic, English or both?",
        answer:
          "Start with the language buyers use in calls, emails and project briefs. They may research in Arabic and circulate a technical document in English. We can plan search campaigns for both audiences. Agree the terminology, destination page and person handling replies in each language before launch.",
      },
      {
        question:
          "Can we improve one service page without rebuilding our website?",
        answer:
          "Yes, if the platform supports the change. A focused pilot can cover one service, its case evidence, a campaign destination and an enquiry form. A wider rebuild should address a specific limitation, such as being unable to maintain the pages or route enquiries reliably.",
      },
      {
        question: "What if most of our work comes through referrals?",
        answer:
          "Start with the page your contacts forward after introducing you. If it explains the engagement and demonstrates your role in similar work, it can support sales already in progress. Paid search becomes worth testing when you also want to reach buyers outside that referral network.",
      },
      {
        question: "How do we judge campaigns when sales take months to close?",
        answer:
          "Record the meeting, proposal and contract separately. Compare groups of enquiries that have had similar time to progress. If a campaign has been live for three weeks and a typical sale takes six months, review the briefs and meetings first.",
      },
      {
        question: "What information helps you price the work?",
        answer:
          "Share the priority service, target markets, languages, website and systems that receive enquiries. One campaign page has a different scope from a bilingual website with CRM integration. Ask for development, ongoing management and media spend to be itemised.",
      },
    ],
    cta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
  },
  finalCta: {
    eyebrow: "LET'S TALK",
    heading: "Which service should be bringing you better enquiries?",
    body: "Share your website and choose the service you’d like to discuss. For our first conversation, think of one recent enquiry your sales team wanted more of. It gives us a starting point for deciding whether to work on the campaign, the page or the follow-up.",
    primaryCta: {
      label: "Discuss Your Project",
      kind: "link",
      href: "/contact-us",
    },
  },
};
