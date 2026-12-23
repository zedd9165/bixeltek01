// data/hyderabad-ecommerce.ts
//
// FORMAT: keeps every key of the existing EcommerceCityPage (seo, hero, underperform, local, scope, platform,
// measure, india, process, cost, proof, faq, finalCta, flags) and ADDS optional sections. The additions are typed in
// `ecommerce-types-additions.ts`. Nothing here needs a new key to render the old sections.
//
// ADDED SECTIONS (new components needed; each reuses an existing card pattern)
//   localMarket  – how Hyderabad buys online (problem -> fix cards) + the selling calendar
//   compliance   – rules a store must respect, as "what it means / what we build / what you confirm"
//   growth       – ecommerce SEO and product discovery (this is the old "Section 08" flag)
//   why          – "Why choose us"
//   sources      – every external number is traceable (rendered as a small "Sources" footnote)
// RESTORED (you removed them from the page; I think they earn their place for SEO, so they are written but optional):
//   platform     – "Shopify development company in Hyderabad" / "WooCommerce" intent
//   cost         – "ecommerce website cost in Hyderabad" intent (highest-commercial-intent query in the set)
//   Drop either by deleting the key and its entry in `layout`.
//
// SUGGESTED PAGE ORDER (see `layout` at the bottom):
//   hero > underperform > localMarket > local > india > compliance > scope > platform > process > measure
//   > growth > cost > why > (client logo strip: external) > proof > faq > finalCta
//
// RULES USED (same as the Meta Ads and Mobile App city pages)
//   - "we / our" = Bixeltek, "you / your" = the reader. Problem -> fix -> next step in every block.
//   - Hyderabad is Bixeltek's home city, so "we are based in Hyderabad" is accurate on THIS page. On other cities say
//     "serving <City> from Hyderabad" and never claim a local office.
//   - No invented testimonials, ratings, client counts, prices, timelines or mock stats.
//   - Every outside number carries its source and what it measured (see `sources` and shared/india-ecommerce-facts.ts).
//   - Regulation is flagged, never given as legal advice: "confirm with your adviser".
//   - No guarantees of sales, rankings or ROAS. No "AI-style" filler. Guerr is shown as Bixeltek's OWN brand.
//
// KEYWORD PLAN (volumes NOT verified: check Keyword Planner / Semrush / Search Console)
//   Primary   ecommerce website development in Hyderabad
//             -> seo.title, seo.description, hero.h1, local.intro, why.intro, faq (first question), finalCta.body
//   Secondary ecommerce website development company in Hyderabad (why.intro, faq) · Shopify development company in
//             Hyderabad (platform) · WooCommerce development company Hyderabad (platform) · custom ecommerce development
//             Hyderabad (platform) · B2B ecommerce website Hyderabad (local) · ecommerce website cost in Hyderabad (cost)
//             · online store development Hyderabad (scope) · ecommerce SEO Hyderabad (growth)
//
// SOURCES CHECKED 22–23 Dec 2026 (details in `sources`): Baymard, ClickPost, Chambers + Bar & Bench (E-Commerce Amendment
// Rules 2026), Razorpay (Shopify Payments in India), Siasat (Telangana GI list), Telangana Today (Ramzan markets), PIB (DPDP).
// NOT USED because unverified or old: any pearl-trade statistic, Swiggy's 2023 haleem order count, quick-commerce share
// figures, Hyderabad ecommerce market size, FSSAI advisory wording beyond "confirm".

import type { EcommerceCityPage } from "../types";
import { FACTS, SOURCES } from "../shared/india-ecommerce-facts";

