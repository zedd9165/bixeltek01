import type { CityPageData } from "@/types/cityPage";
import puneHeroImg from "@/assets/pune-city-hero.jpg";
import puneThinkingImg from "@/assets/why-choose-bixeltek-for-growth-audit.webp";

import tumblewashLogo from "@/assets/TumbleWash-Logo.webp";
import daddysharkLogo from "@/assets/daddyshark logo-01.png";
import revitaLogo from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import markhamLogo from "@/assets/Logo-300x79.png.webp";
import durratLogo from "@/assets/durrat_logo.png";
import omaLogo from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";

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

export const puneCityData: CityPageData = {
  slug: {
    country: "india",
    city: "pune",
  },
  countryName: "India",
  cityName: "Pune",
  visualProfile: {
    heroDiagnosticTitle: "B2B Buyer & Brief Diagnostic",
    heroDiagnosticSubtitle: "Where technical enquiries stall before sales",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Pune for B2B Companies | Bixeltek",
    description:
      "Bixeltek helps Pune IT and engineering firms win project enquiries with service websites, SEO, Google Ads and CRM follow-up. Discuss your next brief.",
    canonicalUrl: "https://bixeltek.com/pune",
    breadcrumbLabel: "Pune",
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · PUNE",
    h1: "Digital Marketing for IT Companies and Engineering Firms in Pune",
    supportingStatement:
      "Your strongest salesperson can explain why a project is a good fit. Your website should give a buyer enough evidence to start that conversation.",
    body: "If you're choosing a digital marketing agency in Pune for a business that sells expertise, bring us a brief you'd like to win more often. We build service pages around the problem your buyer needs solved, use search and advertising to reach people looking for that work, and give your team the context to prepare for a demo or project discussion.",
    primaryCta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    secondaryCta: {
      label: "Explore our services",
      kind: "scroll",
      href: "#pune-services",
    },
    recognitionLines: [
      "Typical briefs include a software demo, a process redesign or training for a technical team.",
      "A service page that lists tools without showing the scope of a comparable project.",
      "Demo requests arriving on a calendar with no workflow or requirement context.",
    ],
    visualAlt:
      "Pune IT business skyline and modern urban corridor at twilight",
    backgroundImage: puneHeroImg,
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "Websites, campaigns and the systems behind them",
    body: "Our work includes a service website for InnovWayz, a course catalogue for Cloud Upskill and a website and Google Ads campaign for MF Printing International. See what each business needed and what we built.",
    cta: {
      label: "Explore our work",
      kind: "link",
      href: "/case-studies",
    },
    googlePartnerUrl: "https://www.google.com/partners/agency?id=2188074075",
    googlePartnerBadgeAlt: "Google Partner badge for Bixeltek",
    goodFirmsUrl: "https://www.goodfirms.co/company/bixeltek",
    goodFirmsBadgeAlt: "Digital Marketing Company on GoodFirms",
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
    heading: "The first person to find you may need to convince someone else",
    intro:
      "Imagine an operations manager shortlisting partners for a software migration. She finds your list of technologies, but her director wants to know what you would migrate, which systems would stay live and who would own the handover. A service page with the scope of a comparable project gives her something useful to forward.",
    listIntro: "What the buyer finds and what would help them proceed:",
    situations: [
      {
        step: "01",
        stage: "Technology lists without scope",
        description:
          "A software page lists tools and programming languages. Describe one project, its constraints and the part your team owned.",
      },
      {
        step: "02",
        stage: "Generic contact prompts",
        description:
          'Every engineering service ends in "Contact us". Invite a project discussion and ask which design or production problem needs attention.',
      },
      {
        step: "03",
        stage: "Unfocused product demos",
        description:
          "A product demo opens with a full feature tour. Let the prospect select the workflow they want to see.",
      },
      {
        step: "04",
        stage: "Mismatched training forms",
        description:
          "Corporate training buyers reach a student registration form. Give team managers a route to discuss group size, format and learning goals.",
      },
      {
        step: "05",
        stage: "Calendar bookings without context",
        description:
          "Sales gets a calendar invitation with no context. Carry the selected service, source and stated requirement into the meeting record.",
      },
    ],
    consequenceBody:
      "When a technical buyer cannot forward a clear scope or select the right next step, strong projects stall before they reach your sales team.",
    diagnosticQuestion:
      "If your website leaves the hardest scope questions to the first call, that is where we start.",
    cta: {
      label: "Discuss the briefs you want to win",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Connecting your service pages, campaigns and enquiry handover gives both the buyer and your sales team what they need.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "How we connect your expertise with the next sales conversation",
    supportingStatement:
      "We align what your service pages explain, how buyers find them and what arrives in your CRM before the first call.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Explain the work.",
        summary:
          "Build a service page around one buying decision, with the scope, evidence and next step in one place.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Reach the buyer.",
        summary:
          "Use SEO and campaigns to reach people looking for that service in the markets you can supply.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Prepare the handover.",
        summary:
          "Connect the enquiry to the service and person responsible. A demo request arrives with the buyer's question attached.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "How Build, Grow and Automate solve B2B bottlenecks",
    matrixIntro:
      "Select a common bottleneck to see how service pages, acquisition and CRM handover work together.",
    matrixRows: [
      {
        problem: "Service pages list tools without scope",
        whatChanges:
          "Dedicated service pages with comparable project scope, constraints and a targeted brief form.",
        capabilities: ["Build", "Grow"],
      },
      {
        problem: "Paid search draws irrelevant enquiries",
        whatChanges:
          "Active-project keyword targeting, negative terms and matched landing pages.",
        capabilities: ["Grow", "Build"],
      },
      {
        problem: "Demo requests arrive without context",
        whatChanges:
          "Workflow-specific booking forms that pass the selected service and source into your CRM.",
        capabilities: ["Automate", "Build"],
      },
      {
        problem: "Training buyers hit student forms",
        whatChanges:
          "Separate discovery routes for individual learners and corporate training managers.",
        capabilities: ["Build", "Automate"],
      },
    ],
    closingLine:
      "One connected team working from a single plan, so your website, campaigns and sales handover reinforce each other.",
    bridgeLine:
      "Once we locate where buyers drop off, we deploy the exact capabilities needed to fix it.",
  },
  services: {
    anchorId: "pune-services",
    eyebrow: "SERVICES AND CAPABILITIES",
    heading: "Digital marketing and development services for Pune businesses",
    supportingStatement:
      "You may not need every capability at once. We start with the brief you want to win more often, then recommend the smallest combination of services that supports it.",
    items: [
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO for specialist services",
        problemAddressed:
          "Buyers searching for a specific technical project land on generic overview pages or find a competitor instead.",
        whenYouNeedIt:
          "You offer multiple specialist services from one broad page and need search structure that separates distinct buyer needs.",
        whatWeDo:
          "We group pages around the projects clients commission. Someone searching for cloud migration needs a different page from someone looking for ongoing support. Search structure and internal links help each buyer find the relevant scope.",
        whatItShouldImprove:
          "Organic visibility for specific project searches and clearer pathways from search to a scoped enquiry.",
        ctaLabel: "Explore SEO services",
        href: "/services/seo-services",
      },
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads for active project searches",
        problemAddressed:
          "Paid search budgets get spent on broad terms, recruitment queries or training searches instead of active project briefs.",
        whenYouNeedIt:
          "Buyers already search for a well-defined service and you want to test demand with dedicated landing pages.",
        whatWeDo:
          "We can target searches that indicate an active project and exclude recruitment or training terms where they are irrelevant. Each ad leads to a matching service page so you can compare the briefs generated by different searches.",
        whatItShouldImprove:
          "Qualified project briefs from paid search and clearer comparison across search intents.",
        ctaLabel: "Explore Google Ads",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads for visual offers and training programmes",
        problemAddressed:
          "Prospective learners or buyers want to see what a programme or visual offer looks like before booking.",
        whenYouNeedIt:
          "You run technical courses, workshops or visual B2B offers where a preview helps prospects take the next step.",
        whatWeDo:
          "A learner may want to see a sample class before choosing a course. We can test a lesson preview or instructor-led demonstration on Facebook and Instagram, then measure brochure requests, registrations or demo bookings.",
        whatItShouldImprove:
          "Brochure requests, course registrations and demo bookings from social campaigns.",
        ctaLabel: "Explore Meta Ads",
        href: "/services/meta-ads",
      },
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Website and ecommerce development",
        problemAddressed:
          "Your website looks current, but buyers cannot connect your service description to relevant work and a clear enquiry route.",
        whenYouNeedIt:
          "You need service pages that support project briefs, or you sell standard kits and training materials alongside bespoke work.",
        whatWeDo:
          "We build websites that connect a service description to relevant work and a project enquiry. If you sell standard kits or training materials, a store can handle the purchase while bespoke work goes to a separate brief form.",
        whatItShouldImprove:
          "Clearer service navigation, stronger project proof and separation between store orders and bespoke briefs.",
        ctaLabel: "Explore website development",
        href: "/services/web-design",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile application development",
        problemAddressed:
          "Field or service teams rely on disconnected tools or manual reporting when working on site.",
        whenYouNeedIt:
          "Technicians or field staff need a reliable mobile workflow connected directly to your core systems.",
        whatWeDo:
          "For a service team in the field, a useful app might let technicians capture job details and send a report from the site. We scope the app around that recurring task, its users and the system that receives the information.",
        whatItShouldImprove:
          "Consistent field reporting and cleaner data handoff to internal systems.",
        ctaLabel: "Explore mobile app development",
        href: "/services/custom-app-development/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "CRM and business automation",
        problemAddressed:
          "Demo requests and enquiries arrive without context, and sales cannot easily trace which ones became projects.",
        whenYouNeedIt:
          "Your team receives calendar bookings or form submissions with no service, source or use-case details attached.",
        whatWeDo:
          "We can connect forms and booking requests to your CRM, assign an owner and record the next action. Your team can open a demo request with the buyer's use case in view and later record whether it became a project.",
        whatItShouldImprove:
          "Sales readiness on first calls and visibility from enquiry to accepted opportunity.",
        ctaLabel: "Explore business automation",
        href: "/services/automation",
      },
    ],
    ctaPrompt:
      "Not sure which capability fits your current brief? Share the service page you send prospects today and we will show you where we would start.",
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "What a buyer needs to see before booking a meeting depends on your industry and how technical their decision is.",
  },
  serviceShowcase: {
    id: "pune-services-showcase",
    eyebrow: "CORE SERVICES",
    heading: "Built to win project briefs, not just clicks.",
    headingAccent: "win project briefs",
    description:
      "Seven core disciplines we connect for B2B, IT and engineering firms in Pune, from search, Meta Ads and service pages to ecommerce stores, mobile apps and CRM handover.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    cards: [
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Active Project Search",
        title: "Google Ads Management",
        description:
          "Target active project searches, exclude irrelevant terms and route each ad to a matching service page.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign strategy for active B2B project searches",
        href: "/services/google-ads",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Retargeting",
        title: "Meta Ads Management",
        description:
          "Reach decision-makers and retarget high-intent visitors across Facebook and Instagram with tracked lead flows.",
        image: metaAdsImg,
        imageAlt: "Meta Ads campaign strategy for Pune B2B and IT firms",
        href: "/services/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Specialist Service SEO",
        title: "SEO Services",
        description:
          "Group pages around the projects clients commission so each buyer finds the relevant scope.",
        image: seoImg,
        imageAlt: "SEO structure and search visibility for specialist services",
        href: "/services/seo-services",
        ctaLabel: "Explore SEO services",
      },
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Service & Corporate Websites",
        title: "Website Development",
        description:
          "Connect service descriptions to approved project work, technical proof and structured brief forms.",
        image: webDesignImg,
        imageAlt: "B2B service website development for Pune firms",
        href: "/services/web-design",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & B2B Stores",
        title: "Ecommerce Development",
        description:
          "Dedicated online storefronts and B2B ordering portals with clean catalogues, pricing tiers and checkout flows.",
        image: ecomImg,
        imageAlt: "Ecommerce store development for Pune businesses",
        href: "/services/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and cross-platform apps built for product teams, field engineers and customer portals.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for Pune IT and engineering firms",
        href: "/services/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM & Demo Handover",
        title: "CRM & Business Automation",
        description:
          "Connect forms and demo bookings to your CRM with the buyer's use case and owner assigned.",
        image: automationImg,
        imageAlt: "CRM workflow and business automation dashboard",
        href: "/services/automation",
        ctaLabel: "Explore business automation",
      },
    ],
  },
  industries: {
    eyebrow: "INDUSTRIES AND BUSINESS TYPES",
    heading: "What your buyer needs before arranging a meeting",
    supportingStatement:
      "Different B2B and technical buyers ask different questions before they commit to a call. Here is what each buyer looks for and how we structure your pages and campaigns around it.",
    rows: [
      {
        id: "it-services-consulting",
        sector: "IT services and consulting",
        challenge:
          "A delivery lead needs to understand your scope, system dependencies and handover responsibilities.",
        approach:
          "Build a service page with an approved project example and a brief form for the system or project in question.",
        evidenceLabel: "Buyer scenario",
        isCapabilityOnly: true,
      },
      {
        id: "b2b-software-saas",
        sector: "B2B software and SaaS",
        challenge:
          "An operations lead wants to see one workflow. An IT reviewer may ask which systems it depends on.",
        approach:
          "Show the workflow, link to verified integration details and offer a demo centred on that task.",
        evidenceLabel: "Buyer scenario",
        isCapabilityOnly: true,
      },
      {
        id: "engineering-design-industrial",
        sector: "Engineering design and industrial services",
        challenge:
          "An automotive supplier commissioning tooling design needs to know which stages you handle and what inputs you require.",
        approach:
          "Explain the design engagement, show shareable work and invite a scoping discussion before confidential drawings change hands.",
        evidenceLabel: "Buyer scenario",
        isCapabilityOnly: true,
      },
      {
        id: "technical-education-corporate-training",
        sector: "Technical education and corporate training",
        challenge:
          "Individual learners compare prerequisites and dates. Employers need to discuss a team's skill gap.",
        approach:
          "Separate course discovery and corporate training enquiries so each visitor can take a relevant next step.",
        evidenceLabel: "Buyer scenario",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "Pune brings together established IT clusters, engineering and automotive suppliers, and technical education providers. We structure your pages around the questions those buying committees ask.",
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Whatever your sector, we start from a real brief you want to win and trace what the buyer needs to see.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "From a recent brief to a defined scope of work",
    supportingStatement:
      "We start by reviewing a real brief you wanted to win, then agree on the smallest scope that improves how buyers find and enquire about that work.",
    stages: [
      {
        number: "01",
        title: "Start with a brief",
        whatHappens:
          "We look at a recent project you wanted to win and the questions raised before the first meeting.",
        whatToExpect: "Which buyer and service to prioritise.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Review the evidence",
        whatHappens:
          "We inspect what a buyer sees in search, on the service page and in the project example.",
        whatToExpect: "Which questions the website still leaves to sales.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the scope",
        whatHappens:
          "We identify the page, campaign or enquiry workflow that needs work first.",
        whatToExpect: "What to build and what input your team will supply.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Connect and test",
        whatHappens:
          "We connect and test the agreed page, CTA, form, confirmation and destination inbox or CRM.",
        whatToExpect:
          "Whether a real enquiry reaches the intended owner with context.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Learn from sales",
        whatHappens:
          "We review which meetings were held and which enquiries produced a usable brief.",
        whatToExpect: "Which message or channel deserves another test.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "Here are three projects that show different routes from research to an enquiry.",
  },
  proof: {
    eyebrow: "PROOF AND CASE STUDIES",
    heading: "Bixeltek projects you can examine",
    supportingStatement:
      "These projects show three different routes from research to an enquiry. Choose the one closest to how your customers buy.",
    caseStudies: [
      {
        id: "innovwayz",
        title: "InnovWayz: a service website a prospective client can navigate",
        client: "InnovWayz",
        locationLabel: "Verified Bixeltek project (not Pune)",
        isLocalCity: false,
        headlineMetric: "Service UI",
        headlineMetricLabel: "Reusable service layouts & enquiry routing",
        secondaryMetrics: [
          { value: "Indexation", label: "Verified service page indexation" },
        ],
        challenge:
          "InnovWayz needed service pages it could maintain as its offer evolved.",
        whatChanged:
          "We rebuilt the enterprise website, created reusable service layouts and connected enquiry forms to email.",
        measuredOutcome:
          "Visitors can navigate from a specific service to a working enquiry route. We also verified indexation of a previously affected service page.",
        whyItMatters:
          "If you sell multiple specialist services, clear layouts and reliable routing help buyers move from a service overview to a direct enquiry.",
        ctaLabel: "Read the InnovWayz case study",
        href: "/case-studies/innovwayz-website-case-study",
        image: processWebImg,
        imageAlt: "InnovWayz enterprise service website rebuild",
      },
      {
        id: "cloud-upskill",
        title: "Cloud Upskill: from choosing a course to requesting a demo",
        client: "Cloud Upskill",
        locationLabel: "Verified Bixeltek project (not Pune)",
        isLocalCity: false,
        headlineMetric: "Course UX",
        headlineMetricLabel: "Grouped technical training catalogue",
        secondaryMetrics: [
          { value: "Context", label: "Area of interest captured in form" },
        ],
        challenge:
          "Cloud Upskill needed learners to find their way through a broad technical training catalogue.",
        whatChanged:
          "We grouped related courses and built course pages with learning outcomes and enquiry options.",
        measuredOutcome:
          "A learner can move from a course to a brochure or demo request. The form captures the area of interest so the team knows which course to discuss.",
        whyItMatters:
          "When buyers compare technical courses or demos, capturing the area of interest prepares your team for the first conversation.",
        ctaLabel: "Read the Cloud Upskill case study",
        href: "/case-studies/cloud-upskill-wordpress-website-case-study",
        image: webDesignImg,
        imageAlt:
          "Cloud Upskill course page with a brochure download and demo booking option",
      },
      {
        id: "mf-printing-international",
        title: "MF Printing International: a destination for paid search",
        client: "MF Printing International",
        locationLabel: "Verified Bixeltek project (not Pune)",
        isLocalCity: false,
        headlineMetric: "2-3 days",
        headlineMetricLabel: "Client-reported initial enquiries via Google Ads",
        secondaryMetrics: [
          { value: "Custom Site", label: "Dedicated landing destination" },
        ],
        challenge:
          "MF Printing International needed a dedicated website for customers to find.",
        whatChanged:
          "We built a custom site and directed Google Ads traffic to it.",
        measuredOutcome:
          "The client reported that customers began coming through Google Ads within the first two to three days. The example shows how the website and campaign worked together.",
        whyItMatters:
          "When paid search directs buyers to a dedicated site built for that offer, campaigns can generate enquiries quickly.",
        ctaLabel: "Read the MF Printing International case study",
        href: "/case-studies/mf-printing-international-website-google-ads-case-study",
        image: googleAdsImg,
        imageAlt: "MF Printing International custom website and Google Ads campaign",
      },
    ],
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "One team can work across the page, the campaign and the enquiry handover so each step supports the next.",
  },
  whyBixeltek: {
    eyebrow: "WHY BIXELTEK",
    heading: "One team can work on both sides of the demo request",
    supportingStatement:
      "Instead of splitting your website, campaigns and CRM handover across separate vendors, we connect all four links in the chain.",
    points: [
      {
        lead: "Search terms and service pages.",
        body: "A buyer researching integration work lands on the relevant service and can see what it includes.",
      },
      {
        lead: "Project evidence and the invitation to meet.",
        body: "The person forwarding your page can point colleagues to the part your team delivered.",
      },
      {
        lead: "Forms and the first conversation.",
        body: "Sales can prepare around the requested workflow or project scope.",
      },
      {
        lead: "Campaign review and sales feedback.",
        body: "A demo that produced a real brief gives you a more useful signal than a calendar booking alone.",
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
    heading: "Give buyers something they can use in their next meeting",
    paragraphs: [
      "We want your marketing to be useful even when you aren't in the room. A project example with a clear scope gives a technical lead something to assess, a manager something to share and your salesperson a place to pick up the conversation.",
    ],
    image: puneThinkingImg,
    cta: {
      label: "About Bixeltek",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "SERVING PUNE AND BEYOND",
    heading: "Built for Pune's IT, engineering and technical education businesses.",
    paragraphs: [
      "Pune businesses often sell expertise to buying committees across India and international markets. Whether you are an IT services consultancy, a B2B SaaS provider, an engineering design firm or a technical training institute, your website and campaigns need to give technical leads and decision-makers clear evidence before they book a meeting.",
      "We work remotely from our headquarters in Hyderabad with teams in Pune and across India, Canada, the US and Saudi Arabia, structuring your service pages, acquisition and CRM handover around the markets your sales and delivery teams can support.",
    ],
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
    bridgeLine:
      "If you are comparing partners for B2B work in Pune, these are the questions we help teams answer.",
    image: puneHeroImg,
  },
  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions about marketing a specialist business",
    items: [
      {
        question:
          "How should we choose a digital marketing agency in Pune for B2B work?",
        answer:
          "Give each agency the same service and a sample brief. Ask what a buyer would search for, which page they would land on, what evidence they would see and how sales would recognise a suitable opportunity. That gives you a practical way to compare proposals.",
      },
      {
        question:
          "Our company is in Pune, but our buyers are elsewhere. Where should campaigns run?",
        answer:
          "Start with the markets your sales and delivery teams can support. If a Pune software company sells to manufacturers across India, the campaign can target those buyers and lead to an industry-specific service page. The location of your office alone tells you little about where demand comes from.",
      },
      {
        question: "Do we need a separate page for every technology we use?",
        answer:
          "Build a separate page when the buyer has a distinct need. A migration project and an ongoing support contract can involve the same software but have different scopes, proof requirements and next steps. Those differences give each page a purpose.",
      },
      {
        question: "Should we start with SEO or Google Ads?",
        answer:
          "If buyers already search for a well-defined service and you have a useful page for it, Google Ads can test demand. If your team sells several services from one broad page, clearer service content and search structure may be the better first investment.",
      },
      {
        question: "How do we measure a demo campaign with a long sales cycle?",
        answer:
          "Record requests, demos held and opportunities accepted by sales as separate stages. Compare groups of enquiries old enough to have reached the same stage. A campaign that books meetings may look different once your team records which meetings produced a brief.",
      },
      {
        question: "Can you work with our existing website and CRM?",
        answer:
          "We can review how your current site collects information and what your CRM can receive. The first change might be as small as passing the requested service and source into the existing record. Integration scope depends on the platforms and access available.",
      },
      {
        question: "Could a course provider use the same approach?",
        answer:
          "Yes. An individual learner may need dates and prerequisites, while a company arranging training needs group size, delivery format and team goals. Give each visitor a clear route to the person who can answer.",
      },
      {
        question: "What do you need to scope and price the work?",
        answer:
          "Share one priority offer, the markets you sell into, your website and the tools your team uses after an enquiry. Ask for the proposed development work, ongoing marketing activity and media spend to be set out separately so you can compare costs.",
      },
    ],
    cta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
  },
  finalCta: {
    eyebrow: "NEXT STEP",
    heading: "Which project would you like to win more often?",
    body: "Send the service page you currently share with prospects and a short description of the work you want. An anonymised brief is enough. We can use it to discuss what buyers need to see before they contact you. Prefer to call? +91 9100032301.",
    primaryCta: {
      label: "Discuss your project",
      kind: "link",
      href: "/contact-us",
    },
  },
};
