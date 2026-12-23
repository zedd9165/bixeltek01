
import type { EcommerceCityPage } from "../types";
import { FACTS, SOURCES } from "../shared/india-ecommerce-facts";

export const mumbaiEcommerce: EcommerceCityPage = {
  city: "Mumbai",
  slug: "india/mumbai/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Mumbai | Bixeltek",
    description:
      "Build a trusted online store for jewellery, fashion, leather and consumer brands. Bixeltek develops Shopify, WooCommerce and custom ecommerce websites for Mumbai businesses.",
    url: "https://bixeltek.com/india/mumbai/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Mumbai", href: "/mumbai" },
      { label: "Ecommerce Development", href: "/india/mumbai/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Mumbai",
    secondaryKeywords: [
      "ecommerce website development company in Mumbai",
      "ecommerce website design in Mumbai",
      "Shopify development company in Mumbai",
      "WooCommerce development company in Mumbai",
      "custom ecommerce development Mumbai",
      "online store development Mumbai",
      "D2C ecommerce website development Mumbai",
      "jewellery ecommerce website development",
      "fashion ecommerce website development Mumbai",
      "ecommerce website cost in Mumbai",
    ],
    supportingTerms: [
      "jewellery online store",
      "premium product photography",
      "product authenticity and provenance",
      "fashion size and fit guides",
      "custom product enquiries",
      "Shopify store migration",
      "mobile ecommerce checkout",
      "Mumbai D2C brands",
      "international ecommerce shipping",
      "online store product storytelling",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT · MUMBAI",
    h1: "Make Every Product Detail Earn the Buyer's Trust.",
    highlight: "Earn the Buyer's Trust.",
    body: [
      "A customer looking at a jewellery piece, a leather bag or a carefully made fashion product online cannot pick it up, inspect the finish or try it on. They have to trust what your store shows them. If the photographs, specifications, sizing, material details or delivery terms leave questions unanswered, the purchase becomes harder than it needs to be.",
      "We build ecommerce websites that help your products make a stronger case online. From detailed product pages and visual storytelling to custom enquiries, secure checkout and post-purchase communication, we plan the experience around what your customers need to feel confident buying.",
      "Whether you're growing a D2C label, taking a traditional retail business online or replacing a store that no longer represents your products, we start with your buyers and the decisions they need to make.",
    ],
    cta: { label: "Discuss Your Ecommerce Project", source: "mumbai-ecom-hero" },
    secondaryCta: {
      label: "Explore What We Build",
      source: "mumbai-ecom-hero-secondary",
    },
    supportingLine: [
      "Shopify",
      "WooCommerce",
      "Custom Ecommerce",
      "D2C Stores",
      "Product Discovery",
      "Ecommerce SEO",
    ],
    trustLine: "Serving Mumbai businesses remotely from our Hyderabad base",
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "THE BUYER IS INTERESTED. WHAT MAKES THEM HESITATE?",
    h2: "Your product may be worth the price. Does your store prove it?",
    body: [
      "When someone buys a high-consideration product online, a basic product photo and a Buy Now button are rarely enough. They need to understand what they're buying, what makes it different, what it will look like in person and what happens if it isn't right.",
      "We identify where your store leaves those questions unanswered and turn the missing information into a better buying experience.",
    ],
    cta: {
      label: "Review My Current Store",
      source: "mumbai-ecom-underperform",
    },
    indiaFrictions: [
      {
        title: "“Customers keep asking for more product photos.”",
        text:
          "A single image rarely communicates the finish, texture, scale or detailing of a product. We plan image galleries, zoom, alternate views, close-ups and video placements so customers can inspect more before contacting you.",
      },
      {
        title: "“People ask about material, purity, size and quality.”",
        text:
          "When important details are buried or missing, buyers have to contact your team. We organise specifications, material information, measurements, care instructions and relevant certification details into product pages that answer real purchase questions.",
      },
      {
        title: "“Customers like the product but aren't sure it will suit them.”",
        text:
          "Fashion, footwear and accessories involve fit, dimensions and personal preference. We add useful size guides, model references, product measurements and variant information to help customers choose with fewer doubts.",
      },
      {
        title: "“Custom orders become long conversations.”",
        text:
          "Personalisation, custom sizes and made-to-order products often require more information than a standard checkout collects. We design enquiry forms and product options that capture the customer's requirements before your team follows up.",
      },
      {
        title: "“Returns and exchanges are creating confusion.”",
        text:
          "Unclear policies make buyers cautious and create avoidable support conversations. We make delivery, exchange, return and refund information easy to find before purchase, and plan the corresponding workflows around your actual policy.",
      },
      {
        title: "“We get marketplace sales, but our own store isn't building loyalty.”",
        text:
          "A marketplace can help with discovery, but your own store gives you more control over the brand experience and customer journey. We build a direct channel with useful product content, customer accounts and consent-based communication to support repeat purchases.",
      },
    ],
  },

  /* ───────────── 3 · MUMBAI PRODUCTS AND BUYERS ───────────── */
  local: {
    eyebrow: "BUILT AROUND MUMBAI'S PRODUCT BUSINESSES",
    h2: "When the product needs to be seen, understood and trusted.",
    intro:
      "Mumbai has distinct product and trading ecosystems—from the jewellery businesses around Zaveri Bazaar, Lalbaug and Girgaon to leather goods around Dharavi and Deonar, and the diamond and jewellery trade around BKC and SEEPZ. Those businesses do not all sell in the same way. We shape the ecommerce experience around the product, the buyer and the level of consideration involved.",
    categories: [
      {
        icon: "gem",
        title: "Jewellery, diamonds and precious goods",
        text:
          "A jewellery buyer wants to inspect design, dimensions, materials, finish and relevant authenticity information before spending. We build detailed product galleries, zoomable images, weight and measurement information, certification fields where applicable, custom enquiry options and clear delivery and insurance information. Your team remains responsible for confirming the accuracy of product and certification claims.",
      },
      {
        icon: "shirt",
        title: "Fashion, apparel and designer labels",
        text:
          "A customer needs to understand the fit, fabric, colour and styling before ordering. We create product pages with useful size charts, model references, variant selection, fabric details, care instructions, lookbooks and coordinated product recommendations.",
      },
      {
        icon: "shopping-bag",
        title: "Leather goods, footwear and accessories",
        text:
          "Material, craftsmanship, dimensions and finish are important parts of the purchase decision. We organise product views, material descriptions, size information, customisation options and collection pages so the quality of the product is easier to understand online.",
      },
      {
        icon: "store",
        title: "Traditional retailers and established traders",
        text:
          "Your business may already have loyal customers and a strong offline buying experience. We bring the catalogue online with organised collections, clear pricing, enquiry options, pickup or delivery information and a manageable product administration experience.",
      },
      {
        icon: "rocket",
        title: "D2C, beauty and lifestyle brands",
        text:
          "You need more than a product grid. We build brand-led storefronts with product education, ingredient or material information, bundles, subscriptions where relevant, reviews and a consistent experience from campaign landing page to checkout.",
      },
      {
        icon: "factory",
        title: "Export-oriented and premium product businesses",
        text:
          "Buyers outside your immediate market need clear product specifications, professional presentation and an easy way to enquire. We plan international product information, enquiry flows, shipping options and language requirements around the markets you actually intend to serve.",
      },
    ],
    areasIntro:
      "Mumbai's product and commercial ecosystems include Zaveri Bazaar, Lalbaug and Girgaon for jewellery; Dharavi and Deonar for leather products; BKC and SEEPZ within the wider gems and jewellery ecosystem; and established retail and trading areas such as Kalbadevi, Mangaldas Market, Mulji Jetha Market and Dadar.",
    areas: [
      "Zaveri Bazaar",
      "Lalbaug",
      "Girgaon",
      "Dharavi",
      "Deonar",
      "BKC",
      "SEEPZ",
      "Kalbadevi",
      "Mangaldas Market",
      "Mulji Jetha Market",
      "Dadar",
    ],
    confirm:
      "These locations are included as market context, not as claims of Bixeltek offices or clients. District and suburban industry references should be kept geographically accurate: Mumbai City and Mumbai Suburban are not interchangeable.",
  },

  /* ───────────── 4 · INDIA-READY COMMERCE ───────────── */
  india: {
    eyebrow: "READY FOR HOW YOUR CUSTOMERS BUY",
    h2: "A polished storefront still needs a dependable buying experience.",
    intro:
      "The product presentation earns attention. The buying experience has to carry it through payment, delivery and the moments after the order. We plan these details around your customer base and operating model.",
    items: [
      {
        icon: "wallet",
        title: "Payment options your buyers recognise",
        text:
          "Integrate suitable payment gateways for UPI, cards, net banking and other supported methods. We also plan payment-pending, failed-payment and retry journeys so a temporary payment issue doesn't leave the customer unsure what to do.",
      },
      {
        icon: "truck",
        title: "Delivery that matches the product",
        text:
          "Configure delivery zones, serviceable pincodes, shipping charges, dispatch estimates and tracking. Fragile, valuable, made-to-order and standard products may need different fulfilment rules.",
      },
      {
        icon: "receipt",
        title: "GST and invoice workflows",
        text:
          "Plan invoice details, tax fields, HSN information and accounting integrations around your business requirements. Confirm tax treatment and obligations with your accountant before launch.",
      },
      {
        icon: "package",
        title: "Inventory and order visibility",
        text:
          "Give your team a clearer way to manage products, stock, orders and fulfilment. Where supported, connect the store with your inventory, POS, accounting or warehouse systems.",
      },
      {
        icon: "bell",
        title: "Order communication",
        text:
          "Keep customers informed through supported email, SMS or WhatsApp integrations for order confirmation, dispatch, delivery and other agreed updates. Consent and provider requirements apply.",
      },
      {
        icon: "shield",
        title: "Returns, exchanges and customer support",
        text:
          "Present your actual return, exchange and refund policies clearly, and configure the supported workflows so customers know what happens after they contact your team.",
      },
    ],
    confirm:
      "Only list payment gateways, courier providers, messaging services and business integrations that Bixeltek currently supports and has agreed to deliver. Provider approval and availability are not guaranteed.",
  },

  /* ───────────── 5 · WHAT WE BUILD ───────────── */
  scope: {
    eyebrow: "YOUR PRODUCTS. YOUR BRAND. YOUR COMMERCE SYSTEM.",
    h2: "Build the store your product range and customers actually need.",
    intro:
      "Some businesses need a visually rich D2C storefront. Others need custom enquiries, product configuration or a more complex catalogue. We choose the platform and features around your requirements rather than pushing every project into the same template.",
    items: [
      {
        icon: "store",
        title: "Ecommerce website design and development",
        text:
          "Build a mobile-first storefront with considered home, collection, product, cart and checkout experiences. We design around your brand and the information your buyers need to make a decision.",
      },
      {
        icon: "image",
        title: "Product presentation and catalogue structure",
        text:
          "Organise product photographs, image galleries, videos, specifications, material details, measurements, variants, collections and filters so customers can understand and compare what you sell.",
      },
      {
        icon: "shopping-bag",
        title: "Shopify store development",
        text:
          "Build or improve Shopify stores with custom themes, product templates, app integrations, collection structures, checkout configuration and the features your D2C business needs.",
      },
      {
        icon: "layers",
        title: "WooCommerce development",
        text:
          "Create flexible WordPress-based stores with custom product types, catalogue functionality, content-led shopping experiences, checkout improvements and selected integrations.",
      },
      {
        icon: "code",
        title: "Custom ecommerce development",
        text:
          "Build custom product experiences, configuration tools, complex workflows, headless storefronts and commerce functionality that standard platforms cannot reasonably handle.",
      },
      {
        icon: "plug",
        title: "Payments, inventory and business integrations",
        text:
          "Connect supported payment gateways, shipping services, CRM, inventory, accounting and ERP systems according to the actual integration requirements.",
      },
    ],
    note:
      "Product photography, studio shoots, extensive product-data entry, marketplace management, paid advertising and ongoing SEO can be scoped separately where required.",
    cta: {
      label: "Discuss My Store Requirements",
      source: "mumbai-ecom-scope",
    },
  },

  /* ───────────── 6 · PROCESS ───────────── */
  process: {
    eyebrow: "FROM PRODUCT UNDERSTANDING TO LAUNCH",
    h2: "We understand what makes someone choose your product before designing the store.",
    intro:
      "A premium-looking website is not enough if the customer still has unanswered questions. Our process begins with your products and buying decisions, then moves into design, development and testing.",
    steps: [
      {
        n: "01",
        title: "Understand your products and buyers",
        text:
          "We review your catalogue, product categories, customer types, price points, purchase questions, customisation needs and current sales channels.",
      },
      {
        n: "02",
        title: "Plan the information customers need",
        text:
          "We define the product details, photography, specifications, variants, policies and enquiry options required to make the buying experience clear.",
      },
      {
        n: "03",
        title: "Choose the right platform and scope",
        text:
          "We compare Shopify, WooCommerce and custom development against your catalogue, design requirements, integrations, operating model and long-term maintenance.",
      },
      {
        n: "04",
        title: "Design the storefront and product journey",
        text:
          "We design the key shopping screens, collection pages, product details, enquiry paths and checkout experience for review before development.",
      },
      {
        n: "05",
        title: "Develop, integrate and test",
        text:
          "We implement the approved store, catalogue, payment and shipping workflows, then test product variants, enquiries, orders, payments and mobile behaviour.",
      },
      {
        n: "06",
        title: "Launch and improve",
        text:
          "We prepare the store for launch, hand over the agreed administration process and identify future improvements using actual customer behaviour and store data.",
      },
    ],
    cta: {
      label: "Talk Through My Ecommerce Project",
      source: "mumbai-ecom-process",
    },
  },

  /* ───────────── 7 · BUYING EXPERIENCE ───────────── */
  measure: {
    eyebrow: "THE CUSTOMER JOURNEY",
    h2: "Help customers move from interest to a confident purchase.",
    intro:
      "For products that require more consideration, the buying experience has to answer questions at the right moment. We plan and measure the steps that help a visitor become a customer.",
    items: [
      {
        title: "1. Discover the product",
        text:
          "Organised categories, collection pages, search and filters help visitors reach the products that match their needs.",
      },
      {
        title: "2. Inspect the details",
        text:
          "Useful photography, alternate views, product descriptions, materials, dimensions and specifications help customers understand what they're considering.",
      },
      {
        title: "3. Compare and choose",
        text:
          "Clear variants, sizing, customisation, pricing and availability help buyers choose the right product rather than guess.",
      },
      {
        title: "4. Resolve the final questions",
        text:
          "Delivery, payment, returns, warranty and enquiry information reduce uncertainty before the customer commits.",
      },
      {
        title: "5. Complete the purchase",
        text:
          "A clear mobile checkout, visible charges and tested payment flows make it easier to place an order.",
      },
      {
        title: "6. Build the next relationship",
        text:
          "Order updates, customer accounts, support and consent-based follow-ups help create a better post-purchase experience.",
      },
    ],
    note:
      "We can track product views, image engagement where supported, variant selection, enquiries, add-to-cart actions, checkout steps and completed orders. Analytics depend on platform access and the agreed consent configuration. We use the data to identify improvements, not to promise a specific conversion result.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "We build the buying experience around what makes your product worth choosing.",
    intro:
      "A product-led business needs more than an attractive theme. Its store has to communicate quality, organise product information, handle the purchase journey and give the team a practical way to manage orders. We approach ecommerce as both a customer experience and a working business system.",
    pillars: [
      {
        icon: "eye",
        title: "We think beyond the product thumbnail",
        text:
          "We consider what customers need to see, inspect and understand before buying. Photography, specifications, dimensions, variants and product information are part of the experience.",
      },
      {
        icon: "badge-check",
        title: "We make product information work harder",
        text:
          "We structure useful details such as materials, finish, sizing, care, customisation and relevant certifications without making unsupported authenticity or quality claims.",
      },
      {
        icon: "shopping-bag",
        title: "We design around the real purchase decision",
        text:
          "A fashion buyer, jewellery customer and wholesale purchaser do not make the same decisions. We shape product pages and buying journeys around the audience and product category.",
      },
      {
        icon: "layers",
        title: "We recommend technology based on the requirement",
        text:
          "We choose Shopify, WooCommerce or custom development based on your product range, functionality, integrations and maintenance needs—not because one platform is our default.",
      },
      {
        icon: "plug",
        title: "We consider what happens after checkout",
        text:
          "Payments, inventory, shipping, order communication and customer support matter just as much as the storefront. We plan the operational side alongside the customer experience.",
      },
      {
        icon: "code",
        title: "We can build beyond standard storefronts",
        text:
          "When your requirements involve custom commerce logic or connected mobile experiences, our development capabilities extend beyond installing and configuring a theme.",
      },
    ],
    askTitle: "Questions worth asking before choosing an ecommerce developer",
    askList: [
      "How will you present my products so customers can understand their quality and details?",
      "Can you build custom product options or enquiry flows for made-to-order products?",
      "Which platform fits my catalogue and business model, and why?",
      "How will my team manage product information, inventory and orders?",
      "Who owns the store account, domain, code and customer data?",
      "How will you handle migration, support and improvements after launch?",
    ],
    closingNote:
      "We do not guarantee sales, rankings or return on ad spend. We commit to understanding your requirements, agreeing a clear scope and building an ecommerce experience that can be tested and improved.",
    cta: {
      label: "Plan My Ecommerce Website",
      source: "mumbai-ecom-why",
    },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "OUR ECOMMERCE WORK",
    h2: "Different products. Different commerce decisions.",
    caseStudy: {
      client: "Guerr Clothing",
      imageKey: "guerr",
      challenge:
        "Guerr Clothing needed a direct commerce experience supported by mobile applications and a custom commerce backend.",
      delivered:
        "We developed a custom Medusa commerce backend with Android and iOS applications, connecting the shopping experience with the supporting commerce functionality.",
      chips: [
        "Custom Medusa backend",
        "Android + iOS",
        "Custom commerce",
        "Connected shopping experience",
      ],
      link: {
        label: "Read the Guerr Case Study",
        href: "/case-studies/guerr-clothing-case-study",
      },
    },
    additionalCaseStudies: [
      {
        client: "OMA Computer Systems",
        imageKey: "oma",
        challenge:
          "OMA Computer Systems needed a structured ecommerce experience for a large IT and computer hardware catalogue.",
        delivered:
          "We developed a WooCommerce store with more than 2,000 products, organised product categories and shopping functionality.",
        chips: [
          "WooCommerce",
          "2,000+ Products",
          "Product Catalogue",
          "Ecommerce Development",
        ],
        link: {
          label: "Read the OMA Computers Case Study",
          href: "/case-studies/oma-computers-ecommerce-website-case-study",
        },
      },
    ],
    testimonialsTitle: "",
    testimonials: [],
    toAdd: "Add approved client testimonials when available.",
  },

  /* ───────────── FAQ ───────────── */
  faq: {
    eyebrow: "BUYER QUESTIONS",
    h2: "Still Got Questions?",
    items: [
      {
        q: "How do I choose an ecommerce website development company in Mumbai?",
        a:
          "Look beyond the visual portfolio. Ask how the team will organise your product information, handle product photography and variants, support your buying model, integrate payments and shipping, and manage the store after launch. We begin by understanding your products and customers before recommending a platform.",
      },
      {
        q: "How much does ecommerce website development cost in Mumbai?",
        a:
          "The cost depends on the platform, catalogue size, design, product data, custom functionality, integrations and migration requirements. A focused D2C store and a custom commerce system are different projects. We review your requirements and provide a scope-based estimate rather than quoting an arbitrary one-size-fits-all price.",
      },
      {
        q: "How long does it take to develop an ecommerce website?",
        a:
          "The timeline depends on the approved scope, product-data readiness, design complexity, integrations and feedback cycles. A store with a prepared catalogue and standard checkout has different requirements from a custom store with product configuration and multiple workflows. We establish the timeline after discovery.",
      },
      {
        q: "Can you build an ecommerce website for a jewellery business?",
        a:
          "Yes. We can build detailed jewellery product pages with image galleries, zoom, material and measurement information, relevant certification fields, enquiry options, payment and delivery workflows. Product authenticity, purity and certification claims must be supplied and verified by the business.",
      },
      {
        q: "Can you develop an ecommerce website for fashion and clothing brands?",
        a:
          "Yes. We can build fashion stores with size and fit guides, colour and size variants, collection pages, model imagery, product recommendations, inventory and checkout functionality.",
      },
      {
        q: "Can customers request custom or made-to-order products?",
        a:
          "Yes. We can create product options and enquiry forms that collect measurements, customisation choices, reference images or other details before your team confirms the order. The exact workflow depends on how you approve and produce custom orders.",
      },
      {
        q: "Should I choose Shopify, WooCommerce or custom ecommerce development?",
        a:
          "Shopify is suitable for many businesses that want a managed commerce platform. WooCommerce offers flexibility within WordPress. Custom development is appropriate when your buying journey, integrations or business rules require more control. We compare the options against your requirements before recommending one.",
      },
      {
        q: "Can you migrate my existing ecommerce website?",
        a:
          "Yes. We can review your current platform and plan the migration of products, customers, orders and important URLs. We also plan redirects and SEO checks to reduce avoidable disruption. Search rankings cannot be guaranteed to remain unchanged after a migration.",
      },
      {
        q: "Can you integrate payment gateways and courier services?",
        a:
          "We can integrate supported payment and shipping providers based on your merchant accounts, provider APIs and delivery requirements. The final integration scope is confirmed during discovery.",
      },
      {
        q: "Can I sell internationally from my Mumbai ecommerce website?",
        a:
          "Yes, where your products, payment providers and fulfilment arrangements support the target markets. We can plan international shipping information, currency presentation and payment integrations. Export, customs and tax obligations should be confirmed with your professional adviser.",
      },
      {
        q: "Can you connect the website with our inventory or accounting software?",
        a:
          "Potentially. We first check the software, available API or integration method, data structure and synchronisation requirements. We confirm the feasible scope before committing to the integration.",
      },
      {
        q: "Does Bixeltek have an office in Mumbai?",
        a:
          "Bixeltek is based in Hyderabad and serves businesses in Mumbai remotely. We do not claim to have a Mumbai office.",
      },
      {
        q: "Who owns the ecommerce website after development?",
        a:
          "Ownership of your domain, store accounts and customer data should remain clear. We agree the code, design, third-party licences, access and handover terms in writing before the project begins.",
      },
      {
        q: "Can you help improve an ecommerce website that is already live?",
        a:
          "Yes. We can review product pages, mobile experience, checkout, speed, catalogue structure, integrations and analytics, then prioritise improvements based on the issues found.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET'S BUILD A BETTER BUYING EXPERIENCE",
    h2: "Does your online store communicate the value of what you sell?",
    body:
      "Tell us about your products, your customers and the questions buyers ask before placing an order. We'll help you plan the right ecommerce platform, product experience and features for your business.",
    cta: {
      label: "Discuss Your Ecommerce Project",
      source: "mumbai-ecom-final",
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
    footerLine: "Bixeltek · Ecommerce Website Development · Serving Mumbai, India",
  },

  /* ───────────── RELATED INDUSTRIES ───────────── */
  personas: {
    eyebrow: "INDUSTRIES WE SERVE",
    h2: "Ecommerce experiences for businesses with something worth showing.",
    intro:
      "We work with businesses that need their products, brand and buying experience to come together online. The features depend on what you sell and what your customers need to decide.",
    items: [
      {
        icon: "gem",
        who: "Jewellery and precious-goods businesses",
        start:
          "Present product details, materials, dimensions, images and relevant certification information with enquiry and purchase options.",
      },
      {
        icon: "shirt",
        who: "Fashion, apparel and footwear brands",
        start:
          "Build collections, size guides, product variants, fit information and mobile shopping journeys.",
      },
      {
        icon: "shopping-bag",
        who: "Leather, accessories and lifestyle brands",
        start:
          "Show craftsmanship, materials, product dimensions, finishes and customisation options clearly.",
      },
      {
        icon: "store",
        who: "Retailers and established trading businesses",
        start:
          "Bring an existing catalogue online with structured collections, clear pricing, delivery information and order management.",
      },
      {
        icon: "rocket",
        who: "D2C and consumer brands",
        start:
          "Create a distinctive storefront with product education, bundles, customer accounts and retention-ready features.",
      },
      {
        icon: "factory",
        who: "Manufacturers and product suppliers",
        start:
          "Organise product catalogues, business enquiries, bulk purchasing and custom ordering where needed.",
      },
      {
        icon: "globe",
        who: "Export-oriented product businesses",
        start:
          "Prepare product information, international enquiries, market-specific content and supported shipping journeys.",
      },
      {
        icon: "briefcase-business",
        who: "Multi-brand and corporate sellers",
        start:
          "Support multiple product ranges, customer groups, structured pricing and connected business workflows.",
      },
    ],
  },

  /* ───────────── IMPLEMENTATION FLAGS ───────────── */
  flags: [
    {
      id: "M1",
      kind: "CONFIRM",
      where: "seo",
      note:
        "Keyword targets are strategic candidates, not verified search-volume figures. Validate primary and secondary terms using Keyword Planner, Search Console or Semrush before final SEO sign-off.",
    },
    {
      id: "M2",
      kind: "CONFIRM",
      where: "local",
      note:
        "Mumbai City and Mumbai Suburban industry references must remain geographically accurate. Zaveri Bazaar, Lalbaug and Girgaon are jewellery hubs; Dharavi and Deonar are leather-product hubs; BKC and SEEPZ are part of the wider gems and jewellery ecosystem. Do not imply Bixeltek has offices or clients in these areas.",
    },
    {
      id: "M3",
      kind: "CONFIRM",
      where: "proof",
      note:
        "Verify both case-study routes and the exact published project descriptions before launch. OMA and Guerr are Bixeltek project examples, not Mumbai client claims.",
    },
    {
      id: "M4",
      kind: "CONFIRM",
      where: "scope, india, faq",
      note:
        "Confirm the payment, shipping, inventory, accounting, CRM and ERP integrations Bixeltek currently supports. Do not promise integrations before checking provider APIs and access.",
    },
    {
      id: "M5",
      kind: "CONFIRM",
      where: "hero, faq, finalCta",
      note:
        "Bixeltek is based in Hyderabad. Use 'serving Mumbai remotely from Hyderabad'. Do not claim a Mumbai office, local team or local client portfolio.",
    },
    {
      id: "M7",
      kind: "CONFIRM",
      where: "all",
      note:
        "Validate all nested properties against the current EcommerceCityPage type and the Mumbai page renderer before merging. This content follows the Hyderabad data structure but has not been compiled against the project.",
    },
  ],
};

export default mumbaiEcommerce;
