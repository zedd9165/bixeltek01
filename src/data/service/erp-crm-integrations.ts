import whyChooseUs from "@/assets/why-choose-bixeltek-for--automation.jpg";
import type {
  AutomationMetadata,
  AutomationOverviewData,
  AutomationScopeCard,
  AutomationSystemCard,
  AutomationPrinciple,
  AutomationProcessStage,
} from "@/data/service/automation";
import type { RelatedServiceCardItem } from "@/components/services/common/ServiceRelatedServices";
import type { FAQItem } from "@/components/services/common/ServiceFAQ";
import type { PostLaunchItem } from "@/components/services/common/ServicePostLaunchSection";

export const erpCrmMetadata: AutomationMetadata = {
  title: "ERP & CRM Integrations | SAP, Oracle NetSuite & ERPNext | Bixeltek",
  description:
    "Connect SAP, Oracle NetSuite, and ERPNext with your CRM, ecommerce store, and finance stack. Custom API middleware, validated data flows, and reliable sync.",
  keywords: [
    "ERP CRM integration",
    "SAP integration services",
    "Oracle NetSuite integration",
    "ERPNext integration",
    "API middleware development",
    "ecommerce ERP sync",
    "CRM finance integration",
  ],
  canonical: "https://bixeltek.com/services/erp-crm-integrations",
};

export const erpCrmHeroData = {
  eyebrow: "ERP & CRM Integrations",
  h1: "Connect SAP, Oracle NetSuite, and ERPNext Across Your Revenue & Operations Stack",
  p1: "When your CRM, ecommerce storefront, billing platform, and ERP operate in silos, teams end up re-keying orders, reconciling mismatched inventory, and chasing invoice statuses across spreadsheets.",
  p2: "Bixeltek engineers custom API middleware and structured integrations that synchronize customer, order, inventory, and financial records reliably between your front-office tools and core ERP.",
  primaryButtonText: "Plan Your Integration",
  primaryButtonHref: "#plan-project",
  secondaryLinkText: "Explore Data Flow",
  secondaryLinkHref: "#data-flow",
  microcopy: "Google Partner · Serving businesses since 2021 · Custom API & ERP architecture",
  trustStrip: [
    "SAP · Oracle NetSuite · ERPNext",
    "Custom API Middleware & Webhooks",
    "Validated Sync & Retry Handling",
  ],
};

export const erpCrmOverview: AutomationOverviewData = {
  eyebrow: "UNIFIED OPERATIONS ARCHITECTURE",
  h2: "Why Point-to-Point Plugins Break Down as Order Volume and Complexity Grow",
  intro:
    "Off-the-shelf connectors often handle basic contact syncs well, but struggle once you introduce multi-warehouse stock, custom pricing tiers, partial shipments, tax rules, or approval workflows.",
  body: "We design integration layers around your actual business rules—mapping schemas cleanly between your CRM, ecommerce platform, payment gateways, and ERP so each system remains the single source of truth for its domain.",
  closingCopy:
    "Every integration is built with explicit field mappings, idempotency safeguards, and error-recovery queues so a temporary API outage never results in lost orders or duplicate invoices.",
};

export const erpCrmScope: AutomationScopeCard[] = [
  {
    title: "SAP Integrations (Business One & S/4HANA)",
    description:
      "Connect SAP Business One Service Layer or SAP S/4HANA OData/REST APIs with your CRM, B2B portals, and ecommerce storefronts for real-time customer, order, pricing, and inventory synchronization.",
  },
  {
    title: "Oracle NetSuite Integrations",
    description:
      "Build reliable SuiteTalk REST/SOAP and RESTlet integrations linking NetSuite with HubSpot, Salesforce, Shopify, WooCommerce, and custom web applications—covering sales orders, fulfillments, and invoicing.",
  },
  {
    title: "ERPNext & Frappe Integrations",
    description:
      "Extend ERPNext using Frappe REST APIs, custom webhooks, and server scripts to synchronize leads, quotations, sales orders, stock ledgers, and accounting entries with your external tools.",
  },
  {
    title: "CRM, Ecommerce & Finance Sync",
    description:
      "Align deal stages, customer accounts, product catalogs, tax calculations, payment settlements, and credit-note updates across your CRM, online store, and accounting ledger.",
  },
  {
    title: "Custom API Middleware & Webhooks",
    description:
      "Engineer dedicated middleware services that handle OAuth/token rotation, payload transformation, schema validation, rate-limit throttling, and batching between incompatible platforms.",
  },
  {
    title: "Error Queues, Logging & Reconciliation",
    description:
      "Implement dead-letter queues, automated retry policies with exponential backoff, and structured audit logs so operations teams can inspect and replay any failed sync event.",
  },
];

