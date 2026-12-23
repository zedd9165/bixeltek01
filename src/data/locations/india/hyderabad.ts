import type { CityPageData } from "@/types/cityPage";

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

export const hyderabadCityData: CityPageData = {
  slug: {
    country: "india",
    city: "hyderabad",
  },
  countryName: "India",
  cityName: "Hyderabad",
  visualProfile: {
    heroDiagnosticTitle: "Customer Journey Diagnostic",
    heroDiagnosticSubtitle: "Where enquiries stall between click and customer",
    accentTone: "violet",
  },
  seo: {
    title: "Digital Marketing Agency in Hyderabad | Bixeltek",
    description:
      "Bixeltek is a digital marketing agency in Hyderabad. One team for web development, Google Ads, Meta Ads, SEO and automation, built to win you enquiries.",
    canonicalUrl: "https://bixeltek.com/hyderabad",
    breadcrumbLabel: "Hyderabad",
    organizationAddress: {
      streetAddress:
        "3rd Floor, Nahid Plaza, beside AR Banquet, Salar Jung Colony, Toli Chowki",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500008",
      addressCountry: "IN",
    },
  },
  hero: {
    eyebrow: "BUILD · GROW · AUTOMATE · HYDERABAD, INDIA",
    h1: "We Solve the Digital Problems Standing Between Your Business and Its Next Stage of Growth.",
    supportingStatement:
      "Your marketing might be bringing in traffic, your website might be collecting enquiries and your systems might be handling the work. If they were never built to work together, opportunities fall through the gaps between them.",
    body: "We are a digital marketing agency in Hyderabad with the engineering to go beyond campaigns. We look at where your customer journey breaks: the campaign, the website, the tracking or what happens after an enquiry arrives. Then we bring together the right mix of web development, Google Ads, Meta Ads, SEO, ecommerce and automation to help turn your investment into customers you can count.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
    secondaryCta: {
      label: "Explore Our Capabilities",
      kind: "scroll",
      href: "#hyderabad-services",
    },
    recognitionLines: [
      "Spending on ads without enough qualified enquiries?",
      "A website that gets visits but not enquiries?",
      "Results you can't trace to customers?",
    ],
    visualAlt:
      "Bixeltek team reviewing a website and campaign performance dashboard",
    backgroundImage: "/hyd-hero.png",
  },
  trustStrip: {
    eyebrow: "WHAT YOU CAN VERIFY",
    heading: "A Google Partner agency, working from Hyderabad.",
    body: "We are a Google Partner agency based in Hyderabad, and work with businesses across India, Canada, the US and Saudi Arabia. Explore the work we have delivered across healthcare, local services and ecommerce.",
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
    eyebrow: "THE GAP MOST BUSINESSES DON'T SEE",
    heading: "More traffic won't fix a website that fails to convert.",
    intro:
      "You may already be investing in digital. Your ads are running, your website is live and your social channels are active. But can you draw a straight line between the money you put in and the customers you win? The issue is not always how many people visit your website. It is often what happens after they arrive.",
    listIntro: "Here are the situations we regularly help businesses work through:",
    situations: [
      {
        step: "01",
        stage: "Ad & Promise",
        description:
          "Your ads send paid traffic to a page that does not match what you promised. You pay for every click, but the enquiry never comes.",
      },
      {
        step: "02",
        stage: "Website & Mobile UX",
        description:
          "Your website may look impressive, but it still makes it difficult for customers to take the next step, especially on a phone.",
      },
      {
        step: "03",
        stage: "Conversion Tracking",
        description:
          "Your calls and form submissions are not tracked properly, so you cannot see which activity brings in customers. Your campaigns end up being optimised for clicks instead.",
      },
      {
        step: "04",
        stage: "Lead Follow-Up",
        description:
          "Your enquiries arrive, but your team does not follow up while the customer is still interested. By the time someone responds, the opportunity may already be slipping away.",
      },
      {
        step: "05",
        stage: "Disconnected Vendors",
        description:
          "Your website, marketing and operations are handled by different vendors, and no one owns the journey between them. Your marketing team is left working around a website that cannot support the campaigns you are running.",
      },
    ],
    consequenceBody:
      "That is why increasing your budget rarely fixes the problem. When your customer journey is broken, more spend can mean more wasted clicks, unanswered enquiries and a higher cost for every customer you win. Before we recommend increasing your advertising spend, we find out whether the issue is your campaign, your landing page or what happens after someone submits an enquiry.",
    diagnosticQuestion:
      "If you cannot tell where the journey is breaking, that is where we start.",
    cta: {
      label: "Talk Through Your Growth Challenges",
      kind: "modal",
    },
    bridgeLine:
      "These problems can happen at different points in your customer journey. We look at the whole journey, not just one channel, to find the right fix.",
  },
  approach: {
    eyebrow: "THE BIXELTEK APPROACH",
    heading: "Your growth problems rarely sit in one place. Your solution shouldn't either.",
    supportingStatement:
      "We find where your customer journey breaks first, then connect Build, Grow and Automate in one unified plan.",
    pillars: [
      {
        id: "build",
        label: "BUILD",
        title: "Fix what customers interact with.",
        summary:
          "Websites, stores and landing pages engineered to earn trust and convert visitors into enquiries.",
        ctaLabel: "Explore Build",
        href: "/services/build",
      },
      {
        id: "grow",
        label: "GROW",
        title: "Bring the right demand & measure return.",
        summary:
          "Google Ads, Meta Ads and SEO tied directly to calls, enquiries and orders — never vanity clicks.",
        ctaLabel: "Explore Grow",
        href: "/services/grow",
      },
      {
        id: "automate",
        label: "AUTOMATE",
        title: "Connect what happens after the click.",
        summary:
          "CRM routing, automated follow-up and live attribution so opportunities never slip through the cracks.",
        ctaLabel: "Explore Automate",
        href: "/services/automate",
      },
    ],
    matrixHeading: "One problem, several fixes",
    matrixIntro: "Select a common bottleneck to see how Build, Grow and Automate solve it together.",
    matrixRows: [
      {
        problem: "Not enough qualified enquiries",
        whatChanges:
          "Intent-driven ads, matched landing pages, call tracking and instant lead follow-up.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "Store traffic without orders",
        whatChanges:
          "Product-page and checkout optimization, profitable product ads and synced order systems.",
        capabilities: ["Build", "Grow", "Automate"],
      },
      {
        problem: "No visibility into what works",
        whatChanges:
          "Call, form and revenue attribution connecting campaigns directly to business outcomes.",
        capabilities: ["Grow", "Automate"],
      },
      {
        problem: "Manual work done by hand",
        whatChanges:
          "Connected CRM tools, automated reminders and live reporting without spreadsheets.",
        capabilities: ["Automate", "Build"],
      },
    ],
    closingLine:
      "One connected team working from a single plan — so nothing gets stuck between separate vendors.",
    bridgeLine:
      "Once we locate the bottleneck, we deploy the exact capabilities needed to fix it.",
  },
  services: {
    anchorId: "hyderabad-services",
    eyebrow: "CAPABILITIES",
    heading: "The capabilities we bring together to solve your problems.",
    supportingStatement:
      "You probably do not need all eight. We start by finding where your customer journey is leaking, then recommend the smallest combination of capabilities that addresses it.",
    items: [
      {
        id: "google-ads",
        pillar: "GROW",
        name: "Google Ads Management",
        problemAddressed:
          "People in Hyderabad, or wherever your customers are, are searching for what you sell and finding someone else.",
        whenYouNeedIt:
          "You need enquiries soon, your market has active search demand, or you are already spending on ads but cannot see what that spend brings back.",
        whatWeDo:
          "We build campaigns around searches that signal real intent, such as a service plus \"near me\", and send people to landing pages built for those searches. We connect call and form tracking so you can see which campaigns generate enquiries.",
        whatItShouldImprove:
          "Qualified calls and form enquiries, clearer cost per enquiry and fewer wasted clicks.",
        ctaLabel: "Explore Google Ads Management",
        href: "/services/google-ads",
      },
      {
        id: "meta-ads",
        pillar: "GROW",
        name: "Meta Ads Management",
        problemAddressed:
          "Nobody is searching for what you sell yet, or not enough people know you exist.",
        whenYouNeedIt:
          "You are launching a brand, product or offer, or you run an ecommerce catalogue and need to create demand among the right audience.",
        whatWeDo:
          "We plan your audience, creative and landing experience together. When someone clicks through from Instagram or Facebook, the page they reach continues the same message and gives them a clear next step.",
        whatItShouldImprove:
          "Demand generation, product discovery and enquiries or orders from social campaigns.",
        ctaLabel: "Explore Meta Ads Management",
        href: "/india/hyderabad/meta-ads",
      },
      {
        id: "seo-services",
        pillar: "GROW",
        name: "SEO Services",
        problemAddressed:
          "Customers who already want what you offer can't find you unless you pay for the click.",
        whenYouNeedIt:
          "You rely heavily on paid traffic, your website has technical issues or competitors appear for the searches your customers use. If you serve customers from a physical location, your Google Business Profile may also be underused.",
        whatWeDo:
          "We identify and fix the technical issues holding your website back, then build pages and content around the searches your customers make. For local businesses, we include local search and your Google Business Profile in the work.",
        whatItShouldImprove:
          "Organic search visibility, local search presence and enquiries that do not depend solely on ad spend.",
        ctaLabel: "Explore SEO Services",
        href: "/services/seo-services",
      },
      {
        id: "web-design",
        pillar: "BUILD",
        name: "Web Design and Development",
        problemAddressed:
          "The website looks fine, but the next step is hard to take, or it can't support the campaigns you are running.",
        whenYouNeedIt:
          "Your site is slow, difficult for your team to update or too limited to support effective landing pages. Or you need a new website built around your business.",
        whatWeDo:
          "We review the journey your visitors take, then design and build pages that explain your offer and make it easier to enquire. We choose WordPress, a headless CMS or custom code based on what your team needs to manage.",
        whatItShouldImprove:
          "Page clarity, mobile usability, campaign landing performance and enquiry conversion.",
        ctaLabel: "Explore Web Design and Development",
        href: "/services/web-design",
      },
      {
        id: "ecommerce-development",
        pillar: "BUILD",
        name: "Ecommerce Development",
        problemAddressed:
          "Visitors reach the store but orders don't follow, or the systems behind each order keep needing manual fixes.",
        whenYouNeedIt:
          "You see customers dropping off at checkout, your platform limits what you can sell or promote, or your catalogue, payment and stock systems do not connect.",
        whatWeDo:
          "We build and improve Shopify, WooCommerce and custom stores. That can include your catalogue, product pages, checkout, payment gateways and the integrations that move each order into fulfilment.",
        whatItShouldImprove:
          "Storefront usability, checkout completion and order-to-fulfilment reliability.",
        ctaLabel: "Explore Ecommerce Development",
        href: "/india/hyderabad/ecommerce-development",
      },
      {
        id: "mobile-app-development",
        pillar: "BUILD",
        name: "Mobile App Development",
        problemAddressed:
          "A customer experience or an internal process needs more than a website can give.",
        whenYouNeedIt:
          "Your customers need to use a service repeatedly, you need device features, your field team needs mobile access or a process has outgrown spreadsheets. If a well-built web app would do the job, we will tell you before recommending a mobile app.",
        whatWeDo:
          "We plan, design and build iOS and Android apps around the people who will use them, then connect your app to the systems your business relies on.",
        whatItShouldImprove:
          "Customer retention, field operations and workflows connected to your core systems.",
        ctaLabel: "Explore Mobile App Development",
        href: "/india/hyderabad/mobile-app-development",
      },
      {
        id: "business-automation",
        pillar: "AUTOMATE",
        name: "Business Automation",
        problemAddressed:
          "Enquiries and data move by hand between tools, and things get dropped.",
        whenYouNeedIt:
          "Your leads wait for follow-up, your team enters the same information more than once or you cannot see the current status of an enquiry.",
        whatWeDo:
          "We connect your forms, WhatsApp, CRM and internal tools so new enquiries can be routed, acknowledged and tracked. We can also build dashboards that show you where each enquiry stands.",
        whatItShouldImprove:
          "Faster response times, fewer dropped leads and less manual data entry.",
        ctaLabel: "Explore Business Automation",
        href: "/services/automate",
      },
      {
        id: "analytics-tracking",
        pillar: "AUTOMATE",
        name: "Analytics and Conversion Tracking",
        problemAddressed:
          "You can't tell which activity is producing customers.",
        whenYouNeedIt:
          "You are about to change your budget, have just redesigned your website or see reports full of clicks but very few enquiries.",
        whatWeDo:
          "We set up and check GA4, Google Tag Manager and conversion tracking around the actions that matter to you: calls, form submissions and orders. We report on the results in clear, practical terms.",
        whatItShouldImprove:
          "Attribution accuracy, clearer reporting and better-informed campaign decisions.",
        ctaLabel: "Explore Analytics and Tracking",
        href: "/services/analytics-tracking",
      },
    ],
    ctaPrompt:
      "Not sure which capability fits your situation? Tell us what is going wrong. We will explain where we would look first and what we would recommend.",
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
    bridgeLine:
      "Your business may face familiar challenges, but where those problems show up depends on your sector, customers and operations.",
  },
  serviceShowcase: {
    id: "hyderabad-services",
    eyebrow: "CORE SERVICES",
    heading: "Built to win enquiries, not just impressions.",
    headingAccent: "win enquiries",
    description:
      "Seven core disciplines our Hyderabad team connects under one roof — from high-intent search, Meta Ads and SEO to conversion-ready websites, ecommerce stores, mobile apps and CRM automation.",
    theme: "dark",
    columns: 4,
    pinDurationVh: 240,
    cta: { label: "Discuss What Fits Your Business", kind: "modal" },
    cards: [
      {
        id: "google-ads",
        tag: "GROW",
        meta: "Paid Search & Landing Pages",
        title: "Google Ads Management",
        description:
          "Intent-driven search campaigns paired with dedicated landing pages and call/form attribution.",
        image: googleAdsImg,
        imageAlt: "Google Ads campaign performance and search growth strategy",
        href: "/google-ads-agency-hyderabad",
        ctaLabel: "Explore Google Ads",
      },
      {
        id: "meta-ads",
        tag: "GROW",
        meta: "Paid Social & Creative Testing",
        title: "Meta Ads Management",
        description:
          "Full-funnel Facebook and Instagram campaigns with audience segmentation, creative testing and conversion tracking.",
        image: metaAdsImg,
        imageAlt: "Meta Ads campaign performance and paid social strategy in Hyderabad",
        href: "/india/hyderabad/meta-ads",
        ctaLabel: "Explore Meta Ads",
      },
      {
        id: "seo-services",
        tag: "GROW",
        meta: "Technical & Local Search",
        title: "SEO Services",
        description:
          "Technical fixes, local Google Business Profile optimisation and search-led pages built to compound.",
        image: seoImg,
        imageAlt: "SEO strategy and organic search visibility in Hyderabad",
        href: "/seo-agency-hyderabad",
        ctaLabel: "Explore SEO",
      },
      {
        id: "web-design",
        tag: "BUILD",
        meta: "Custom Code & CMS Websites",
        title: "Website Development",
        description:
          "Fast, conversion-focused corporate and service websites engineered to turn ad and search traffic into leads.",
        image: webDesignImg,
        imageAlt: "Modern website design and development for Hyderabad businesses",
        href: "/web-design-services-hyderabad",
        ctaLabel: "Explore Website Development",
      },
      {
        id: "ecommerce-development",
        tag: "BUILD",
        meta: "Shopify, WooCommerce & Custom Stores",
        title: "Ecommerce Development",
        description:
          "High-converting online stores with optimised product pages, checkout flows, payment gateways and inventory sync.",
        image: ecomImg,
        imageAlt: "Ecommerce store design and development for Hyderabad brands",
        href: "/india/hyderabad/ecommerce-development",
        ctaLabel: "Explore Ecommerce",
      },
      {
        id: "mobile-app-development",
        tag: "BUILD",
        meta: "iOS, Android & Cross-Platform",
        title: "Mobile App Development",
        description:
          "Custom iOS, Android and React Native / Flutter mobile applications built for customer retention and operational speed.",
        image: mobileAppImg,
        imageAlt: "Mobile app development for iOS and Android in Hyderabad",
        href: "/india/hyderabad/mobile-app-development",
        ctaLabel: "Explore Mobile Apps",
      },
      {
        id: "business-automation",
        tag: "AUTOMATE",
        meta: "CRM, WhatsApp & Attribution",
        title: "AI & CRM Automation",
        description:
          "Instant lead routing, WhatsApp follow-up and closed-loop reporting so enquiries never go cold.",
        image: automationImg,
        imageAlt: "Business workflow and CRM automation dashboard",
        href: "/services/automation",
        ctaLabel: "Explore Automation",
      },
    ],
  },
  industries: {
    eyebrow: "WHERE WE HAVE DONE THIS WORK",
    heading: "Your industry shapes where customers find you, choose you and decide to enquire.",
    supportingStatement:
      "A dental clinic, an ecommerce brand and a B2B firm do not win customers in the same way, so they do not lose them in the same way either. Here are the sectors where we have project evidence, along with the challenges we help address.",
    rows: [
      {
        id: "healthcare-dental",
        sector: "Healthcare and dental practices",
        challenge:
          "You need to reach patients searching for a specific treatment and help them take the next step towards a call or appointment, not simply attract more website visits.",
        approach:
          "We build search campaigns around treatments, create dedicated landing pages and use local search and call tracking so you can understand which treatments generate calls.",
        evidenceLabel: "Dental clinic case study (Canada)",
        evidenceHref: "/case-studies/digital-marketing-for-dentists-case-study",
      },
      {
        id: "local-services",
        sector: "Local service businesses",
        challenge:
          "You need enquiries from the service areas you can actually cover, without paying for clicks from people you cannot serve.",
        approach:
          "We use location-aware campaigns, negative keywords, mobile landing pages with short forms, call tracking and Google Business Profile optimisation.",
        evidenceLabel: "Eazy Bike Repairs (Hyderabad); TumbleWash (Gurgaon)",
        evidenceHref: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
      },
      {
        id: "ecommerce-retail",
        sector: "Ecommerce and retail brands",
        challenge:
          "You need to turn acquisition spend into profitable orders while making sure your store and checkout do not lose the customers you paid to attract.",
        approach:
          "We review your product pages and checkout, connect Google and Meta Ads to the products you want to sell profitably, and look at the tracking and order integrations behind each sale.",
        evidenceLabel: "Guerr Clothing (3X ROAS, per the case-study index)",
        evidenceHref: "/case-studies/guerr-clothing-case-study",
      },
      {
        id: "technology-b2b",
        sector: "Technology, B2B and professional services",
        challenge:
          "You need to explain a complex offer clearly, build buyer confidence and create a steady flow of qualified enquiries that do not go cold before your sales team follows up.",
        approach:
          "We can help you build a website that explains your offer, improve visibility for the problems your buyers search for and connect your CRM with follow-up automation.",
        evidenceLabel: "Capability fit only",
        isCapabilityOnly: true,
      },
    ],
    contextLine:
      "Hyderabad brings together technology businesses, healthcare and life sciences companies, startups and established local service providers. Your business is competing for attention in a market where customers have plenty of options.",
    cta: {
      label: "Discuss Your Sector",
      kind: "modal",
    },
    bridgeLine:
      "Whatever your sector, we start by understanding your business and finding where the customer journey needs attention.",
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: "We find what's holding your growth back before we recommend what to build.",
    supportingStatement:
      "Before we ask you to make a larger commitment, we explain what we found, why it matters and what we recommend doing first.",
    stages: [
      {
        number: "01",
        title: "Understand the business",
        whatHappens:
          "We start with your offer, your customers, how an enquiry becomes revenue, and what you have already tried and what happened.",
        whatToExpect:
          "A conversation about the commercial side of the business, not a sales pitch.",
        image: processTeamImg,
      },
      {
        number: "02",
        title: "Investigate the bottleneck",
        whatHappens:
          "We trace the journey from first click to closed enquiry: campaigns, landing pages, tracking, follow-up. The aim is to locate what is holding growth back, not to list everything that could be better.",
        whatToExpect:
          "A clear statement of the problem and the evidence for it.",
        image: processAuditImg,
      },
      {
        number: "03",
        title: "Agree the priorities",
        whatHappens:
          "We recommend what to fix first, what can wait and which capabilities it needs. If one focused fix is enough, we say so.",
        whatToExpect: "A defined scope with agreed deliverables.",
        image: processAnalyticsImg,
      },
      {
        number: "04",
        title: "Implement the solution",
        whatHappens:
          "We make the agreed changes across web, campaigns and systems, keeping them aligned so a fix in one place doesn't break another.",
        whatToExpect: "Regular updates on progress, in plain language.",
        image: processWebImg,
      },
      {
        number: "05",
        title: "Measure and improve",
        whatHappens:
          "We set up tracking so results can be tied to enquiries and sales, report what the data shows and choose the next improvement from evidence.",
        whatToExpect:
          "Reporting that explains what changed and why, not only a list of numbers.",
        image: processDashboardImg,
      },
    ],
    cta: {
      label: "Tell Us What You're Working Towards",
      kind: "modal",
    },
    bridgeLine: "Here is what that looks like when it has been done.",
  },
  proof: {
    eyebrow: "THE WORK MATTERS",
    heading: "The numbers should show it.",
    supportingStatement:
      "Here are three challenges we have worked on and the results recorded for those businesses. Explore each full case study to see what we changed and what we measured. These results show what happened in those projects; they are not a forecast or guarantee of what you will achieve.",
    caseStudies: [
      {
        id: "eazy-bike-repairs",
        title: "From a suspended ads account to 340+ calls in 30 days.",
        client: "Eazy Bike Repairs",
        locationLabel: "Hyderabad",
        isLocalCity: true,
        headlineMetric: "340+",
        headlineMetricLabel: "Phone calls in 30 days",
        secondaryMetrics: [
          { value: "19,500+", label: "Ad impressions" },
          { value: "2,370+", label: "Website visits" },
        ],
        challenge:
          "A well-known local business with a strong offline reputation had been let down by earlier agencies: wasted ad spend, poor-quality leads and a suspended Google Ads account.",
        whatChanged:
          "We restored the Google Ads account, rebuilt campaigns around high-intent searches such as doorstep bike servicing, tested ad copy and bidding on an ongoing basis, and put call and analytics tracking in place.",
        measuredOutcome:
          "340+ phone calls in 30 days, from 19,500+ ad impressions and 2,370+ website visits.",
        whyItMatters:
          "If your customers search online for a local service and then call you, this project shows how we can connect existing demand with better campaigns, landing pages and tracking.",
        ctaLabel: "Read the Eazy Bike Repairs case study",
        href: "/case-studies/google-ads-case-study-bike-repair-hyderabad",
        image: bikeRepairImg,
        imageAlt: "Eazy Bike Repairs Google Ads campaign results",
      },
      {
        id: "tumblewash",
        title: "From ads that weren't working to 436% ROAS.",
        client: "TumbleWash",
        locationLabel: "Gurgaon (not Hyderabad)",
        isLocalCity: false,
        headlineMetric: "436%",
        headlineMetricLabel: "Reported ROAS",
        secondaryMetrics: [
          { value: "170 → 477+", label: "Monthly calls (Aug–Nov 2024)" },
        ],
        challenge:
          "Google Ads spending Rs 2,000 a day was drawing unqualified leads, and the owner was close to stopping paid ads altogether.",
        whatChanged:
          "We rebuilt the keyword strategy around local, high-intent searches, added negative keywords, rewrote the ads and redesigned the mobile landing page with a shorter form. We also adjusted bids by device and time of day, ran weekly tests and shared dashboards with the client.",
        measuredOutcome:
          "Monthly calls up from 170 to 477+ between August and November 2024, with ROAS reported at 436%.",
        whyItMatters:
          "If you are investing in ads but cannot tell whether they are working, this project shows what we changed through better targeting, tracking and a more useful landing page.",
        ctaLabel: "Read the TumbleWash case study",
        href: "/case-studies/Tumblewash-Casestudy",
        image: tumblewashImg,
        imageAlt: "TumbleWash Google Ads results dashboard",
      },
      {
        id: "dental-clinic-canada",
        title: "212 calls and 72 new patient leads in 30 days.",
        client: "Dental Clinic",
        locationLabel: "Canada (not Hyderabad)",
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
          "We ran Google Ads around high-intent dental searches, improved local SEO, created a dedicated treatment landing page, optimised conversions and added call tracking.",
        measuredOutcome:
          "212 phone calls from Google Ads and 72 new patient leads between 18 March and 16 April 2025, from 36,000+ impressions.",
        whyItMatters:
          "If you run a clinic or another appointment-led business, your customer journey may follow the same path: search, page, call and booking. We work across those steps so you can see where patients are converting.",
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
        "Founder, laundry service in Gurgaon (as attributed on the TumbleWash case study)",
    },
    cta: {
      label: "Explore All Case Studies",
      kind: "link",
      href: "/case-studies",
    },
    bridgeLine:
      "That is the difference between simply running a channel and working with you to solve the business problem behind it.",
  },
  whyBixeltek: {
    eyebrow: "WHY BUSINESSES WORK WITH US",
    heading: "You Don't Need Another Agency. You Need Commercial Engineers.",
    supportingStatement:
      "You may have hired an agency to manage one channel. We take a wider view: we work to solve the business problem, including the parts that sit outside marketing and influence your results.",
    points: [
      {
        lead: "We build it and we market it.",
        body: "If your landing page is the problem, our team can work on the landing page too. You do not have to take a recommendation from one vendor to another and wait for the work to connect.",
      },
      {
        lead: "We start with your business economics.",
        body: "Before we recommend advertising spend, we ask what an enquiry or order is worth to you. That way, you can judge the work by cost per customer and return, not just clicks and impressions.",
      },
      {
        lead: "We put measurement in place before optimisation.",
        body: "We set up call tracking, form tracking and analytics so you can see which campaigns produce enquiries. We then use that evidence to guide the changes we make.",
      },
      {
        lead: "We look beyond the ad account.",
        body: "If your real issue is slow follow-up or information trapped in spreadsheets, we will tell you. We can then work on the wider fix instead of simply recommending more advertising spend.",
      },
      {
        lead: "You know how the work is organised.",
        body: "We offer defined engagement models for build work: a fixed-scope project, an ongoing build-and-improve retainer or a dedicated team. We agree on the model before work begins.",
      },
      {
        lead: "You know what you own.",
        body: "We set out deliverables, account access and the handover of agreed code, designs and content in the scope before work begins.",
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
    heading: "We started Bixeltek to bridge the gap between creative thinking and measurable performance.",
    paragraphs: [
      "You may find yourself managing a web developer, a marketing agency and several tools that do not talk to each other. Each supplier completes its own task, but who takes responsibility for the problem between them?",
      "We built Bixeltek to close that gap. Our team can build your digital experience, market it and connect the systems around it. We judge our work by a practical question: is it helping you win customers or run your business better?",
    ],
    mission: {
      label: "OUR MISSION",
      text: "We help you solve real growth challenges through connected technology, marketing and digital systems.",
    },
    vision: {
      label: "OUR VISION",
      text: "We want to help create a future where your business can grow through better digital experiences, smarter systems and technology that works together.",
    },
    cta: {
      label: "Read the Bixeltek Story",
      kind: "link",
      href: "/about-us",
    },
  },
  localRelevance: {
    eyebrow: "BUILT IN HYDERABAD. WORKING BEYOND IT.",
    heading: "Built in Hyderabad. Working with ambitious businesses beyond it.",
    paragraphs: [
      "Our headquarters is in Hyderabad. Whether you run a clinic competing for nearby patients, a D2C brand selling across India, a B2B firm with a long sales cycle or a startup building its first product, you may face the same underlying challenges in different ways: traffic that does not become customers, enquiries that stall or systems that cannot keep up as you grow.",
      "We work with you to identify the challenge and decide what needs to change, wherever your customers are. We also work with businesses in Canada, the US and Saudi Arabia, so we understand that your audience, market and customer journey may differ from one region to another.",
    ],
    office: {
      label: "Hyderabad Headquarters",
      address:
        "Bixeltek, 3rd Floor, Nahid Plaza, beside AR Banquet, Salar Jung Colony, Toli Chowki, Hyderabad, Telangana 500008",
    },
    cta: {
      label: "Start a Conversation",
      kind: "modal",
    },
    bridgeLine:
      "If you are deciding who to work with, these are some of the questions we can help you answer.",
  },
  faq: {
    eyebrow: "QUESTIONS BUSINESSES ASK",
    heading: "Choosing a digital marketing partner in Hyderabad.",
    items: [
      {
        question: "What does a digital marketing agency in Hyderabad actually do?",
        answer:
          "We start by finding where you are losing enquiries, rather than simply selling you marketing channels. The issue may be your campaigns, the website those campaigns send people to, the tracking behind them or the follow-up after an enquiry. At Bixeltek, we bring marketing, web development and automation together so we can address the part of your customer journey that needs attention.",
      },
      {
        question: "How do I choose a digital marketing agency in Hyderabad?",
        answer:
          "Look beyond the sales pitch. Ask whether the agency can show relevant work and explain what changed; how it will measure success; whether you will have access to the data; who will do the work; who owns your ad accounts, analytics and website assets; and whether the team can improve your website if that is the real issue. Be cautious of anyone promising guaranteed rankings or fixed results.",
      },
      {
        question: "How do I know whether my problem is marketing, my website or something else?",
        answer:
          "Start by looking at where your customer journey breaks. If people are not finding you, we would investigate your visibility through campaigns and search. If they reach your website but leave, we would review the site and your offer. If they enquire but hear nothing back, we would look at tracking and follow-up. In our first conversation, we help you work through these possibilities and tell you honestly if there is a part you do not need us to handle.",
      },
      {
        question: "Can one team handle my website and my marketing?",
        answer:
          "Yes. We can plan your campaigns, landing pages, tracking and follow-up together. That means the work is connected, and a change in one area does not have to wait on a separate vendor to catch up.",
      },
      {
        question: "Should I start with Google Ads or SEO?",
        answer:
          "The right starting point depends on how quickly you need enquiries, how competitive your market is, your budget and the state of your website. Google Ads can help you reach people who are searching now, while SEO builds visibility over time. You may benefit from both. We review your website and current search presence before recommending which to prioritise.",
      },
      {
        question: "How much does digital marketing cost in Hyderabad?",
        answer:
          "Your cost depends on the scope, competition, platforms and work involved. Agency fees and advertising spend are usually separate. We do not publish a fixed price list because a sensible quotation depends on your goals and current setup. After an initial conversation, we recommend a suitable scope and provide a quotation.",
      },
      {
        question: "How do you measure results?",
        answer:
          "We first set up tracking around the actions that matter to your business, such as calls, form submissions, bookings, orders and, where trackable, sales. We then report on measures such as cost per enquiry, return on ad spend and page conversion rate. We explain what the numbers mean and what we recommend changing next.",
      },
      {
        question: "Can you improve my existing website or campaigns instead of starting again?",
        answer:
          "Yes. You may not need to start again. We can review your existing website or campaigns, identify where they are losing enquiries and recommend the smallest set of changes that addresses the problem. A rebuild may be right in some cases, but it is not always necessary.",
      },
      {
        question: "Do you only work with businesses in Hyderabad?",
        answer:
          "No. We are headquartered in Hyderabad and work with businesses across India, Canada, the US and Saudi Arabia. We adapt our approach to your market, audience and the platforms your customers use.",
      },
      {
        question: "What happens when I get in touch?",
        answer:
          "You can tell us what you are trying to achieve through our enquiry form. We will ask about your business, your website and campaigns, and how you currently handle enquiries. Then we will tell you honestly whether we can help and where we would start.",
      },
    ],
    cta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
  finalCta: {
    eyebrow: "LET'S TALK",
    heading: "Let's find what's standing in the way of your next stage of growth.",
    body: "Tell us where you think things are getting stuck: enquiries are not arriving, your website is not converting, you cannot trace results to customers or your team is still handling repetitive work by hand. We will ask about your customers, your website and campaigns, and how you manage enquiries today. Then we will tell you honestly where we would start, including whether there is anything you do not need us for.",
    primaryCta: {
      label: "Connect With Us",
      kind: "modal",
    },
  },
};