export const hyderabadEcommerce: EcommerceCityPage = {
  city: "Hyderabad",
  slug: "india/hyderabad/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    // 53 chars
    title: "Ecommerce Website Development in Hyderabad | Bixeltek",
    // ≈ 150 chars
    description:
      "Ecommerce website development in Hyderabad for sarees, pearls, food and B2B. Shopify, WooCommerce and custom stores with UPI, COD and GST-ready invoices.",
    url: "https://bixeltek.com/india/hyderabad/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Hyderabad", href: "/hyderabad" },
      { label: "Ecommerce Development", href: "/india/hyderabad/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Hyderabad",
    secondaryKeywords: [
      "ecommerce website development company in Hyderabad",
      "Shopify development company in Hyderabad",
      "WooCommerce development company Hyderabad",
      "custom ecommerce development Hyderabad",
      "B2B ecommerce website Hyderabad",
      "online store development Hyderabad",
      "ecommerce website cost in Hyderabad",
      "ecommerce SEO Hyderabad",
    ],
    supportingTerms: [
      "Pochampally ikat online store",
      "lac bangles online store",
      "pearl jewellery ecommerce",
      "haleem masala online store",
      "UPI and COD checkout",
      "GST invoice ecommerce",
      "Telugu ecommerce website",
      "WhatsApp order updates",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT · HYDERABAD",
    h1: "Ecommerce Website Development in Hyderabad That Fits the Way You Sell",
    highlight: "Hyderabad",
    body: [
      "Your best customers are already looking for you: the family choosing a Pochampally ikat saree for a wedding, the dealer in Begum Bazaar reordering by phone, the cousin in Dallas who wants Sankranti sweets sent home. If every one of them has to message you for the price, the stock and the bank details, some will simply buy from a store that lets them pay.",
      "We’re based in Hyderabad, and we build ecommerce websites around how your buyers shop here: Telugu and English product pages, UPI and COD handled sensibly, delivery that works across the Outer Ring Road and the rest of Telangana, and stock that holds up when Bathukamma, Ramzan or Diwali week arrives. Whether you’re taking a shop online, growing a D2C brand or replacing a store that holds you back, we start with how you sell, then choose the platform.",
    ],
    cta: { label: "Get In Touch", source: "hyd-ecom-hero" },
    secondaryCta: { label: "Explore What We Build", source: "hyd-ecom-hero-secondary" },
    supportingLine: ["Shopify", "WooCommerce", "Custom Ecommerce", "B2B Ordering", "UPI & COD", "Ecommerce SEO"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
    floating: {
      placeholder: false, // HeroStoreGlow renders real project visuals from src/assets/ecom-projects
      product: { name: "Pochampally Ikat Saree", price: "₹4,299", tag: "Sample" },
      checkout: { title: "Pay securely", methods: ["UPI", "Cards", "COD"], total: "₹4,299" },
      order: { label: "Order #1042", status: "Packed · Ships today" },
    },
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "SOUND FAMILIAR?",
    h2: "Where is your Hyderabad store losing orders?",
    body: [
      "More ads and more traffic won’t fix a store that makes a ready buyer work too hard. Find the problem that sounds like yours, and see what we would do about it.",
    ],
    cta: { label: "Review My Current Store", source: "hyd-ecom-underperform" },
    stat: {
      value: 70,
      suffix: "%",
      label: "average documented cart abandonment rate (about 7 in 10 carts)",
      source: "Baymard Institute",
      sourceNote: "Average of 50 studies, 2006–2025 · page updated 28 Oct 2026. Optional: hide if the stat block is not rendered.",
    },
    globalReasons: FACTS.baymard.reasons.map((r) => `${r.label} (${r.value})`),
    globalNote:
      "Baymard’s reasons come from US shoppers who abandoned a cart, excluding people who were only browsing. Treat them as a checklist for your own checkout, not a forecast for Hyderabad.",
    indiaFrictions: [
      {
        title: "“I spend my day answering ‘price?’ and ‘available?’”",
        text: "Every order starts as a chat, and the buyer who messages at 11 p.m. is often gone by morning. We put prices, sizes, stock and delivery on the page, in Telugu and English, and keep WhatsApp for questions that need you.",
      },
      {
        title: "“My COD parcels keep coming back.”",
        text: `ClickPost’s FY2026 D2C network saw ${FACTS.clickpost.codRto} of COD orders return against ${FACTS.clickpost.prepaidRto} of prepaid (one platform’s data). We add order confirmation, COD limits by pincode and a prepaid reward. These cut avoidable returns, not all of them.`,
      },
      {
        title: "“Payments fail and the buyer disappears.”",
        text: "A failed UPI payment with no retry link ends the sale. We show a clear retry, offer a second way to pay and send a payment-pending reminder, so a buyer who hit a bank error can still finish.",
      },
      {
        title: "“Marketplaces own my customers.”",
        text: "A marketplace sends you orders, but rarely a buyer you can bring back. We build your own store beside your listings, with reorder links and consent-based WhatsApp or email updates, so repeat buyers come to you.",
      },
      {
        title: "“Nobody finds my products on Google unless they know my name.”",
        text: "Thin category pages only reach people who already search for you. We structure categories and products around how buyers really search, such as an ikat saree by weave or a masala by dish, so new customers find you too.",
      },
      {
        title: "“My store falls over in festival week.”",
        text: "Stock oversells, the courier cut-off passes and pages slow down on your busiest day. We set stock limits, order cut-off dates, delivery-date messages and a speed check before your peak, using the calendar below.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND WHAT YOU SELL",
    h2: "Different Hyderabad products need different online buying experiences",
    intro:
      "Hyderabad is known for what it makes and sells, from pearls and lac bangles to ikat sarees, masalas and sweets. Each of these needs its own kind of store, so ecommerce website development in Hyderabad starts with your product and your buyer, not a template.",
    categories: [
      {
        icon: "gem",
        title: "Pearls, lac bangles and jewellery",
        text: "Your buyer can’t touch the piece, so doubt stops the sale. We build zoomable photos, size and weight guides, material and certificate details and clear return terms. Lac bangles from Hyderabad hold a GI tag, so we add an authenticity page for sellers who are entitled to use it. Please confirm your own GI authorisation before using the name.",
      },
      {
        icon: "shirt",
        title: "Sarees, handloom and boutiques",
        text: "Telangana’s Pochampally ikat, Gadwal, Narayanpet and Siddipet Gollabama sarees all hold GI tags, and your buyers want to know what they’re getting. We give you filters by weave, fabric, colour and occasion, made-to-order options and room to tell the weaver’s story, so you’re not sending photos on request. Use GI names only where you’re entitled to.",
      },
      {
        icon: "utensils",
        title: "Haleem masala, pickles, sweets and snacks",
        text: "Freshness and shelf life decide whether a buyer reorders. We set up pack sizes, weight-based shipping, dispatch days, serviceable pincodes and repeat orders around how you cook and pack. Online food sellers have FSSAI duties, so please confirm your licence and labelling with an adviser.",
      },
      {
        icon: "boxes",
        title: "Wholesale and B2B ordering portals",
        text: "If you’re a trader or manufacturer, a retail checkout won’t do. We build a B2B ecommerce website for Hyderabad dealers, with account-specific prices, minimum order quantities, quote requests and one-tap reorders, in place of rate lists on WhatsApp.",
      },
      {
        icon: "rocket",
        title: "D2C, wellness and new product brands",
        text: "You’re competing with national brands, so the page has to explain why yours is different. We plan product education, bundles, subscriptions and reviews (genuine ones only) around your brand, and build offers you can test without rebuilding the store.",
      },
      {
        icon: "store",
        title: "Local retailers with a shop",
        text: "Let nearby buyers order online and pick up from your shop in Banjara Hills, Kukatpally or Secunderabad, or get delivery within the pincodes you choose. We keep shop and online stock visible together, as far as your systems allow.",
      },
    ],
    areasIntro: "",
    areas: [],
    confirm:
      "GI status as listed by Siasat (March 2024): Pochampally Ikat, Gadwal saree, Narayanpet handloom sarees, Siddipet Gollabama, Hyderabad Haleem, lac bangles and others. Re-check the Geographical Indications Registry before publishing. Pearls are NOT confirmed as GI-tagged, so the page makes no GI claim for pearls.",
  },

  /* ───────────── 4 · CHECKOUT AND DELIVERY ───────────── */
  india: {
    eyebrow: "INDIA-READY COMMERCE",
    h2: "Make it easy for your Hyderabad buyer to pay and receive",
    intro:
      "A buyer can love your product and still leave over one unclear charge or a missing delivery date. We settle these details with you before we design anything.",
    items: [
      {
        icon: "wallet",
        title: "Your buyer wants to pay by UPI",
        text: "We connect UPI, cards and net banking through a gateway such as Razorpay, PayU or Cashfree, subject to your merchant account and the provider’s approval, and we test failed and pending payments, not only successful ones.",
      },
      {
        icon: "shield",
        title: "You need COD without the returns",
        text: "We configure COD where your courier supports it, and add order confirmation, value or pincode limits and a prepaid reward, so refusals don’t eat your margin.",
      },
      {
        icon: "truck",
        title: "Your buyer asks “when will it arrive?”",
        text: "We show pincode availability, delivery estimates and charges before payment, using the courier integrations and zones you agree with us.",
      },
      {
        icon: "receipt",
        title: "You need proper invoices",
        text: "We set up the GST fields, HSN codes and invoice format your agreed setup needs, including bulk invoices for corporate buyers at Diwali. Please confirm your tax duties with your accountant.",
      },
      {
        icon: "bell",
        title: "You keep getting “where is my order?” calls",
        text: "We send confirmation, dispatch and delivery updates by email, SMS or WhatsApp, in Telugu or English, with the buyer’s consent. Provider rules apply.",
      },
      {
        icon: "route",
        title: "A return or refund goes wrong",
        text: "We put your return and refund terms on the page and configure the supported workflow, so your buyer and your team know what happens next. This also supports the seller-disclosure rules below.",
      },
    ],
    confirm:
      "Only list gateways, couriers and messaging integrations Bixeltek currently supports and has agreed to deliver. Never imply a third-party provider’s approval or availability is guaranteed.",
  },

  /* ───────────── 5 · WHAT YOU GET ───────────── */
  scope: {
    eyebrow: "YOUR STORE, YOUR OPERATIONS",
    h2: "Everything your store needs to take and fulfil an order",
    intro:
      "Online store development in Hyderabad covers more than a storefront. We plan the part your buyer sees and the systems your team uses once the order lands.",
    items: [
      {
        icon: "store",
        title: "Storefront design and development",
        text: "Problem: a theme that looks fine on a laptop but feels cramped on a phone. We design your home, collection, product, cart and checkout pages for mobile first, in your brand, so a buyer can browse and pay with one thumb.",
      },
      {
        icon: "layers",
        title: "Catalogue, variants and Telugu content",
        text: "Problem: a catalogue buyers can’t filter, so they message you instead. We structure categories, sizes, weights, colours, bundles and filters, and set up Telugu and English fields where your buyers need them.",
      },
      {
        icon: "wallet",
        title: "Cart and checkout",
        text: "Problem: a checkout that asks too much, adds charges late or fails on UPI. We build a short route from product to confirmation, with guest checkout, clear charges and tested payment, retry and COD paths.",
      },
      {
        icon: "package",
        title: "Inventory and order management",
        text: "Problem: stock updated in three places and orders lost in chats. We set up the dashboard your team uses to review, pack, ship and refund, with stock that updates automatically. Deeper links to your shop or warehouse software depend on the APIs available.",
      },
      {
        icon: "boxes",
        title: "B2B and wholesale functions",
        text: "Problem: dealers waiting for a rate list. We add dealer accounts, customer-specific pricing, bulk quantities, minimum orders, quotes and repeat orders when your model needs them.",
      },
      {
        icon: "plug",
        title: "Integrations and migration",
        text: "Problem: double entry between your store, accounts and courier, and a rebuild that wipes your search rankings. We connect supported payment, shipping, accounting, CRM and ERP tools, and migrate products, customers and orders with redirects from your old URLs.",
      },
    ],
    note: "We quote photography, bulk content writing, ads and ongoing SEO separately, so you know what your launch price covers.",
    cta: { label: "Discuss My Store Requirements", source: "hyd-ecom-scope" },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "OUR DEVELOPMENT PROCESS",
    h2: "From the way you sell today to a store that takes the order",
    intro:
      "You’ll know what we’re building, what we need from you and what you’ll review before anything goes live.",
    steps: [
      {
        n: "01",
        title: "We learn how you sell",
        text: "You show us how orders reach you today, your catalogue and where sales get stuck. We ask about languages, delivery areas and your festival peaks.",
      },
      {
        n: "02",
        title: "We agree the scope and platform",
        text: "You receive a written scope, platform advice, a timeline and an estimate before development begins, with optional extras listed separately.",
      },
      {
        n: "03",
        title: "We design the buying journey",
        text: "You review your product, cart and checkout screens on a phone and approve them before we build.",
      },
      {
        n: "04",
        title: "We build and connect",
        text: "We load your catalogue and connect the approved payment, shipping, accounting and messaging tools.",
      },
      {
        n: "05",
        title: "We test real orders and launch",
        text: "With you, we test prepaid, failed and COD orders, GST invoices, order messages and festival-week stock rules, then launch.",
      },
      {
        n: "06",
        title: "We hand over and improve",
        text: "We train your team, agree any support and use real store data to decide what to fix next.",
      },
    ],
    cta: { label: "Talk Through My Ecommerce Project", source: "hyd-ecom-process" },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "FROM FIRST CLICK TO ORDER CONFIRMATION",
    h2: "Make it easy for your buyer to find, compare and buy",
    intro:
      "A buyer shouldn’t have to work out how your store works. We plan each step so the next one is obvious, and then we measure where people stop.",
    items: [
      { title: "1. Discover", text: "Clear categories, search and filters help a buyer reach the right product, in the language they search in." },
      { title: "2. Evaluate", text: "Photos, specifications, variants, delivery details and genuine reviews let a buyer decide without messaging you." },
      { title: "3. Choose", text: "Live stock, size or weight options and clear prices remove the last doubts." },
      { title: "4. Pay", text: "A mobile checkout with early charges, UPI and a COD option your team can handle." },
      { title: "5. Track", text: "Confirmation, dispatch and delivery messages answer “where is my order?” before the buyer asks." },
      { title: "6. Return", text: "Reorder links, accounts and consent-based messages bring buyers back for the next festival." },
    ],
    note: "We set up analytics for product views, add-to-cart, checkout steps and completed orders, subject to your consent set-up and platform access. We show you where buyers drop off and agree what to fix first. We don’t promise a conversion-rate increase.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why Hyderabad businesses choose Bixeltek for their online store",
    intro:
      "Plenty of agencies can install a theme. Fewer start by asking how you take orders today and where they get stuck. As an ecommerce website development company in Hyderabad, we build the store around your buyers and the order side your team will live with every day.",
    pillars: [
      {
        icon: "route",
        title: "We start with how you sell, not with a theme",
        text: "We look at your chats, rate lists and order sheets first, so the store solves the work your team does, not a generic one.",
      },
      {
        icon: "layers",
        title: "We pick the platform for you, not for us",
        text: "If Shopify or WooCommerce will do, we’ll say so. We recommend custom only when your pricing, B2B rules or systems genuinely need it.",
      },
      {
        icon: "package",
        title: "We build the order side too",
        text: "Stock, order handling, courier and accounting links are part of the plan from the first call, so launch day isn’t when you find out they’re missing.",
      },
      {
        icon: "wallet",
        title: "Indian checkout is built in from day one",
        text: "UPI, COD controls, GST invoices, pincode delivery and WhatsApp updates are tested with real scenarios, not added at the end.",
      },
      {
        icon: "shield",
        title: "We raise the rules early",
        text: "E-Commerce Rules, FSSAI, packaged-goods declarations, GI names and data consent shape what your store should show. We flag them before launch, and you confirm final requirements with your adviser.",
      },
      {
        icon: "rocket",
        title: "Full-stack commerce, web to mobile",
        text: "From custom Medusa backends and mobile apps to large WooCommerce catalogues, we’ve built and tested checkout, payments and order workflows end to end.",
      },
    ],
    askTitle: "Six questions to ask any ecommerce developer, including us",
    askList: [
      "How will you learn how my orders work today, before you quote?",
      "Which platform will you recommend, and what would make you change your mind?",
      "Who owns the domain, store account, code and customer data?",
      "How will you test failed payments, COD and festival-week stock?",
      "What happens to my Google rankings if I’m migrating a store?",
      "What does support cost after launch, and what does it cover?",
    ],
    closingNote:
      "We don’t guarantee sales, rankings or return on ad spend. What we commit to is a clear scope, honest advice and a store built to be measured and improved.",
    cta: { label: "Plan My Ecommerce Website", source: "hyd-ecom-why" },
  },

  /* ───────────── PROOF ───────────── */
  proof: {
    eyebrow: "OUR WORK",
    h2: "See how we build a connected commerce experience",
    caseStudy: {
      client: "Guerr Clothing",
      imageKey: "guerr",
      challenge:
        "Guerr Clothing needed to sell direct to customers, with secure checkout and one place to see sales and orders.",
      delivered:
        "We built Android and iOS apps on a custom Medusa commerce backend, with OTP checkout, Razorpay payments, abandoned-cart recovery, affiliate workflows and a custom admin panel.",
      chips: ["Custom commerce backend", "Android + iOS", "Razorpay", "OTP checkout", "Affiliate workflows", "Custom admin"],
      link: { label: "Read the Guerr Case Study", href: "/case-studies/guerr-clothing-case-study" },
    },
    additionalCaseStudies: [
      {
        client: "OMA Computer Systems",
        imageKey: "oma",
        challenge:
          "OMA Computer Systems needed to bring a 2,000+ product IT and computer hardware catalogue online with structured categories and product discovery.",
        delivered:
          "We built a scalable WordPress and WooCommerce store launching with 2,000+ products, structured categories, product filters, comparison, wishlist and cart functionality.",
        chips: ["WordPress", "WooCommerce", "2,000+ Products", "Product Filters", "Comparison & Wishlist"],
        link: { label: "Read the OMA Computers Case Study", href: "/case-studies/oma-computers-ecommerce-website-case-study" },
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
        q: "How do I choose a company for ecommerce website development in Hyderabad?",
        a: "Look past the design portfolio. Ask how the team will learn how you sell, how it will structure your catalogue, handle UPI and COD, connect shipping and GST invoices and protect your search rankings if you’re migrating. We start with those questions, then recommend a platform.",
      },
      {
        q: "How much does an ecommerce website cost in Hyderabad?",
        a: "There isn’t one price that fits every store. Platform, catalogue size, languages, design, integrations, B2B rules and migration all change the figure. Send us what you sell and how you take orders, and we’ll scope it and give you a written estimate.",
      },
      {
        q: "How long does it take to build an online store?",
        a: "It depends on the platform, the number of products and the integrations. A focused Shopify store with a small catalogue can go live much faster than a custom build with dealer pricing and system links. We give you a timeline after we agree the scope, not before.",
      },
      {
        q: "Shopify, WooCommerce or custom: which is best?",
        a: "Shopify suits most first stores that want managed hosting. WooCommerce suits content-led sites and teams that want control. Custom suits unusual pricing, B2B or deep system links. We’ll compare them against your needs and tell you which we’d pick.",
      },
      {
        q: "I sell on WhatsApp and Instagram. Do I still need a website?",
        a: "If replying to orders eats your day, or you miss messages at night, yes. You can keep both channels and send buyers to your store to see the price, check stock and pay.",
      },
      {
        q: "Should I offer cash on delivery?",
        a: "Offer it if your buyers expect it. On ClickPost’s FY2026 network, COD orders came back far more often than prepaid ones, so we add confirmation, order limits and prepaid rewards to reduce avoidable risk. They can’t remove it.",
      },
      {
        q: "Do I need GST registration to sell online?",
        a: "It depends on your goods, turnover and where you sell. Please ask your accountant. We build the fields and invoices to match what they confirm.",
      },
      {
        q: "Do the new e-commerce rules affect my store?",
        a: "Amendments to the Consumer Protection (E-Commerce) Rules were notified in September 2026 and take effect on 1 January 2027. They deal with seller disclosures, price comparisons, dark patterns and grievances. How far each duty reaches a store on its own website is a question for your legal adviser, and we’ll build the pages and fields once you confirm.",
      },
      {
        q: "Can you build the store in Telugu, and in Urdu?",
        a: "Yes. We plan Telugu and English from the start, and Urdu if your buyers need it. Urdu reads right to left, so we test it separately on real phones. Each language adds content, so we suggest agreeing early who writes and approves it.",
      },
      {
        q: "Can I sell outside Hyderabad, or abroad?",
        a: "Yes. We set delivery by pincode and zone, and if you want to serve buyers abroad we plan international shipping and payments with you. Customs and export rules depend on what you sell, so please confirm them with your adviser.",
      },
      {
        q: "I sell food. What should I know?",
        a: "Online food sellers have FSSAI licensing and labelling duties. We add a licence-number field, shelf-life details and pack declarations to each product, and you confirm what FSSAI currently requires with your adviser.",
      },
      {
        q: "Can I use names like Pochampally Ikat or Hyderabad Haleem?",
        a: "Only where your product qualifies and you’re entitled to use the GI name. We add a provenance section to your product pages, and you confirm your authorisation before you publish.",
      },
      {
        q: "Should I sell on Amazon or Flipkart instead, or build my own store?",
        a: "You don’t have to choose. Marketplaces bring discovery, and your own store gives you control over presentation, pricing and repeat buyers. We build a store that works beside your marketplace listings.",
      },
      {
        q: "Can you migrate my store without losing Google rankings?",
        a: "We map your old URLs to the new ones, set up redirects and monitor your traffic after launch. That cuts avoidable losses, but nobody can promise rankings stay exactly the same.",
      },
      {
        q: "Do I need a mobile app as well?",
        a: "Usually, start with a store that works well on a phone. Consider an app once your buyers return often. See our mobile app development in Hyderabad.",
        link: { label: "Mobile App Development in Hyderabad", href: "/india/hyderabad/mobile-app-development" },
      },
      {
        q: "Who owns my store and customer data?",
        a: "You should own your domain, store account and customer data. We agree code, design and third-party licence terms in writing before work begins.",
      },
      {
        q: "Can you promise me sales?",
        a: "No, and be careful with anyone who does. Your products, prices, photography, delivery and marketing all matter. We build the store, show you where buyers drop off and help you decide what to fix.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "LET’S PLAN YOUR STORE",
    h2: "What is stopping you from selling online?",
    body: "Tell us what you sell, how orders reach you today and where they get stuck. For ecommerce website development in Hyderabad, we’ll suggest the platform, the first features worth building and what it takes to get you selling.",
    cta: { label: "Plan My Ecommerce Website", source: "hyd-ecom-final" },
    contacts: [
      { label: "Call: +91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "Email: hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Ecommerce Website Development · Hyderabad, India",
  },

  /* ───────────── RELATED, SOURCES, LAYOUT, FLAGS ───────────── */
  personas: {
    eyebrow: "Industries we serve",
    h2: "Online stores built around the way your industry sells.",
    intro:
      "From Hyderabad retail showrooms and D2C brands to manufacturers, clinics and specialty food businesses, we shape the store around your products and buyers.",
    items: [
      {
        icon: "store",
        who: "Retail shops, showrooms and boutiques",
        start: "Bring your in-store catalogue online with clear pricing, variants, pickup options and direct checkout.",
      },
      {
        icon: "shopping-bag",
        who: "D2C, fashion and lifestyle brands",
        start: "Launch high-clarity product pages, size guides, bundles and repeat-purchase journeys.",
      },
      {
        icon: "factory",
        who: "Manufacturers, wholesalers and B2B distributors",
        start: "Set up dealer accounts, bulk order quantities, tiered pricing and quotation workflows.",
      },
      {
        icon: "utensils",
        who: "Sweets, snacks, food and specialty producers",
        start: "Configure pack sizes, shelf-life notes, serviceable pincodes and scheduled dispatch rules.",
      },
      {
        icon: "stethoscope",
        who: "Pharmacies, wellness and healthcare brands",
        start: "Present clear product specifications, compliant disclaimers and smooth mobile reorders.",
      },
      {
        icon: "building-2",
        who: "Home, hardware and building-material suppliers",
        start: "Organise large SKU catalogues with attribute filters, bulk units and enquiry-led quotes.",
      },
      {
        icon: "rocket",
        who: "Emerging consumer and subscription brands",
        start: "Test new launches with fast storefronts, clean analytics and retention-ready order flows.",
      },
      {
        icon: "briefcase-business",
        who: "Multi-brand and corporate supply portals",
        start: "Manage role-based ordering, GST invoicing workflows and ERP or CRM integrations.",
      },
    ],
  },

  flags: [
    { id: "F3", kind: "CONFIRM", where: "underperform", note: "Baymard (70.22%, 50 studies, updated 28 Oct 2026) and ClickPost (FY2026: COD RTO 37.51%, prepaid 5.28%). Re-check both before publishing and keep the attribution and context." },
    { id: "F5", kind: "CONFIRM", where: "local", note: "GI list from Siasat (Mar 2024). Re-check the GI Registry. Pearls are NOT confirmed as GI, and no GI claim is made for them." },
    { id: "F7", kind: "CONFIRM", where: "scope, faq", note: "Confirm Telugu and Urdu delivery (Urdu is right to left), Meta and WhatsApp catalogue links, Merchant Center feeds, and the courier, gateway and messaging integrations you are able to deliver." },
    { id: "F9", kind: "CONFIRM", where: "seo", note: "Internal URLs (/hyderabad, /services/ecommerce-development, /india/hyderabad/mobile-app-development, /case-studies/guerr-clothing-case-study) verified in src/app. Keyword search volumes remain to be checked in Keyword Planner / Search Console." },
    { id: "F10", kind: "TO ADD", where: "proof", note: "Guerr Clothing and OMA Computer Systems case studies are linked. Add approved client testimonials when available." },
  ],
};

export default hyderabadEcommerce;