export const erpCrmSystems: AutomationSystemCard[] = [
  {
    title: "SAP Business One & S/4HANA",
    description:
      "Bi-directional sync for business partners, item master data, warehouse stock levels, sales orders, and delivery notes via Service Layer and OData endpoints.",
    examples: ["SAP Service Layer", "OData / REST APIs", "Master Data Sync"],
  },
  {
    title: "Oracle NetSuite",
    description:
      "Automated lead-to-cash workflows connecting NetSuite records with CRM pipelines, ecommerce checkouts, and billing systems using SuiteTalk and custom RESTlets.",
    examples: ["SuiteTalk REST", "Custom RESTlets", "Order-to-Cash"],
  },
  {
    title: "ERPNext (Frappe Framework)",
    description:
      "Flexible API and webhook integrations synchronizing quotations, sales invoices, purchase orders, and multi-warehouse inventory across web apps and storefronts.",
    examples: ["Frappe REST API", "DocType Webhooks", "Stock & Ledger Sync"],
  },
  {
    title: "CRM Platforms (HubSpot, Salesforce, Zoho)",
    description:
      "Keep sales teams informed with live ERP account status, order history, credit limits, and invoice payment updates directly inside CRM records.",
    examples: ["Account & Deal Sync", "Quote-to-Order", "Lifecycle Visibility"],
  },
  {
    title: "Ecommerce & Payment Gateways",
    description:
      "Route Shopify, WooCommerce, or custom checkout orders—along with Stripe or gateway settlement details—into your ERP without manual CSV exports.",
    examples: ["Shopify & WooCommerce", "Tax & Shipping Rules", "Settlement Matching"],
  },
  {
    title: "Custom Middleware & Legacy Databases",
    description:
      "Bridge internal SQL/PostgreSQL databases, warehouse systems, and third-party logistics (3PL) APIs into a single orchestrated integration layer.",
    examples: ["Node.js / Python APIs", "Queue Workers", "3PL & WMS Sync"],
  },
];

export const erpCrmDataFlowPanels: AutomationPrinciple[] = [
  {
    title: "01. Trigger & Extract",
    description:
      "Events are captured in real time via webhooks or scheduled polling—such as a closed-won CRM deal, a paid ecommerce order, or an updated inventory SKU in the ERP.",
  },
  {
    title: "02. Transform & Validate",
    description:
      "Middleware normalizes field formats, maps tax codes and currency rules, checks required fields, and verifies idempotency keys before any record is written downstream.",
  },
  {
    title: "03. ERP & CRM Sync",
    description:
      "Validated payloads are committed to SAP, Oracle NetSuite, ERPNext, or your CRM via authenticated API calls, respecting rate limits and parent-child record dependencies.",
  },
  {
    title: "04. Monitoring & Retries",
    description:
      "Every transaction is logged with correlation IDs. Transient network or API errors trigger automatic retries, while schema or business-rule exceptions route to an alert queue.",
  },
];

export const erpCrmProcess: AutomationProcessStage[] = [
  {
    number: "01",
    title: "Systems & Schema Discovery",
    description:
      "We audit your ERP, CRM, and ecommerce data models, identify source-of-truth ownership for every entity, and document edge cases like refunds, partial shipments, and tax overrides.",
  },
  {
    number: "02",
    title: "Integration Architecture",
    description:
      "We define the middleware topology, authentication strategy, sync cadence (real-time webhooks vs. scheduled batches), and conflict-resolution rules.",
  },
  {
    number: "03",
    title: "Middleware & Connector Build",
    description:
      "We develop the API connectors, transformation pipelines, and idempotency guards in a staging environment connected to your sandbox ERP and CRM instances.",
  },
  {
    number: "04",
    title: "End-to-End Sandbox Testing",
    description:
      "We test normal flows alongside failure scenarios—duplicate webhooks, rate limits, malformed SKUs, and partial payments—to verify data integrity.",
  },
  {
    number: "05",
    title: "Cutover & Initial Reconciliation",
    description:
      "We deploy to production with controlled cutover, run initial record reconciliation against your finance and operations teams, and verify live telemetry.",
  },
  {
    number: "06",
    title: "Monitoring & Ongoing Evolution",
    description:
      "We maintain sync health, adapt mappings as your ERP custom fields or product lines evolve, and onboard additional tools cleanly.",
  },
];

