import type { CityPageData } from "@/types/cityPage";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

import dammamCityImg from "@/assets/dammam image.jpg";
import saudiWebDesignImg from "@/assets/Saudi Web Design.png";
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

export const dammamCityData: CityPageData = {
  slug: {
    country: "saudi-arabia",
    city: "dammam",
  },
  countryName: "Saudi Arabia",
  cityName: "Dammam",
  visualProfile: {
    heroDiagnosticTitle: "Industrial RFQ Journey Diagnostic",
    heroDiagnosticSubtitle:
      "Where industrial enquiries stall between catalogue search and quotation",
    accentTone: "green",
  },
  seo: {
    title: "Digital Marketing Agency in Dammam for Industrial B2B – Bixeltek",
    description:
      "Help industrial buyers find your products and send enquiries your team can quote. Explore Bixeltek’s B2B websites, SEO, Google Ads and CRM services for Dammam.",
    canonicalUrl: "https://bixeltek.com/saudi-arabia/dammam",
    breadcrumbLabel: "Dammam",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · DAMMAM",
    h1: "B2B Digital Marketing for Industrial Suppliers and Contractors in Dammam",
    supportingStatement:
      "Help the buyer find the right part. Give your team the details to quote the work.",
    body: "If you’re looking for a digital marketing agency in Dammam, start with the last enquiry your sales team had to send back for more detail. We build product catalogues and service pages around what buyers need to check, reach them through search and advertising, and connect each request for quotation (RFQ) to the person who can price it.",
    slides: [
      {
        eyebrow: "BIXELTEK | OIL & GAS · DAMMAM",
        h1: "B2B Digital Marketing for Oil & Gas Suppliers in Dammam",
        body: "Help procurement teams in Dammam find the right valves, fittings, and field services fast. We build Arabic and English technical catalogues, capture high-intent search demand, and route complete RFQs straight to your estimators.",
      },
      {
        eyebrow: "BIXELTEK | STEEL INDUSTRY · DAMMAM",
        h1: "Turn Steel & Fabrication Enquiries in Dammam into Quotable Orders",
        body: "Structure searchable steel grades, dimensions, and mill spec sheets for Eastern Province buyers. We pair B2B web architecture with Google Ads and CRM routing so your sales team quotes faster.",
      },
      {
        eyebrow: "BIXELTEK | CONSTRUCTION · DAMMAM",
        h1: "Win More Industrial & Contracting Projects Across Dammam",
        body: "Showcase your EPC capabilities, safety standards, and completed Dammam site work in Arabic and English, attract project owners through search, and automate tender and site-visit follow-up.",
      },
      {
        eyebrow: "BIXELTEK | LOGISTICS · DAMMAM",
        h1: "Capture Port, Freight & Supply-Chain Demand in Dammam",
        body: "Connect King Abdulaziz Port logistics and Eastern Province fleet services with buyers actively searching online, using clear service pages, targeted ads, and instant WhatsApp and CRM lead routing.",
      },
    ],
    primaryCta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    secondaryCta: {
      label: "See Related Projects",
      kind: "scroll",
      href: "#dammam-work",
    },
    recognitionLines: [
      "A buyer sends “Please quote” without the part number or quantity?",
      "Replacement-part searches and site-work requests hitting the same form?",
      "Arabic buyers searching with English manufacturer model numbers?",
    ],
    visualAlt:
      "Dammam industrial B2B digital marketing and catalogue RFQ overview",
    backgroundImage: dammamCityImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Product catalogues and technical proposal websites",
    body: "For OMA Computer Systems, we organised more than 2,000 products into a searchable store. For Scorpion Arabia, we helped buyers evaluate specialist infrastructure methods and request a technical proposal.",
    cta: {
      label: "Explore Our Work",
      kind: "scroll",
      href: "#dammam-work",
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
    heading: "Two requests for the same pump can need entirely different replies",
    intro:
      "Imagine a maintenance buyer at a factory in Dammam’s Second Industrial City. She has the model from the pump nameplate and needs a replacement before a planned shutdown. A contractor viewing the same product page wants supply and installation for a new site. If both send “Please quote”, your team has to call back before either request reaches the right desk.",
    listIntro: "What the buyer knows versus what the website can do with it:",
    situations: [
      {
        step: "01",
        stage: "Model Reference Search",
        description:
          "What the buyer knows: The model is known, but the replacement code may have changed. What the website can do: Make model references searchable and offer a compatibility enquiry when the match is unclear.",
      },
      {
        step: "02",
        stage: "Item-Linked RFQ Details",
        description:
          "What the buyer knows: The buyer knows the quantity, destination and required date. What the website can do: Carry the selected item into the RFQ and ask for those three details.",
      },
      {
        step: "03",
        stage: "Supply vs. Installation",
        description:
          "What the buyer knows: The contractor needs installation as well as supply. What the website can do: Explain the installation scope and route the site requirement to estimating.",
      },
      {
        step: "04",
        stage: "Pre-File Technical Discussion",
        description:
          "What the buyer knows: The buyer has a drawing they can share only after speaking to someone. What the website can do: Let them describe the application and request a technical discussion before exchanging files.",
      },
    ],
    consequenceBody:
      "When an RFQ arrives without the part reference, quantity, destination or installation scope, inside sales and estimating spend time chasing basic details instead of pricing viable work. Giving buyers a way to specify what they need turns catalogue visits and search traffic into enquiries ready for quotation.",
    diagnosticQuestion:
      "Start with the last enquiry your sales team had to send back for more detail.",
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Build, Grow and Automate work together from catalogue search to a ready-to-price quotation.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "From a catalogue search to a quotation",
    supportingStatement:
      "We align your product pages, search targeting and RFQ routing so replacement-part buyers and site contractors reach the right desk with the details needed to quote.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Structure catalogues around specifications.",
        summary:
          "Show the model, application and approved specification together. Give the buyer a way to ask for a quote while that item is selected.",
        ctaLabel: "Explore Web Design & Development",
        href: "/saudi-arabia/eastern-province/web-design-services",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Match campaigns to buying intent.",
        summary:
          "Match content and ads to the requirement. A replacement-model search and a search for a maintenance contractor should lead to different pages.",
        ctaLabel: "Explore Google Ads Management",
        href: "/saudi-arabia/eastern-province/google-ads-management",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Route RFQs to the right desk.",
        summary:
          "Pass the item, quantity and required date to sales. Send site work to estimating. Record whether the request was ready to price or needed clarification.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automation",
      },
    ],
    matrixHeading: "From buyer intent to a ready-to-price RFQ",
    matrixIntro:
      "See how Build, Grow and Automate resolve common industrial catalogue and quotation bottlenecks together.",
    matrixRows: [
      {
        problem: "Model references change or buyers lack the exact code",
        whatChanges:
          "Searchable model references, equipment-family pages and a compatibility enquiry path when the match is unclear.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Both replacement parts and site work send “Please quote”",
        whatChanges:
          "Separate pages for parts and contracting, carrying the item, quantity and date to sales or site scope to estimating.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem:
          "Paid search attracts manual downloads or out-of-area requests",
        whatChanges:
          "Separate campaigns for parts, supply contracts and site services with negative keyword exclusions and coverage boundaries.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "RFQs arrive without item references or status tracking",
        whatChanges:
          "Catalogue-to-CRM integration so selected references, owners and quotation status stay visible from first request.",
        capabilities: ["Automate", "Build"],
      },
    ],
    closingLine:
      "One connected system linking your product catalogue, search campaigns and quotation desk — so enquiries arrive ready to price.",
    bridgeLine:
      "Here are the marketing and technology services we connect for industrial sales in Dammam.",
  },
  services: {
    anchorId: "dammam-services",
    eyebrow: "SERVICES AND CAPABILITIES",
    heading: "Marketing and technology services for industrial sales",
    supportingStatement:
      "We build product catalogues and contractor websites around how buyers specify work, reach them through search and social campaigns, and connect RFQ forms to your CRM.",
    items: [
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design & Development",
        problemAddressed:
          "Generic website forms lose the part number, site scope or standard product pricing path.",
        whenYouNeedIt:
          "You need a searchable product catalogue, contractor service pages or an ecommerce checkout for standard items at published prices.",
        whatWeDo:
          "We build product catalogues and contractor websites around how buyers specify work. A product page can carry the part number into a quote form. A service page can explain what a site visit covers. Where you sell standard items at published prices, we can also build an ecommerce checkout.",
        whatItShouldImprove:
          "Part-number capture on RFQs, clarity on site-visit scope and self-serve orders for standard items.",
        ctaLabel: "Explore Web Design & Development",
        href: "/saudi-arabia/eastern-province/web-design-services",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "Your catalogue uses manufacturer codes while buyers search by equipment type, application or Arabic trade terms.",
        whenYouNeedIt:
          "Buyers start without an exact part reference and need to find the right product family or service page.",
        whatWeDo:
          "Your catalogue may use a manufacturer’s code while buyers search by equipment type, application or an Arabic trade term. We organise product families and service pages around those routes so a buyer can find the relevant item even when they start without its exact reference.",
        whatItShouldImprove:
          "Organic discovery across equipment types, applications and bilingual trade searches.",
        ctaLabel: "Explore SEO Services",
        href: "/saudi-arabia/eastern-province/seo-services",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed:
          "Broad search campaigns pull in manual downloads, job applications or requests outside your service coverage.",
        whenYouNeedIt:
          "You want separate campaigns for parts, supply contracts and site services measured against enquiries the quotation desk can fulfil.",
        whatWeDo:
          "We separate campaigns for parts, supply contracts and site services where the buying intent differs. We review searches that bring manual downloads, job applications or requests outside your coverage. Feedback from the quotation desk helps identify which spend brings work you can fulfil.",
        whatItShouldImprove:
          "Search-term relevance, accepted RFQ volume and cost per viable quotation.",
        ctaLabel: "Explore Google Ads Management",
        href: "/saudi-arabia/eastern-province/google-ads-management",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed:
          "Trade dealers and buyers need to see how a new product fits into an existing range.",
        whenYouNeedIt:
          "You are introducing a new industrial product or range to dealers and want measurable trade enquiries.",
        whatWeDo:
          "A short demonstration can show a dealer how a new product fits into a range they already sell. We can test product campaigns on Facebook and Instagram and link to the specifications or a trade enquiry page. Suitable dealer requests give you a commercial measure alongside video views.",
        whatItShouldImprove:
          "Dealer specification views and qualified trade enquiries alongside video engagement.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/saudi-arabia/dammam/meta-ads",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "Field technicians repeatedly record equipment details on site without structured asset references reaching the office.",
        whenYouNeedIt:
          "Technicians need to select an asset, record its reference and submit a service request so the office can plan the job.",
        whatWeDo:
          "If technicians repeatedly record equipment details on site, we can design a mobile app around that task. A technician could select the asset, record its reference and submit a service request. The useful test is whether the office receives enough information to plan the job.",
        whatItShouldImprove:
          "Field data completeness, asset reference accuracy and job-planning readiness.",
        ctaLabel: "Explore Mobile App Development",
        href: "/saudi-arabia/dammam/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "Parts requests and site surveys land in the same inbox without owners, status tracking or follow-up reminders.",
        whenYouNeedIt:
          "You want RFQ forms connected to your CRM so parts go to inside sales, site surveys go to a service coordinator and open quotes are tracked.",
        whatWeDo:
          "We can connect RFQ forms to your CRM where the systems support it. Parts requests can reach inside sales while site surveys go to a service coordinator. Owners, quotation status and reminders help your team spot requests still waiting for a price or a reply.",
        whatItShouldImprove:
          "Desk routing accuracy, quotation turnaround visibility and follow-up consistency.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt:
      "Not sure whether to start with a product family, search campaigns or RFQ routing? Share your website and priority product line, and we will tell you where we would look first.",
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "What counts as a useful enquiry depends on how your industrial buyers specify work.",
  },
  serviceShowcase: {
    id: "dammam-services",
    eyebrow: "CORE SERVICES",
    heading: "Built for industrial RFQs, not just clicks.",
    headingAccent: "industrial RFQs",
    description:
      "Seven core disciplines we connect for industrial suppliers and contractors in Dammam — from searchable product catalogues, ecommerce storefronts and mobile apps to equipment SEO, Google Ads, Meta Ads and CRM RFQ routing.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    cards: [
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Catalogues & RFQ Flows",
        title: "Website Development",
        description:
          "Product catalogues that carry part numbers into quote forms and contractor scope pages for industrial buyers.",
        image: webDesignImg,
        imageAlt:
          "Industrial product catalogue and contractor website design for Dammam",
        href: "/saudi-arabia/eastern-province/web-design-services",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "B2B & Standard Parts Stores",
        title: "Ecommerce Development",
        description:
          "Dedicated online ordering and ecommerce checkout for standard industrial parts, consumables and repeat B2B orders.",
        image: ecomImg,
        imageAlt: "Ecommerce store development for Dammam suppliers",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Field Apps",
        title: "Mobile App Development",
        description:
          "Custom mobile apps for field service teams, equipment tracking, dealer ordering and customer portals.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Dammam businesses",
        href: "/saudi-arabia/dammam/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Equipment & Bilingual SEO",
        title: "SEO Services",
        description:
          "Product families and service pages structured around equipment types, applications and Arabic trade terms.",
        image: seoImg,
        imageAlt: "Industrial SEO strategy for Dammam suppliers and contractors",
        href: "/saudi-arabia/eastern-province/seo-services",
        ctaLabel: "Explore SEO",
      },
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Parts, Contracts & Site Work",
        title: "Google Ads Management",
        description:
          "Separate campaigns for parts, supply contracts and site services, refined with feedback from the quotation desk.",
        image: googleAdsImg,
        imageAlt:
          "Google Ads campaign management for industrial lead generation",
        href: "/saudi-arabia/eastern-province/google-ads-management",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Retargeting",
        title: "Meta Ads Management",
        description:
          "Targeted Facebook and Instagram campaigns for industrial awareness, event promotion and lead retargeting.",
        image: metaAdsImg,
        imageAlt: "Meta Ads management for Dammam businesses",
        href: "/saudi-arabia/dammam/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM & Quotation Routing",
        title: "Business Automation",
        description:
          "RFQ integration that routes parts to inside sales and site surveys to service coordinators with status reminders.",
        image: automationImg,
        imageAlt: "CRM RFQ routing and quotation workflow automation",
        href: "/services/automation",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "INDUSTRIES AND BUSINESS TYPES",
    heading: "What counts as a useful enquiry for your business?",
    supportingStatement:
      "These industry examples illustrate capability fit across industrial sectors in Dammam. The named case studies below establish the work Bixeltek has delivered.",
    rows: [
      {
        id: "industrial-distributors",
        sector: "Industrial distributors and stockists",
        challenge:
          "A purchasing officer may have a part number, quantity and deadline. A substitute may need engineering approval.",
        approach:
          "Make the range searchable by reference. Give buyers a separate way to ask about an acceptable alternative.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "fabricators-equipment",
        sector: "Fabricators and equipment suppliers",
        challenge:
          "A buyer pricing custom work needs to know which materials, dimensions or applications your team can assess.",
        approach:
          "Publish approved capability ranges and project examples. Invite a technical enquiry for jobs that need engineering input.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "maintenance-contractors",
        sector: "Maintenance and site contractors",
        challenge:
          "A facilities team wants to know whether you cover its site, service the equipment and handle planned work.",
        approach:
          "Build pages around those boundaries. Let buyers specify the site, equipment and intended maintenance window.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
      {
        id: "logistics-warehousing",
        sector: "Logistics and warehousing providers",
        challenge:
          "A manufacturer comparing providers may need storage, regular collections or a one-off shipment.",
        approach:
          "Separate transport quotes from warehousing enquiries. Ask for the goods, route or storage requirement relevant to each service.",
        evidenceLabel: "Capability fit",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "Across Dammam’s industrial cities and Eastern Province supply chains, separating stock enquiries from engineered or site work helps your team quote faster.",
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Before recommending a full catalogue build, we start at the quotation desk.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "We start at the quotation desk",
    supportingStatement:
      "We compare recent requests, follow the buyer’s route and test a sample RFQ before expanding the scope.",
    stages: [
      {
        number: "01",
        title: "Compare recent requests",
        whatHappens:
          "One enquiry you quoted immediately and one that needed several calls.",
        whatToExpect: "Decides which details make a request ready for pricing.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Follow the buyer’s route",
        whatHappens:
          "The search or referral, product page, form and destination inbox.",
        whatToExpect:
          "Decides whether the gap starts in targeting, catalogue data or routing.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Scope the first change",
        whatHappens:
          "One priority product family or service line, the available information and the person who approves it.",
        whatToExpect:
          "Decides what to publish and which systems need to connect.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Test a sample RFQ",
        whatHappens:
          "Check that the item reference, quantity and delivery requirement reach the owner.",
        whatToExpect:
          "Confirms whether sales can act without asking the buyer to start again.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Review with sales",
        whatHappens:
          "Compare requests received, accepted for pricing, quoted and won.",
        whatToExpect:
          "Decides which pages or campaigns deserve further investment.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Here are two projects you can inspect: a searchable hardware catalogue and a technical proposal site.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "A catalogue for product buyers. A proposal route for contractors.",
    supportingStatement:
      "Inspect how we organised more than 2,000 hardware products for comparison and connected technical infrastructure methods with proposal requests.",
    caseStudies: [
      {
        id: "oma-computer-systems",
        title:
          "OMA Computer Systems: making a large hardware range searchable",
        client: "OMA Computer Systems",
        locationLabel: "UAE · Ecommerce & Catalogue",
        isLocalCity: false,
        headlineMetric: "2,000+",
        headlineMetricLabel: "Products uploaded and searchable at launch",
        secondaryMetrics: [
          { value: "Filtered", label: "By category and attributes" },
          { value: "Comparison", label: "Quick views & shortlist tools" },
        ],
        challenge:
          "OMA Computer Systems in the UAE needed an online store where customers could compare a broad range of hardware.",
        whatChanged:
          "We built a WooCommerce store, organised products by category and added attribute filters, quick views and product comparison.",
        measuredOutcome:
          "More than 2,000 products were uploaded at launch. Buyers could narrow the range by specification and compare shortlisted items before ordering.",
        whyItMatters:
          "When buyers can filter a large catalogue by specification and compare shortlisted items, they reach a purchasing decision without back-and-forth calls.",
        ctaLabel: "Read the OMA Computer Systems Case Study",
        href: "/case-studies/oma-computers-ecommerce-website-case-study",
        image: processWebImg,
        imageAlt:
          "OMA computer catalogue with model comparison and product filters",
      },
      {
        id: "scorpion-arabia",
        title:
          "Scorpion Arabia: helping buyers request a technical proposal",
        client: "Scorpion Arabia",
        locationLabel: "Infrastructure & B2B",
        isLocalCity: false,
        headlineMetric: "More",
        headlineMetricLabel:
          "Client-reported conversions and form submissions",
        secondaryMetrics: [
          { value: "By Application", label: "Methods linked to equipment" },
          { value: "Integrated", label: "Proposal request beside specs" },
        ],
        challenge:
          "Buyers considering trenchless infrastructure work needed to understand which methods were relevant to a project.",
        whatChanged:
          "We built specialist service pages connecting methods with applications, equipment and project examples. We placed technical proposal requests beside the supporting information.",
        measuredOutcome:
          "Scorpion Arabia reported more conversions and form submissions after the rebuild. The site gives buyers a route from evaluating a method to discussing a specific job.",
        whyItMatters:
          "Placing technical proposal requests beside application and equipment details helps contractors move from evaluation to an actionable job discussion.",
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
      "When a campaign brings enquiries your team can’t quote, the gap is usually between targeting, catalogue data and routing.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "When a campaign brings enquiries your team can’t quote",
    supportingStatement:
      "Here is what your quotation desk sees when marketing and sales are misaligned, and what we can change:",
    points: [
      {
        lead: "People ask for repairs on equipment you only supply.",
        body: "Review the searches and ad wording. Make the supply scope clear before the buyer calls.",
      },
      {
        lead: "Suitable buyers ask for a price without identifying the item.",
        body: "Change the catalogue and form together so the selected reference reaches sales automatically.",
      },
      {
        lead: "A project enquiry is handled as a counter sale.",
        body: "Adjust the enquiry options and routing so the estimator gets the site requirement.",
      },
      {
        lead: "One campaign produces fewer forms but more viable quotations.",
        body: "Review spend alongside quotes issued before reallocating the budget.",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
  },
  insights: {
    eyebrow: "DAMMAM B2B INSIGHTS",
    heading: "Latest Insights & Updates for Dammam",
    description:
      "Practical guides on industrial B2B catalogues, procurement SEO, Google Ads, and RFQ automation for Dammam suppliers and contractors.",
    ctaLabel: "View All Articles",
    ctaHref: "/blog",
    items: [
      {
        title: "Structuring 2,000+ Industrial SKUs for Faster B2B Quotations in Dammam",
        excerpt:
          "How searchable part catalogues, clear spec sheets, and structured RFQ forms help Dammam suppliers turn technical searches into quotable enquiries.",
        date: "Dec 12, 2026",
        readTime: "6 min read",
        href: "/saudi-arabia/eastern-province/web-design-services",
        image: dammamCityImg,
        imageAlt: "Dammam industrial B2B catalogue and web architecture",
      },
      {
        title: "Capturing Procurement & Contractor Search Demand Across Dammam",
        excerpt:
          "Why bilingual Arabic-English product pages and manufacturer part-number SEO bring qualified industrial buyers straight to your sales team.",
        date: "Dec 05, 2026",
        readTime: "5 min read",
        href: "/saudi-arabia/eastern-province/seo-services",
        image: seoImg,
        imageAlt: "Industrial SEO and search visibility in Dammam",
      },
      {
        title: "Google Ads for Industrial Equipment & Supply Chains in Eastern Province",
        excerpt:
          "Separating spare-part buyers from turnkey project tenders so your ad budget funds high-margin B2B enquiries rather than dead-end clicks.",
        date: "Nov 28, 2026",
        readTime: "7 min read",
        href: "/saudi-arabia/eastern-province/google-ads-management",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance for industrial suppliers",
      },
      {
        title: "Qualifying & Routing Technical RFQs via CRM and WhatsApp",
        excerpt:
          "Automating part-number capture, quantity checks, and instant routing to the right engineer or sales rep before buyers move to a competitor.",
        date: "Nov 19, 2026",
        readTime: "6 min read",
        href: "/services/automation",
        image: automationImg,
        imageAlt: "Automated RFQ routing and CRM workflows in Dammam",
      },
    ],
  },
  thinking: {
    eyebrow: "COMPANY PHILOSOPHY",
    heading: "Ask only for details someone will use",
    paragraphs: [
      "An order for ten identical units and a request for a site survey deserve different forms. For the first, a product reference and delivery details may be enough. For the second, a service coordinator needs to understand the job. We want every question on your website to help someone identify the product, assess the work or give the buyer a useful reply.",
    ],
    image: saudiWebDesignImg,
    cta: {
      label: "Read Our Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "SERVING DAMMAM",
    heading: "Built for industrial suppliers and contractors serving Dammam",
    paragraphs: [
      "Whether you supply replacement parts to factories in Dammam’s industrial cities, fabricate equipment to specification, manage maintenance contracts or provide logistics and warehousing across the Eastern Province, your website needs to help buyers specify what they need before they send an RFQ.",
      "We connect searchable product catalogues, bilingual equipment and service SEO, segmented Google Ads and CRM routing so inside sales and estimating receive enquiries they can price without starting from scratch.",
    ],
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Here are the questions industrial teams in Dammam ask before investing in marketing.",
    image: dammamCityImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Before you invest in industrial marketing",
    items: [
      {
        question:
          "How should we choose a digital marketing agency in Dammam for industrial sales?",
        answer:
          "Give the agency a product family and an anonymised enquiry. Ask how a buyer would find the item, check its fit and request a quote. Then ask what your sales team would receive and how you would measure the requests it can price.",
      },
      {
        question:
          "Do we need to put our whole catalogue online before starting?",
        answer:
          "Start with one commercially important range with reliable product data. Agree how to handle model references, specifications and variants, then test the route to an order or RFQ. You can use that structure when the next product family is ready.",
      },
      {
        question: "Should we show prices or ask buyers to request a quote?",
        answer:
          "A published price and checkout can suit standard items with known delivery terms. Volume orders, configured equipment and installation may need a quote. Label the route at product level so buyers know what they can order and what your team needs to assess.",
      },
      {
        question:
          "What if buyers search in Arabic but use English model numbers?",
        answer:
          "Keep the manufacturer’s reference consistent. Use the terms customers use in each language and keep the specification easy to find. Agree who will review the technical terminology and answer enquiries in the language offered.",
      },
      {
        question: "Can campaigns focus on the sites we can serve?",
        answer:
          "Yes. Plan around delivery and service coverage, state the boundaries on the page and ask for the job destination where it matters. A purchasing officer searching from Dammam may be sourcing for a site elsewhere.",
      },
      {
        question: "How do we measure marketing when quotes take time to close?",
        answer:
          "Define an accepted RFQ with sales. Track accepted requests, quotes issued and orders won separately. Divide paid campaign spend by accepted RFQs to compare acquisition costs, then review wins after the quotes have had time to mature.",
      },
      {
        question: "What do you need to scope and price the project?",
        answer:
          "Bring one product family or service, your website, an anonymised RFQ and the system that receives it. Catalogue preparation, language review, development, media spend and CRM integration can then be scoped separately.",
      },
    ],
    cta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
  },
  finalCta: {
    eyebrow: "LET'S TALK",
    heading: "Which enquiries should reach your quotation desk?",
    body: "Share your website and choose the service you’d like to discuss. For our first conversation, pick one product line or contract type you want more enquiries for. Tell us what your estimator needs to know before giving a price.",
    primaryCta: {
      label: "Discuss Your Marketing Project",
      kind: "link",
      href: "/contact-us",
    },
  },
};
