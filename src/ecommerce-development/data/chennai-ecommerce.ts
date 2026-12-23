import type { EcommerceCityPage } from "../types";
import { FACTS, SOURCES } from "../shared/india-ecommerce-facts";

export const chennaiEcommerce: EcommerceCityPage = {
  city: "Chennai",
  slug: "india/chennai/ecommerce-development",

  seo: {
    title: "Industrial Ecommerce & Product Catalogue Development in Chennai | Bixeltek",
    description:
      "Turn complex product catalogues into buyer-friendly online experiences. Bixeltek builds ecommerce websites for Chennai manufacturers, component suppliers and growing brands.",
    url: "https://bixeltek.com/india/chennai/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Chennai", href: "/chennai" },
      {
        label: "Ecommerce Development",
        href: "/india/chennai/ecommerce-development",
      },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Chennai",
    secondaryKeywords: [
      "ecommerce website development company in Chennai",
      "industrial ecommerce website development Chennai",
      "B2B ecommerce website development Chennai",
      "automotive parts ecommerce website",
      "electronics ecommerce website development",
      "manufacturer product catalogue website",
      "custom ecommerce development Chennai",
      "ecommerce website design in Chennai",
      "WooCommerce development company in Chennai",
      "Shopify development company in Chennai",
    ],
    supportingTerms: [
      "technical product catalogue",
      "automotive component catalogue",
      "electronic components online catalogue",
      "industrial product specifications",
      "manufacturer enquiry portal",
      "B2B product enquiry system",
      "dealer product ordering",
      "bulk product catalogue",
      "product data management",
      "export product catalogue",
      "technical document downloads",
      "product compatibility search",
    ],
    schema: {
      service: true,
      faq: true,
      breadcrumb: true,
      localBusiness: false,
    },
  },

  hero: {
    eyebrow: "ECOMMERCE FOR MANUFACTURERS & PRODUCT-LED BUSINESSES",
    h1: "Your Industrial Products Deserve More Than a PDF Catalogue.",
    highlight: "More Than a PDF Catalogue",
    body: [
      "A buyer looking for a component should not have to download a catalogue, search through dozens of pages and call your sales team just to confirm a product specification. If your website cannot explain what you manufacture, what each product does and how a buyer can enquire, you are making the sales process harder than it needs to be.",
      "We build ecommerce and product catalogue experiences that make technical products easier to discover and evaluate. Buyers can explore specifications, compare relevant options, find supporting documents and send enquiries with the details your team needs. Whether you need a searchable catalogue, a B2B ordering portal or a complete online store, we plan the platform around your products and sales process.",
    ],
    cta: {
      label: "Discuss Your Catalogue or Store",
      source: "chennai-ecom-hero",
    },
    secondaryCta: {
      label: "Explore Our Ecommerce Work",
      source: "chennai-ecom-hero-secondary",
    },
    supportingLine: [
      "Technical Product Catalogues",
      "B2B Ecommerce",
      "Custom Product Search",
      "Online Stores",
      "Dealer Portals",
    ],
    trustLine:
      "Built for businesses where buyers need product information before they are ready to order",
  },

  underperform: {
    eyebrow: "THE CATALOGUE-TO-ORDER GAP",
    h2: "Your sales team should not have to explain every product from scratch.",
    body: [
      "Your team knows the products inside out. But a first-time buyer does not. When product information is scattered across PDFs, spreadsheets, brochures and sales conversations, the website is not doing enough to help the buyer move forward.",
      "We look for the points where product discovery, technical evaluation and ordering become unnecessarily dependent on manual work.",
    ],
    cta: {
      label: "Identify the Gaps in My Website",
      source: "chennai-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "Your catalogue is online, but finding a product is still difficult.",
        text:
          "A long list of product names is not a useful catalogue. We structure products around meaningful attributes such as model number, part number, application, dimensions, material, capacity or compatible equipment. Buyers can filter and search using the information they actually know.",
      },
      {
        title: "Buyers need specifications that your product pages do not show.",
        text:
          "A product photograph and a short description cannot answer every technical question. We can organise specification tables, product documents, manuals, diagrams, certificates and supporting information into a product page that helps buyers evaluate the item.",
      },
      {
        title: "Your team receives enquiries without enough technical detail.",
        text:
          "A general contact form often produces vague requests. We can build enquiry forms around the product, quantity, application, specifications and other information your sales team needs to prepare a relevant response.",
      },
      {
        title: "Your salespeople repeatedly answer the same product questions.",
        text:
          "If buyers keep asking for the same catalogue, dimensions, availability or product details, your website is not carrying enough of the information burden. We make the relevant information accessible before a buyer needs to speak with your team.",
      },
      {
        title: "Your distributors still depend on manual product and order updates.",
        text:
          "A dealer who needs to call for every product detail or repeat order creates avoidable work for both sides. We can scope business accounts, private product catalogues, agreed pricing, bulk enquiries and repeat-order functionality.",
      },
      {
        title: "Your website attracts visitors but does not help them evaluate your business.",
        text:
          "Manufacturing buyers often need to understand your capabilities, product range, quality information and supply process. We give your business and product information a clear structure so visitors can assess whether you are relevant to their requirement.",
      },
    ],
  },

  india: {
    eyebrow: "BUILT FOR THE WAY YOUR BUSINESS OPERATES",
    h2: "From a product enquiry to a confirmed order, keep the process connected.",
    intro:
      "Not every product needs a standard shopping cart. Some products are purchased directly, some require a quotation and others need technical confirmation before an order can be accepted. We plan the right combination of enquiry, account and checkout workflows.",
    items: [
      {
        icon: "file-text",
        title: "Product information buyers can evaluate",
        text:
          "Present specifications, model details, product documents, dimensions, variants and other relevant information in a consistent format.",
      },
      {
        icon: "messages-square",
        title: "Enquiry and quotation workflows",
        text:
          "Let buyers request prices, availability or bulk quotations with product-specific details rather than sending an incomplete general enquiry.",
      },
      {
        icon: "users",
        title: "Business and dealer accounts",
        text:
          "Where required, provide approved customers with account access, agreed pricing, order history and repeat-order functionality.",
      },
      {
        icon: "wallet",
        title: "Online payments for direct purchases",
        text:
          "For products that can be purchased immediately, integrate supported payment gateways and familiar payment methods, subject to merchant approval.",
      },
      {
        icon: "truck",
        title: "Delivery and fulfilment information",
        text:
          "Configure delivery rules, shipping charges, serviceable locations and dispatch information around the products you actually supply.",
      },
      {
        icon: "receipt",
        title: "Order and invoice workflows",
        text:
          "Plan order records, agreed invoice fields, GST information and supported connections to your accounting or inventory systems. Your accountant should confirm tax treatment.",
      },
    ],
    confirm:
      "Payment, courier, inventory, accounting and messaging integrations depend on provider support, API access and the agreed project scope.",
  },

  scope: {
    eyebrow: "WHAT YOUR BUSINESS CAN ACTUALLY USE",
    h2: "A product catalogue, ordering system or complete ecommerce platform.",
    intro:
      "We do not assume every manufacturer needs the same type of website. The right build depends on whether buyers need information, quotations, direct purchases or a combination of all three.",
    items: [
      {
        icon: "search",
        title: "Searchable technical product catalogues",
        text:
          "Create structured product categories, attribute-based filters, part-number search, model references and product relationships. Help buyers find the right item without navigating a static PDF.",
      },
      {
        icon: "file-text",
        title: "Specification-led product pages",
        text:
          "Present technical specifications, product images, manuals, diagrams, certificates and downloadable documents in a consistent layout that buyers can understand.",
      },
      {
        icon: "messages-square",
        title: "RFQ and product enquiry systems",
        text:
          "Allow buyers to submit quotation requests against specific products. Capture quantities, applications, requirements and supporting information to make the follow-up more useful.",
      },
      {
        icon: "shopping-cart",
        title: "Direct ecommerce checkout",
        text:
          "For products with defined prices and straightforward fulfilment, build cart, checkout, payment and order confirmation journeys.",
      },
      {
        icon: "users",
        title: "Dealer and distributor portals",
        text:
          "Create account-based access, customer-specific pricing, bulk order requests, minimum order quantities and repeat purchasing where your business rules require them.",
      },
      {
        icon: "plug",
        title: "Inventory, ERP and business integrations",
        text:
          "Assess connections to your existing inventory, ERP, CRM, accounting or shipping software. We confirm API availability and data requirements before committing to an integration.",
      },
    ],
    note:
      "Product data preparation, technical writing, translation, photography, ERP licensing and third-party subscription costs must be clearly scoped. They are not automatically included in development.",
    cta: {
      label: "Plan My Ecommerce Requirements",
      source: "chennai-ecom-scope",
    },
  },

  process: {
    eyebrow: "FROM PRODUCT DATA TO A WORKING SALES CHANNEL",
    h2: "We understand your catalogue before we start designing the website.",
    intro:
      "A product-led website is only as useful as the information behind it. We first understand your product range and how buyers currently identify, evaluate and order from you.",
    steps: [
      {
        n: "01",
        title: "Review your existing product information",
        text:
          "We examine your current website, PDFs, spreadsheets, product codes, categories, specifications and supporting documents. We identify what is available and what needs to be organised.",
      },
      {
        n: "02",
        title: "Understand how buyers select products",
        text:
          "We map how customers search for products, what they compare and which details they need before contacting your sales team. This determines the catalogue structure and product attributes.",
      },
      {
        n: "03",
        title: "Choose the right commerce model",
        text:
          "We establish whether your business needs a searchable catalogue, RFQ system, dealer portal, direct checkout or a combination. We then assess Shopify, WooCommerce or custom development.",
      },
      {
        n: "04",
        title: "Design product discovery and enquiry journeys",
        text:
          "We plan categories, search, filters, product details, documents and enquiry forms around real buyer tasks. You review the key experience before development.",
      },
      {
        n: "05",
        title: "Develop and connect the agreed systems",
        text:
          "We implement the storefront, catalogue, account features and approved integrations. We test product discovery, enquiry submission, pricing rules, order processing and relevant edge cases.",
      },
      {
        n: "06",
        title: "Launch with a manageable catalogue",
        text:
          "We prepare the launch, hand over the agreed access and provide admin guidance so your team understands how to manage products, enquiries and orders.",
      },
    ],
    cta: {
      label: "Discuss My Project",
      source: "chennai-ecom-process",
    },
  },

  measure: {
    eyebrow: "WHAT A BETTER PRODUCT EXPERIENCE SHOULD ENABLE",
    h2: "Help a buyer move from a product requirement to a useful enquiry.",
    intro:
      "For a technical product, success does not always mean an immediate online payment. A buyer finding the right component, reading its specifications and submitting a complete quotation request can be an important step in your sales process.",
    items: [
      {
        title: "Find",
        text:
          "Can buyers locate products by category, model, part number, application or other relevant attributes?",
      },
      {
        title: "Understand",
        text:
          "Can they access the specifications, documents and product information needed to evaluate the item?",
      },
      {
        title: "Compare",
        text:
          "Can they distinguish between relevant products, models, sizes or variants without repeatedly contacting your team?",
      },
      {
        title: "Enquire or order",
        text:
          "Can they request a quotation with the necessary details or purchase directly when the product is ready for checkout?",
      },
      {
        title: "Follow up",
        text:
          "Does your team receive a useful enquiry or order record that makes the next step clear?",
      },
      {
        title: "Return",
        text:
          "Can approved business customers access their order history, repeat enquiries or reorder products more easily?",
      },
    ],
    note:
      "We can configure analytics for catalogue searches, product views, document downloads, quotation submissions, cart activity and purchases. The events and reporting depend on the agreed tracking implementation and consent setup.",
  },

  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "We think about what happens after someone opens your product page.",
    intro:
      "A manufacturer does not simply need another attractive website. You need buyers to understand what you make, find the right product and take the next step without unnecessary back-and-forth. We approach ecommerce as part of your sales and operating system, not just a storefront project.",
    pillars: [
      {
        icon: "search",
        title: "We think about how buyers search",
        text:
          "Product names alone are not enough for many technical catalogues. We consider model numbers, part numbers, applications, specifications and other attributes when planning product discovery.",
      },
      {
        icon: "file-text",
        title: "We give product information a proper structure",
        text:
          "Specifications, diagrams, manuals and product documents should be accessible where buyers need them. We plan product pages around the information required to evaluate each item.",
      },
      {
        icon: "messages-square",
        title: "We make enquiries more useful",
        text:
          "A product-specific enquiry should give your team more than a name and phone number. We plan forms around the information needed to understand the buyer's actual requirement.",
      },
      {
        icon: "workflow",
        title: "We understand catalogue and sales workflows",
        text:
          "We consider how your products, enquiries, quotations, dealer accounts and orders connect to the way your team works.",
      },
      {
        icon: "code",
        title: "We choose technology based on the requirement",
        text:
          "Shopify, WooCommerce and custom development have different strengths. We assess the catalogue, integrations and operational complexity before recommending a platform.",
      },
      {
        icon: "smartphone",
        title: "We make technical information usable on mobile",
        text:
          "Product tables, documents and filters should not become difficult to use on smaller screens. We account for mobile product discovery and enquiry journeys.",
      },
    ],
    askTitle: "Questions worth asking before choosing your development partner",
    askList: [
      "Can buyers search using product codes and technical attributes?",
      "Can each product have its own specifications and downloadable documents?",
      "Can the website handle both enquiries and direct purchases?",
      "Can approved dealers access the right products and pricing?",
      "Can the system connect to our existing business software?",
      "Will our team be able to maintain the catalogue after launch?",
    ],
    closingNote:
      "We do not promise guaranteed sales or enquiries. We build the agreed product discovery, ecommerce and operational experience, then help you measure how it performs.",
    cta: {
      label: "Talk Through Your Requirements",
      source: "chennai-ecom-why",
    },
  },

  proof: {
    eyebrow: "ECOMMERCE DEVELOPMENT EXPERIENCE",
    h2: "Different commerce requirements need different technical solutions.",
    caseStudy: {
      client: "OMA Computer Systems",
      imageKey: "oma",
      challenge:
        "A broad computer hardware catalogue needs more than a collection of product pages. Customers need a way to browse categories, narrow their choices and compare relevant products.",
      delivered:
        "We developed a WooCommerce ecommerce store with a catalogue of more than 2,000 products, structured product categories and product discovery functionality.",
      chips: [
        "WooCommerce",
        "2,000+ Products",
        "Product Catalogue",
        "Product Filters",
        "Comparison",
      ],
      link: {
        label: "Explore the OMA Computer Systems Project",
        href: "/case-studies/oma-computers-ecommerce-website-case-study",
      },
    },
    additionalCaseStudies: [
      {
        client: "Guerr Clothing",
        imageKey: "guerr",
        challenge:
          "A direct-to-consumer brand needed a connected commerce experience across its online store and mobile applications.",
        delivered:
          "We built a custom Medusa commerce backend supporting Android and iOS applications, payments, checkout and custom administration workflows.",
        chips: [
          "Custom Commerce Backend",
          "Medusa",
          "Android",
          "iOS",
          "Payments",
        ],
        link: {
          label: "Explore the Guerr Clothing Project",
          href: "/case-studies/guerr-clothing-case-study",
        },
      },
    ],
    testimonialsTitle: "",
    testimonials: [],
  },

  faq: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    h2: "Still Got Questions?",
    items: [
      {
        q: "Can you turn our existing PDF catalogue into an interactive website?",
        a:
          "Yes. We can use your existing catalogue as a starting point, extract and organise the product information, and build searchable product categories and individual product pages. The quality and completeness of the source data will affect the migration effort.",
      },
      {
        q: "Can customers search for products using part numbers or model numbers?",
        a:
          "Yes. We can plan product search around part numbers, model references, product codes and other attributes, depending on the catalogue structure and platform. We first review how your products are identified so search behaves in a useful way.",
      },
      {
        q: "Can you build an ecommerce website for an automotive component manufacturer?",
        a:
          "Yes. We can structure product information around part numbers, applications, compatibility, dimensions and technical specifications. The site can support product enquiries, dealer access, quotation requests or direct ordering based on your sales process.",
      },
      {
        q: "Can you develop a product catalogue for electronics and electrical products?",
        a:
          "Yes. We can organise model numbers, specifications, product variants, technical documents and compatible products into a searchable catalogue. Enquiry or purchase options can be added depending on how each product is sold.",
      },
      {
        q: "Do we need a full ecommerce checkout if most of our sales happen through quotations?",
        a:
          "No. If your products require negotiated pricing or technical approval, an enquiry-first catalogue or RFQ portal may be more suitable. We can also combine quotation workflows with direct checkout for products that have fixed prices.",
      },
      {
        q: "Can our dealers log in and view their own pricing?",
        a:
          "That can be scoped through a B2B portal with approved customer accounts and pricing rules. The exact setup depends on how you manage dealer groups, customer-specific rates, minimum quantities and order approvals.",
      },
      {
        q: "Can you build a website with thousands of products?",
        a:
          "Yes, but the catalogue needs to be structured properly. We assess the product data, attributes, category hierarchy, search requirements, platform limitations and hosting needs before defining the implementation.",
      },
      {
        q: "Should we choose WooCommerce, Shopify or custom development?",
        a:
          "It depends on your catalogue and workflows. Shopify can suit managed retail commerce, WooCommerce can provide flexibility for WordPress-based stores, and custom development may be appropriate for specialised product structures or business logic. We assess your requirements before recommending one.",
      },
      {
        q: "Can the website connect to our ERP or inventory system?",
        a:
          "We can assess this based on your system's API, documentation, access and data requirements. We will identify what needs to synchronise and confirm the integration scope before committing to it.",
      },
      {
        q: "Can you migrate our existing product catalogue?",
        a:
          "Yes. We can assess the export format and plan the migration of product data, categories, images, documents and relevant URLs. Data cleanup, duplicate resolution and missing product information should be identified before the migration begins.",
      },
      {
        q: "How much does ecommerce website development in Chennai cost?",
        a:
          "The cost depends on whether you need a basic storefront, a searchable technical catalogue, an RFQ system, dealer accounts or custom integrations. Catalogue size, data quality, design and platform choice also affect the estimate. We prepare a quote after understanding the scope.",
      },
      {
        q: "How long will it take to build the website?",
        a:
          "The timeline depends on the catalogue, design, product data readiness, integrations and custom functionality. A product catalogue with thousands of records will have different requirements from a small online store. We define the schedule after reviewing the project.",
      },
      {
        q: "Can the website support customers outside Chennai?",
        a:
          "Yes. The website can serve buyers across India and, where required, international markets. Shipping, currency, taxes, payment methods and export-related requirements need to be scoped for the markets you intend to serve.",
      },
      {
        q: "Can you build the website in English and Tamil?",
        a:
          "A bilingual experience can be included in the scope. We plan translated navigation, product content, language switching and language-specific SEO elements. Final Tamil content should be reviewed by a fluent language reviewer.",
      },
      {
        q: "Do you have an office in Chennai?",
        a:
          "Bixeltek is based in Hyderabad and serves Chennai businesses remotely. Project communication, reviews and delivery are handled through an agreed working process. We do not claim to have a Chennai office.",
      },
      {
        q: "Will we own the website and product data?",
        a:
          "Ownership, account access, code, design deliverables, licences and third-party services should be clearly agreed in the project contract. Your domain and business data should remain under your control.",
      },
    ],
  },

  finalCta: {
    eyebrow: "MAKE YOUR PRODUCT CATALOGUE WORK HARDER",
    h2: "How many questions could your website answer before a buyer calls?",
    body:
      "If your team spends too much time sharing catalogues, explaining specifications or collecting basic enquiry details, let's look at the process. Tell us what you manufacture or sell, how buyers currently find products and what happens when they want to place an order. We can help define the right catalogue or ecommerce solution.",
    cta: {
      label: "Discuss Your Ecommerce Project",
      source: "chennai-ecom-final",
    },
    contacts: [
      {
        label: "Call: +91 91000 32301",
        href: "tel:+919100032301",
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/919100032301",
      },
      {
        label: "Email: hello@bixeltek.com",
        href: "mailto:hello@bixeltek.com",
      },
    ],
    footerLine:
      "Bixeltek · Ecommerce and Product Catalogue Development · Chennai",
  },

  personas: {
    eyebrow: "WHO THIS IS FOR",
    h2: "Built around the way your products are researched and purchased",
    intro:
      "The right ecommerce experience depends on what you sell and what a buyer needs to know before placing an order.",
    items: [
      {
        icon: "car",
        who: "Automotive component manufacturers",
        start:
          "Help buyers identify parts through model references, specifications, compatibility and product codes.",
      },
      {
        icon: "cpu",
        who: "Electronics and electrical suppliers",
        start:
          "Make technical product details, model comparisons and downloadable documents easier to find.",
      },
      {
        icon: "factory",
        who: "Engineering and industrial manufacturers",
        start:
          "Present capabilities and product ranges through structured catalogues and quotation workflows.",
      },
      {
        icon: "settings",
        who: "Machinery and equipment suppliers",
        start:
          "Organise equipment details, specifications, accessories and enquiries around buyer requirements.",
      },
      {
        icon: "package",
        who: "Industrial distributors",
        start:
          "Make product discovery, bulk enquiries and repeat ordering easier for business customers.",
      },
      {
        icon: "shirt",
        who: "Leather, apparel and consumer brands",
        start:
          "Create product-led online stores with useful variants, product details and straightforward checkout.",
      },
      {
        icon: "gem",
        who: "Jewellery and specialist retailers",
        start:
          "Present product details, materials, designs and variations in a clear shopping experience.",
      },
      {
        icon: "ship",
        who: "Export-oriented suppliers",
        start:
          "Give business buyers a structured view of your products, capabilities and enquiry process.",
      },
    ],
  },

  flags: [
    {
      id: "CH1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Validate keyword demand and difficulty using Keyword Planner, Search Console or an SEO research platform. The keyword list is based on search intent and competitor SERP patterns, not verified volume data.",
    },
    {
      id: "CH2",
      kind: "CONFIRM",
      where: "hero, underperform, personas",
      note:
        "The technical catalogue and manufacturer positioning is a strategic content choice based on Chennai's documented industrial clusters. It is not a claim that all Chennai ecommerce businesses are manufacturers.",
    },
    {
      id: "CH3",
      kind: "CONFIRM",
      where: "proof",
      note:
        "Verify both case-study routes, project descriptions, product count and approved imagery before publication. These are Bixeltek projects, not Chennai client examples.",
    },
    {
      id: "CH4",
      kind: "CONFIRM",
      where: "india, scope, faq",
      note:
        "Confirm platform capabilities and current API access for any ERP, inventory, payment, courier or accounting integration before promising it.",
    },
    {
      id: "CH5",
      kind: "CONFIRM",
      where: "faq",
      note:
        "Bixeltek is based in Hyderabad. Do not use Chennai office language, fabricated local testimonials or local client claims.",
    },
    {
      id: "CH6",
      kind: "CONFIRM",
      where: "all",
      note:
        "Check every property against the actual EcommerceCityPage TypeScript interface and the page components. Preserve the existing data shape; do not introduce new keys without updating the shared type and other city objects.",
    },
  ],
};

export default chennaiEcommerce;