export const erpCrmWhyChoose = {
  eyebrow: "WHY BIXELTEK",
  h2: "Engineering-First Integrations Built for Operational Reliability",
  intro:
    "Operating since 2021 and recognized as a Google Partner, Bixeltek builds connected web, marketing, and backend systems that hold up under real-world operational load.",
  image: whyChooseUs,
  points: [
    {
      title: "Architecture Around Your Business Rules",
      description:
        "We do not force your finance or warehouse team into rigid template mappings. Middleware is tailored to your exact approval, tax, and fulfillment workflows.",
    },
    {
      title: "Idempotency & Zero Silent Drops",
      description:
        "Every sync step is designed to prevent duplicate records and surface actionable alerts if an upstream or downstream API rejects a payload.",
    },
    {
      title: "Full-Stack Context",
      description:
        "Because we also build custom web applications, ecommerce platforms, and marketing automation, we understand both the customer-facing frontend and the ERP backend.",
    },
    {
      title: "Clear Documentation & Ownership",
      description:
        "You receive documented data-flow diagrams, API mapping specifications, and maintainable code rather than opaque black-box scripts.",
    },
  ],
  closingCopy:
    "Need to connect SAP, Oracle NetSuite, or ERPNext with your CRM or storefront? Let us map the architecture together.",
  ctaText: "Discuss Your Integration",
  ctaHref: "#plan-project",
};

export const erpCrmPostLaunch: {
  eyebrow: string;
  h2: string;
  intro: string;
  points: PostLaunchItem[];
} = {
  eyebrow: "OBSERVABILITY & RESILIENCE",
  h2: "Built for Long-Term Sync Health After Go-Live",
  intro:
    "APIs evolve, custom ERP fields get added, and seasonal order spikes happen. We build observability into every integration so your team is never guessing whether data arrived.",
  points: [
    {
      title: "Structured Sync Audit Logs",
      description:
        "Track every payload, timestamp, and correlation ID across CRM, ecommerce, and ERP endpoints.",
    },
    {
      title: "Automated Backoff & Dead-Letter Queues",
      description:
        "Temporary API timeouts retry automatically; persistent validation errors are isolated for clean replay.",
    },
    {
      title: "Schema & API Version Maintenance",
      description:
        "Proactive updates when ERP, CRM, or payment gateway providers deprecate endpoints or change payload fields.",
    },
  ],
};

export const erpCrmRelatedServices: RelatedServiceCardItem[] = [
  {
    title: "Business Automation & CRM",
    description:
      "Automate lead routing, pipeline updates, customer notifications, and internal handoffs across your CRM.",
    linkText: "Explore Automation",
    destination: "/services/automation",
  },
  {
    title: "Web Applications",
    description:
      "Custom portals, B2B ordering systems, and internal dashboards engineered around your operational workflows.",
    linkText: "Explore Web Apps",
    destination: "/services/custom-app-development/web-applications",
  },
  {
    title: "Ecommerce Development",
    description:
      "High-converting Shopify, WooCommerce, and custom storefronts built to sync cleanly with backend inventory and finance.",
    linkText: "Explore Ecommerce",
    destination: "/services/ecommerce-development",
  },
  {
    title: "Security & Infrastructure",
    description:
      "Managed cloud hosting, server hardening, automated backups, and 24/7 monitoring for mission-critical systems.",
    linkText: "Explore Security & Infra",
    destination: "/services/security-infrastructure",
  },
];

export const erpCrmFaqs: FAQItem[] = [
  {
    question: "Which ERP platforms do you integrate with?",
    answer:
      "We specialize in integrating SAP (including SAP Business One and SAP S/4HANA), Oracle NetSuite, and ERPNext (Frappe), as well as connecting them with CRMs like HubSpot, Salesforce, and Zoho, ecommerce platforms, and custom internal applications.",
  },
  {
    question: "Should we use an off-the-shelf connector or custom API middleware?",
    answer:
      "Off-the-shelf connectors work well for simple, standard one-way syncs. Custom API middleware is the better choice when you have custom ERP fields, multi-warehouse inventory rules, complex tax or B2B pricing logic, high order volumes, or strict error-handling requirements.",
  },
  {
    question: "How do you prevent duplicate orders or missing records during API outages?",
    answer:
      "We implement idempotency keys on every write operation, queue incoming webhook events before processing, and use automated retry policies with exponential backoff plus dead-letter queues for failed payloads.",
  },
  {
    question: "Can you integrate our ERP with a custom-coded website or B2B portal?",
    answer:
      "Yes. We regularly build custom REST/GraphQL middleware that exposes real-time ERP pricing, customer credit status, stock availability, and order tracking inside custom Next.js portals and web applications.",
  },
  {
    question: "Do you test integrations in a sandbox before touching production data?",
    answer:
      "Always. Every integration is developed and validated against your sandbox ERP, staging CRM, and test storefront environments—including edge cases like refunds, partial fulfillments, and rate limits—before production cutover.",
  },
  {
    question: "How does Bixeltek handle ongoing support after launch?",
    answer:
      "We provide structured logging, monitoring, and optional ongoing maintenance to handle API version updates, new custom field mappings, and operational scaling as your business grows.",
  },
];

export const erpCrmFinalCta = {
  eyebrow: "START YOUR INTEGRATION",
  h2: "Map Your ERP & CRM Integration Architecture",
  description:
    "Tell us which ERP, CRM, ecommerce, or finance systems you are running and where manual handoffs are slowing your team down. We will review your stack and propose a clean integration plan.",
};
