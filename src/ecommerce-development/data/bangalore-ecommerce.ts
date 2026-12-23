// data/bangalore-ecommerce.ts
//
// FORMAT: identical keys to data/hyderabad-ecommerce.ts (seo, hero, underperform, local, india, scope, process,
// measure, why, proof, faq, finalCta, personas, flags). No new key, so no new component is needed. Only the
// content changes. `local.areasIntro` and `local.areas` stay empty, as on the Hyderabad page.
//
// WHAT IS DIFFERENT FROM HYDERABAD (so this is not a city swap)
//   - POSITIONING: Hyderabad is Bixeltek's home city. Bangalore is served from Hyderabad. The page says so (hero,
//     why, faq) and never claims a Bangalore office, team or client.
//   - THE BANGALORE BUYER: shops on Flipkart, Myntra, Instamart-style apps every week, so expects a delivery promise
//     and speed. The first friction is that expectation, not "I answer 'price?' all day" (that was Hyderabad).
//   - PRODUCTS: Channapatna toys and the Dasara doll season (Gombe Habba), Mysore silk, Karnataka coffee, sandal
//     products, D2C brands, and B2B / engineering suppliers (Peenya). Hyderabad's pearls, ikat and haleem are gone.
//   - LANGUAGE: Kannada and English (Hindi, Tamil, Telugu on request). No Urdu / right-to-left angle on this page.
//   - LOGISTICS: stock often ships from the warehouse belts at Nelamangala, Hoskote and Bommasandra, not Medchal.
//   - CALENDAR: Ugadi, Ganesh Chaturthi, Dasara / Navaratri (Gombe Habba), Diwali. Hyderabad used Bathukamma / Ramzan.
//
// RULES USED (same as the Meta Ads, Mobile App and Hyderabad ecommerce pages)
//   - "we / our" = Bixeltek, "you / your" = the reader. Problem -> fix -> next step in every block.
//   - No invented testimonials, ratings, client counts, prices, timelines or mock stats.
//   - Every outside number carries its source and what it measured. Regulation is flagged, never legal advice.
//   - No guarantees of sales, rankings or ROAS. Guerr and OMA case studies are reused as written on the Hyderabad page.
//
// KEYWORD PLAN (volumes NOT verified: check Keyword Planner / Semrush / Search Console; also compare "Bangalore"
// and "Bengaluru", because "Bangalore" is the form used on this page and "Bengaluru" is in supportingTerms)
//   Primary   ecommerce website development in Bangalore
//             -> seo.title, seo.description, hero.h1, local.intro, why.intro, faq (first question), finalCta.body
//   Secondary ecommerce website development company in Bangalore (why.intro, faq) · Shopify development company in
//             Bangalore (faq, why) · WooCommerce development company Bangalore · custom ecommerce development
//             Bangalore · B2B ecommerce website Bangalore (local) · online store development Bangalore (scope)
//             · ecommerce website cost in Bangalore (faq) · ecommerce SEO Bangalore
//
// SOURCES CHECKED 23 Dec 2026 (header-only unless stated):
//   - IP India GI listings, Parliament reply on GIs, Karnataka.com and Star of Mysore: Channapatna Toys & Dolls,
//     Mysore Silk, Mysore Sandal Soap, Mysore Sandalwood Oil, Bidriware, Kasuti Embroidery, Coorg / Chikmagalur /
//     Bababudangiris Arabica Coffee carry GI tags. Mysore Pak was NOT used because the lists disagree.
//   - Deccan Herald: Mysore Silk and Channapatna imitations "continue to flourish", which supports the authenticity copy.
//   - The Hindu / Deccan Herald: Gombe Habba (Dasara doll display) is observed in homes across Bengaluru, shops took
//     bookings online and from relatives abroad.
//   - Cushman & Wakefield H1 2026 via Tribune: Bengaluru warehouse leasing rose 78% year on year to 3.1 million sq ft,
//     with the western corridor (Nelamangala, Dabaspete) 52% of leasing. Knight Frank names Hoskote–Narsapura and
//     Attibele–Bommasandra as the other logistics clusters. NOT printed on the page.
//   - Inc42 Datalabs: Bengaluru D2C brands raised about $3.4 Bn across 342 deals, 2015 to early 2026, second to
//     Delhi NCR. NOT printed (funding data goes stale).
//   - India Briefing: Peenya Industrial Area was designated Karnataka's 18th Special Investment Region on 9 Jun 2025.
//     Other sources give conflicting unit and employment counts for Peenya, so none are printed.
//   - GoodFirms (3 Aug 2026): 308 ecommerce companies listed in Bangalore. Used only for the word "hundreds".
//   - Baymard and ClickPost: same figures and context as the Hyderabad page (via shared/india-ecommerce-facts.ts).
//   - E-Commerce Amendment Rules 2026: reused from the Hyderabad page (notified Sep 2026, effective 1 Jan 2027).
//     Re-check before publishing.
// NOT USED because unverified or old: Bengaluru ecommerce market size, quick-commerce share figures, any delivery-time
// promise, any claim that a courier or 3PL serves a particular Bangalore pincode, Dunzo (no longer a safe example).

import type { EcommerceCityPage } from "../types";
import { FACTS, SOURCES } from "../shared/india-ecommerce-facts";

export const bangaloreEcommerce: EcommerceCityPage = {
  city: "Bangalore",
  slug: "india/bangalore/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    // 53 chars
    title: "Ecommerce Website Development in Bangalore | Bixeltek",
    // ≈ 152 chars
    description:
      "Ecommerce website development in Bangalore for D2C brands, crafts, coffee and B2B. Shopify, WooCommerce and custom stores with UPI, COD and GST invoices.",
    url: "https://bixeltek.com/india/bangalore/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Bangalore", href: "/bangalore" },
      { label: "Ecommerce Development", href: "/india/bangalore/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Bangalore",
    secondaryKeywords: [
      "ecommerce website development company in Bangalore",
      "Shopify development company in Bangalore",
      "WooCommerce development company Bangalore",
      "custom ecommerce development Bangalore",
      "B2B ecommerce website Bangalore",
      "online store development Bangalore",
      "ecommerce website cost in Bangalore",
      "ecommerce SEO Bangalore",
    ],
    supportingTerms: [
      "Channapatna toys online store",
      "Mysore silk saree online store",
      "filter coffee online store",
      "D2C brand website Bengaluru",
      "Kannada ecommerce website",
      "UPI and COD checkout",
      "GST invoice ecommerce",
      "WhatsApp order updates",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
  eyebrow: "ECOMMERCE DEVELOPMENT · BANGALORE",
  h1: "Build an Online Store That Bangalore Buyers Feel Confident Choosing",
  highlight: "Bangalore Buyers Feel Confident Choosing",
  body: [
      "Your customers here already order groceries in minutes and clothes in two days. When they land on your store, they judge it against those apps: is the price clear, does it say when it will arrive, can I pay with UPI? If the answer is “message us to find out”, a buyer who has plenty of alternatives will simply go and buy from one that tells them.",
      "We serve Bangalore businesses from our base in Hyderabad, in the same time zone, so calls fall in your working day. We build ecommerce websites around how your buyers shop: Kannada and English product pages, UPI and COD handled sensibly, delivery promises that match the stock you really hold, and a store that stays up when Ugadi, Ganesh Chaturthi, Dasara or Diwali week arrives. Whether you’re taking a shop online, scaling a D2C brand or replacing a store that holds you back, we start with how you sell, then choose the platform.",
    ],
    cta: { label: "Get In Touch", source: "blr-ecom-hero" },
    secondaryCta: { label: "Explore What We Build", source: "blr-ecom-hero-secondary" },
    supportingLine: ["Shopify", "WooCommerce", "Custom Ecommerce", "B2B Ordering", "UPI & COD", "Ecommerce SEO"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
    floating: {
      placeholder: false, // HeroStoreGlow renders real project visuals from src/assets/ecom-projects
      product: { name: "Single-Estate Filter Coffee, 500 g", price: "₹549", tag: "Sample" },
      checkout: { title: "Pay securely", methods: ["UPI", "Cards", "COD"], total: "₹549" },
      order: { label: "Order #1042", status: "Packed · Ships today" },
    },
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "SOUND FAMILIAR?",
    h2: "Where is your Bangalore store losing orders?",
    body: [
      "Sending more traffic to a store that makes a ready buyer work hard only makes the leak bigger. Find the problem that sounds like yours below, and see what we would change.",
    ],
    cta: { label: "Review My Current Store", source: "blr-ecom-underperform" },
    stat: {
      value: 70,
      suffix: "%",
      label: "average documented cart abandonment rate (about 7 in 10 carts)",
      source: "Baymard Institute",
      sourceNote: "Average of 50 studies, 2006–2025 · page updated 28 Oct 2026. Optional: hide if the stat block is not rendered.",
    },
    globalReasons: FACTS.baymard.reasons.map((r) => `${r.label} (${r.value})`),
    globalNote:
      "Baymard’s reasons come from US shoppers who abandoned a cart, excluding people who were only browsing. Treat them as a checklist for your own checkout, not a forecast for Bangalore.",
    indiaFrictions: [
      {
        title: "“Buyers expect app-speed delivery, and my store doesn’t say when it will arrive.”",
        text: "A buyer used to quick delivery will not guess. We show pincode availability, a delivery estimate and the shipping charge on the product page, based only on the couriers and dispatch times you can really keep. A slower honest date beats a fast promise you break.",
      },
      {
        title: "“Half the COD orders I ship never get accepted.”",
        text: `ClickPost’s FY2026 D2C network saw ${FACTS.clickpost.codRto} of COD orders return against ${FACTS.clickpost.prepaidRto} of prepaid (one platform’s data). We add order confirmation, COD limits by pincode and a prepaid reward. These cut avoidable returns, not all of them.`,
      },
      {
        title: "“I pay a marketplace for customers I can never contact.”",
        text: "Flipkart, Amazon and the quick-commerce apps send you orders, but rarely a buyer you can bring back, and they set the fees. We build your own store beside your listings, with reorder links and consent-based WhatsApp or email updates, so repeat buyers come to you.",
      },
      {
        title: "“Buyers can’t find the right product in my catalogue.”",
        text: "Whether you sell 40 coffees or 4,000 spare parts, a search that only understands your internal names sends people to WhatsApp. We structure categories, attributes and filters around how buyers search, including Kannada and English terms, so they reach the right item without asking.",
      },
      {
        title: "“Orders are for someone else, in another city or abroad.”",
        text: "Much of your festive buying is gifting: a daughter in Bengaluru sending a doll set to her parents, or a relative overseas ordering for the family. We build ship-to-another-address, gift messages and a delivery-by date at checkout, so the order is right the first time.",
      },
      {
        title: "“Dasara and Diwali week turn into a firefight.”",
        text: "Dasara dolls sell out in one weekend, Diwali gifts miss the courier cut-off, and the site slows exactly when most buyers arrive. We set stock limits, last-order dates, delivery-date messages and a load check ahead of each peak on your calendar.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND WHAT YOU SELL",
    h2: "Different Bangalore products need different online buying experiences",
    intro:
      "Bangalore sells far more than software. Its sellers range from Channapatna toys and Mysore silk to single-estate coffee, new D2C brands and engineering parts. Each needs its own kind of store, so ecommerce website development in Bangalore starts with your product and your buyer, not a template.",
    categories: [
      {
        icon: "gem",
        title: "Channapatna toys, crafts and festive dolls",
        text: "Your buyer can’t pick the piece up, and imitations are common, so doubt stops the sale. We build clear photos, material and finish details, age guidance and your story as the maker. Channapatna Toys & Dolls hold a GI tag, so we add an authenticity page for sellers who are entitled to use it. During Dasara, many households set up Gombe Habba doll displays, so we plan set builders, gifting and early order cut-offs. Toys for children have their own safety and labelling rules, so please confirm yours with an adviser.",
      },
      {
        icon: "shirt",
        title: "Mysore silk, handloom and sarees",
        text: "Mysore silk and several Karnataka weaves hold GI tags, and your buyers want to know what they’re getting. We give you filters by weave, fabric, zari, colour and occasion, care guidance, made-to-order options and room to tell the weaver’s story, so you’re not sending photos on request. Use GI names only where you’re entitled to.",
      },
      {
        icon: "utensils",
        title: "Filter coffee, spices and packaged food",
        text: "Freshness and repeat orders decide whether a buyer stays. Karnataka’s Coorg, Chikmagalur and Bababudangiris Arabica coffees hold GI tags, and your buyers also want roast date, grind and pack size. We set up subscriptions, weight-based shipping, dispatch days and serviceable pincodes around how you roast, cook and pack. Online food sellers have FSSAI duties, so please confirm your licence and labelling with an adviser.",
      },
      {
        icon: "boxes",
        title: "Engineering, industrial and B2B supply",
        text: "If you’re a manufacturer or distributor serving Peenya, Whitefield or Electronics City, a retail checkout won’t do. We build a B2B ecommerce website for Bangalore buyers, with account-specific prices, technical attributes and spec filters, minimum order quantities, quote requests and one-tap reorders, in place of PDF price lists and email chains.",
      },
      {
        icon: "rocket",
        title: "D2C and wellness brands up against national names",
        text: "You’re competing with well-funded national brands, and your buyer can compare you in seconds. The page has to explain why yours is different. We plan product education, bundles, subscriptions and reviews (genuine ones only) around your brand, and build offers you can test without rebuilding the store.",
      },
      {
        icon: "store",
        title: "Neighbourhood shops going online",
        text: "Let nearby buyers order online and pick up from your shop in Jayanagar, Malleswaram, Indiranagar or Koramangala, or get delivery within the pincodes you choose. We keep shop and online stock visible together, as far as your systems allow.",
      },
    ],
    areasIntro: "",
    areas: [],
    confirm:
      "GI status as listed in the IP India GI registry and a Parliament reply on GIs: Channapatna Toys & Dolls, Mysore Silk, Mysore Sandal Soap, Mysore Sandalwood Oil, Bidriware, Kasuti Embroidery, and Coorg, Chikmagalur and Bababudangiris Arabica Coffee. Re-check the Geographical Indications Registry before publishing. Mysore Pak was left out because published lists disagree. Toy safety rules were NOT researched, so the page only tells sellers to confirm theirs.",
  },

  /* ───────────── 4 · CHECKOUT AND DELIVERY ───────────── */
  india: {
    eyebrow: "CHECKOUT, ADDRESSES AND DELIVERY",
    h2: "Get the order from a Bangalore phone to a Bangalore doorstep without a call in between",
    intro:
      "Your buyers pay on their phones, live in apartments and expect a message before they have to ask. Each of these small details can cost you an order, so we settle them with you before we design a single page.",
    items: [
      {
        icon: "wallet",
        title: "Your buyer opens their UPI app and the payment hangs",
        text: "On mobile, most buyers pay through their UPI app, so we set up UPI intent, cards and net banking through a gateway such as Razorpay, PayU or Cashfree, subject to your merchant account and the provider’s approval. We test the awkward cases too: a pending payment, a failed one and a buyer who returns to the tab after switching apps.",
      },
      {
        icon: "shield",
        title: "A COD parcel is refused at the gate",
        text: "We switch COD on only where your courier supports it, then add an OTP or call confirmation, a value cap for first-time buyers and a small prepaid discount. That way you pay for fewer wasted trips. It reduces refusals; it can’t remove them.",
      },
      {
        icon: "truck",
        title: "The address says “Tower B, near the gate” and the courier gives up",
        text: "Most Bangalore deliveries go to apartment complexes and gated layouts. We add address fields for tower, flat, gate or security instructions and a landmark, plus a serviceable-pincode check before payment. Where your courier offers delivery slots, we show them, so the parcel doesn’t arrive when nobody can sign for it.",
      },
      {
        icon: "receipt",
        title: "A company in Whitefield or Electronics City asks for a GST invoice",
        text: "Corporate buyers, and Diwali gifting orders in particular, need your GSTIN, the buyer’s GSTIN and a proper tax invoice. We add a GSTIN field at checkout, the HSN codes and the invoice format your agreed setup needs. Please confirm what applies to you with your accountant.",
      },
      {
        icon: "bell",
        title: "Your buyer is already asking where the parcel is",
        text: "Confirmation, dispatch and out-for-delivery updates go out by email, SMS or WhatsApp in Kannada or English, only with the buyer’s consent. When a delivery date slips, the buyer hears from you first. Provider rules apply.",
      },
      {
        icon: "route",
        title: "A return turns into a second argument",
        text: "We publish your return, exchange and refund terms on the product page and configure the workflow your platform supports, such as a pickup request, an exchange before a refund, or store credit. Your buyer sees what happens next, and your team doesn’t have to explain it again. This also supports the disclosure rules covered in the FAQ.",
      },
    ],
    confirm:
      "Only list gateways, couriers and messaging integrations Bixeltek currently supports and has agreed to deliver. Never imply a third-party provider’s approval or availability is guaranteed. Do not name a courier or 3PL as serving a Bangalore pincode. Delivery slots and pickup scheduling depend on the courier’s own features.",
  },

  /* ───────────── 5 · WHAT YOU GET ───────────── */
  scope: {
    eyebrow: "WHAT WE BUILD FOR YOU",
    h2: "The storefront your buyer sees, and the order desk your team works from",
    intro:
      "Online store development in Bangalore only works if both halves are planned together. Below is what we build, and the problem each part is there to solve.",
    items: [
      {
        icon: "store",
        title: "A mobile storefront that stays quick on a busy network",
        text: "Problem: your buyers browse on phones, between meetings and on the commute, and a heavy page loses them before it loads. We design lean home, collection and product pages for mobile first, compress your images and test on mid-range phones, not only on a fast office laptop.",
      },
      {
        icon: "layers",
        title: "A catalogue and search that work in Kannada and English",
        text: "Problem: a buyer types “Chikkamagaluru coffee” or “Mysuru silk”, your catalogue says something else and the search returns nothing. We structure categories, attributes and filters, add spelling variants and synonyms, and set up Kannada and English fields wherever your buyers need them.",
      },
      {
        icon: "wallet",
        title: "A checkout for the first-time buyer and the regular",
        text: "Problem: a new buyer won’t create an account just to order, and a regular is annoyed at re-typing a long apartment address. We build guest checkout, saved addresses, one-tap reorder and clear totals, and test the payment, retry and COD routes before launch.",
      },
      {
        icon: "package",
        title: "An order desk that hands over cleanly to your warehouse",
        text: "Problem: orders are copied from chats into a sheet and the packing team works from yesterday’s stock. We set up an order dashboard for review, packing, shipping and refunds, with stock that updates automatically. If you ship from a warehouse or 3PL, we link it where the system offers an API, and tell you plainly where it doesn’t.",
      },
      {
        icon: "boxes",
        title: "A dealer and bulk portal for B2B buyers",
        text: "Problem: a purchase manager emails you for a quote and waits two days for a PDF. We build dealer logins, price tiers, minimum order quantities, spec sheets, request-for-quote forms and repeat-order lists, so buyers serve themselves and your sales team handles only the exceptions.",
      },
      {
        icon: "plug",
        title: "Links to your marketplace, accounts and old store",
        text: "Problem: the same product is updated in five places, and moving to a new platform wipes out the rankings you built. We connect supported accounting, shipping and CRM tools, such as Tally or Zoho Books where an integration exists, and keep marketplace listings in step where the channel allows it. When we migrate, we move your products, customers and orders and redirect your old URLs.",
      },
    ],
    note: "Photography, bulk copywriting, paid ads and ongoing SEO are quoted separately, so you can see exactly what your launch price includes.",
    cta: { label: "Discuss My Store Requirements", source: "blr-ecom-scope" },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "HOW A PROJECT RUNS",
    h2: "Working back from your busiest week to a launch date that holds",
    intro:
      "We plan backwards from your peak, whether that is Dasara, Diwali or a product launch, so the store is tested and live before it matters. We work remotely from Hyderabad, in your time zone, and you see designs and test builds as they happen.",
    steps: [
      {
        n: "01",
        title: "Order audit",
        text: "You walk us through the last few weeks of orders: where they arrived, what got stuck, which questions you answered again and again. We note your languages, delivery areas and peak dates.",
      },
      {
        n: "02",
        title: "Platform decision",
        text: "You get a written scope, our platform recommendation with the reasons, a timeline counted back from your peak, and an estimate. Anything optional is priced separately.",
      },
      {
        n: "03",
        title: "Catalogue and language map",
        text: "Before any design, we agree how products are named, grouped and filtered, and who writes and approves the Kannada and English text.",
      },
      {
        n: "04",
        title: "Design, build and connect",
        text: "You approve the product, cart and checkout screens on a phone. We then build the store and connect the approved payment, courier, accounting and messaging tools.",
      },
      {
        n: "05",
        title: "Dress rehearsal",
        text: "Together we run prepaid, failed, COD and GST-invoice orders, then trigger low stock and a spike in visitors, so any surprises show up before your customers do.",
      },
      {
        n: "06",
        title: "Launch and first review",
        text: "We go live, train your team and give you the first set of real numbers: where buyers drop off, which pages they leave from and what to fix first.",
      },
    ],
    cta: { label: "Talk Through My Ecommerce Project", source: "blr-ecom-process" },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "THE BUYER’S JOURNEY",
    h2: "Six moments where a Bangalore buyer decides to stay or leave",
    intro:
      "We design each moment on purpose, then measure it. If a step leaks, we want to see exactly where.",
    items: [
      { title: "1. Land", text: "The first screen says what you sell and for whom, and loads quickly on a phone, whether the buyer came from Instagram, Google or a friend’s link." },
      { title: "2. Browse", text: "Filters and search follow how people actually ask (by use, material, roast, size or budget), not how your stockroom is organised." },
      { title: "3. Trust", text: "Real photos, clear specifications, delivery details and genuine reviews answer the doubts a buyer would otherwise message you about." },
      { title: "4. Pay", text: "Charges are visible early, UPI is a tap away and a COD option exists where your team can handle it." },
      { title: "5. Wait", text: "Order, dispatch and delivery messages keep a nervous buyer informed, especially when the parcel is a gift." },
      { title: "6. Come back", text: "Reorder links, saved addresses and consent-based reminders make the next festival order easier than the first." },
    ],
    note: "We set up analytics for product views, add-to-cart, checkout steps and completed orders, subject to your consent set-up and platform access. You see where buyers leave and we agree together what to fix first. We don’t promise a specific conversion rate.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY CHOOSE BIXELTEK",
    h2: "Why Bangalore businesses choose us to build their online store",
    intro:
      "In a city with hundreds of agencies, a theme and a logo don’t set anyone apart. What matters is who asks the uncomfortable questions first: how are your orders handled today, where do they stall, and what will break on your busiest day? If you’re shortlisting an ecommerce website development company in Bangalore, test us on exactly that. This is how we handle ecommerce website development in Bangalore, serving you from Hyderabad.",
    pillars: [
      {
        icon: "route",
        title: "We audit your orders before we touch a theme",
        text: "We read how orders reach you today, through chats, calls, sheets or marketplaces, so the store removes the work your team actually repeats.",
      },
      {
        icon: "layers",
        title: "Platform advice that comes with its reasons",
        text: "Whether Shopify, WooCommerce or a custom build suits you, we explain why, and we tell you what would change our recommendation. Custom only when your pricing, B2B rules or systems demand it.",
      },
      {
        icon: "package",
        title: "Your warehouse, courier and accounts are in scope from the first call",
        text: "The store, the stock behind it and the books after it are planned as one system, so you don’t find the gaps on launch day.",
      },
      {
        icon: "wallet",
        title: "Tested on the failures your buyers really hit",
        text: "Pending UPI payments, refused COD parcels, apartment addresses and GST invoices are run as test cases, not left as assumptions.",
      },
      {
        icon: "shield",
        title: "Rules and labels raised before you publish",
        text: "E-Commerce Rules, FSSAI, packaged-goods and toy labelling, GI names and data consent all decide what a product page may say. We flag them early, and you confirm final requirements with your adviser.",
      },
      {
        icon: "rocket",
        title: "Remote, in your time zone, with the full stack behind it",
        text: "Our Hyderabad team works your hours, with shared designs, test builds and written updates. The same team has built a custom Medusa commerce backend with mobile apps and a 2,000-product WooCommerce catalogue, so one team can take you from store to app.",
      },
    ],
    askTitle: "Six things to test any ecommerce developer on, including us",
    askList: [
      "Can you show me how my first week of real orders would flow through the system?",
      "What would make you advise me against the platform I’m leaning towards?",
      "Who holds the logins, the code and the customer data when the project ends?",
      "What will break first on my busiest day, and how have you tested for it?",
      "How will my current Google rankings and marketplace listings be protected?",
      "What does support cost after launch, and what is and isn’t covered?",
    ],
    closingNote:
      "We can’t promise sales, rankings or ad returns, and you should be wary of anyone who does. What we do commit to is a written scope, straight advice and a store that’s built so you can see what’s working and fix what isn’t.",
    cta: { label: "Plan My Ecommerce Website", source: "blr-ecom-why" },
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
    eyebrow: "BEFORE YOU DECIDE",
    h2: "Still Got Questions?",
    items: [
      {
        q: "How do I choose a company for ecommerce website development in Bangalore?",
        a: "With so many agencies to pick from, judge them by their questions, not their templates. A good one will ask how orders reach you today, how your catalogue should be organised, how UPI and COD will be handled, how stock and GST invoices connect and, if you’re moving platforms, how your search rankings will be protected. We begin there, then recommend a platform.",
      },
      {
        q: "Do you have an office in Bangalore?",
        a: "No. We’re a Hyderabad team and we work with Bangalore businesses remotely, in the same time zone. Calls land inside your working day, and you get shared designs, test builds and written updates throughout the project.",
      },
      {
        q: "What does an ecommerce website cost in Bangalore?",
        a: "There’s no single figure, because platform, catalogue size, languages, design, integrations, B2B pricing rules and migration each change it. Tell us what you sell and how orders arrive, and we’ll send a written scope and estimate.",
      },
      {
        q: "How long will it take?",
        a: "A small Shopify store with a tidy catalogue can be live far sooner than a custom build with dealer pricing and system links. We give you dates after we’ve agreed the scope, counted back from your next peak, such as Dasara or Diwali.",
      },
      {
        q: "Shopify, WooCommerce or a custom build?",
        a: "Shopify suits most first stores that want managed hosting. WooCommerce suits content-heavy sites and teams who want more control. Custom suits unusual pricing, B2B ordering or deep system links. We’ll weigh them against your needs and tell you which one we’d choose.",
      },
      {
        q: "I sell through Instagram and WhatsApp. Is a website worth it?",
        a: "If answering “price?” and “is it available?” takes up your day, yes. Keep those channels and send buyers to a store where they can see the price, check stock and pay without waiting for your reply.",
      },
      {
        q: "I’m on Amazon, Flipkart or a quick-commerce app. Do I still need my own store?",
        a: "Marketplaces bring discovery and set their own fees and rules, while your own store gives you control over your brand, pricing and repeat buyers. You don’t have to pick one. We build the store to sit beside your marketplace listings.",
      },
      {
        q: "Should I offer cash on delivery?",
        a: "If your buyers expect it, yes, but go in knowing the cost. On ClickPost’s FY2026 network, COD orders were returned many times more often than prepaid ones. We add confirmation, order limits and a prepaid incentive to trim avoidable returns, though none of them removes the risk.",
      },
      {
        q: "Do I need GST registration to sell online?",
        a: "The answer turns on your goods, your turnover and your buyers’ locations, so your accountant is the right person to ask. Once you have their answer, we configure tax fields and invoices to match it.",
      },
      {
        q: "Will the new e-commerce rules change my store?",
        a: "Amendments to the Consumer Protection (E-Commerce) Rules were notified in September 2026 and take effect on 1 January 2027, covering seller disclosures, price comparisons, dark patterns and grievances. Whether a given duty applies to a store on your own website is a question for your legal adviser. Once you confirm, we’ll build the pages and fields.",
      },
      {
        q: "Can the store be in Kannada as well as English?",
        a: "Yes. We plan Kannada and English from the start, and Hindi, Tamil or Telugu if your buyers need them. We test Kannada script on real phones, and since each language adds content, we suggest agreeing early who writes and approves it.",
      },
      {
        q: "Can I ship to buyers outside Bangalore, or abroad?",
        a: "Yes. We set delivery by pincode and zone. If relatives overseas order festival gifts for family here, or you want to serve buyers abroad, we plan international shipping and payments with you. Customs and export rules depend on what you sell, so please confirm them with your adviser.",
      },
      {
        q: "I sell coffee, snacks or other packaged food. What should I know?",
        a: "Online food sellers have FSSAI licensing and labelling duties. We add a licence-number field, roast or packing date, shelf-life details and pack declarations to each product page. What FSSAI currently requires is something to confirm with your adviser.",
      },
      {
        q: "I sell toys for children. What should I know?",
        a: "Toys sold to children come under their own safety and labelling requirements. We add fields for age range, materials and any declarations a product page needs, and you check with your adviser which of them apply to you.",
      },
      {
        q: "Can I call my product “Channapatna” or “Mysore Silk”?",
        a: "Only if your product genuinely qualifies and you’re entitled to use the registered name. We give each such product a provenance section, and you confirm your authorisation before the page goes live.",
      },
      {
        q: "I’m on an old store. Can you move me without losing my Google traffic?",
        a: "Yes, as far as anyone can. We match every old address to a new one, redirect it, and track your search traffic for weeks afterwards. That cuts avoidable losses, but no one can promise your rankings will be untouched.",
      },
      {
        q: "When do I need a mobile app?",
        a: "Get the phone experience of your website right first. An app starts to make sense once buyers return often enough to justify one. Read about our mobile app development in Bangalore.",
        link: { label: "Mobile App Development in Bangalore", href: "/india/bangalore/mobile-app-development" },
      },
      {
        q: "Who owns the store and the customer data?",
        a: "You do, for the domain, the store account and the customer list. Before work begins, we put in writing who owns the code and design and which third-party licences apply.",
      },
      {
        q: "Can you guarantee sales?",
        a: "No. Sales depend on your product, price, photos, delivery speed and marketing as much as on the website. What we can do is build the store properly and show you where buyers leave, so your next fix is based on data.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "TELL US WHAT YOU SELL",
    h2: "Ready to take your Bangalore customers online?",
    body: "Send us what you sell, how orders reach you today and where they get stuck. For ecommerce website development in Bangalore, we’ll come back with a platform recommendation, the first features worth building and a realistic route to launch before your next peak.",
    cta: { label: "Plan My Ecommerce Website", source: "blr-ecom-final" },
    contacts: [
      { label: "Call: +91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "Email: hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Ecommerce Website Development · Serving Bangalore from Hyderabad, India",
  },

  /* ───────────── RELATED, SOURCES, LAYOUT, FLAGS ───────────── */
  personas: {
    eyebrow: "Who we build for",
    h2: "A different store for every kind of Bangalore seller.",
    intro:
      "Bangalore sells everything from toys and silk to coffee, electronics and industrial parts. Wherever you start, we shape the store around your product and the way your buyer decides.",
    items: [
      {
        icon: "rocket",
        who: "D2C and subscription brands",
        start: "Stand out from national brands with sharper product pages, bundles, subscriptions and reorder flows you can test and improve.",
      },
      {
        icon: "shopping-bag",
        who: "Silk, handloom and fashion labels",
        start: "Filter by weave, fabric and occasion, add size and care guides, and make made-to-order and return terms clear.",
      },
      {
        icon: "utensils",
        who: "Coffee roasters, tea, spice and snack makers",
        start: "Set pack sizes, grind and roast dates, subscriptions and the pincodes you can ship to without the product going stale.",
      },
      {
        icon: "store",
        who: "Craft, toy and gift sellers",
        start: "Tell the maker’s story, build festive gift sets and set order cut-offs before Dasara and Diwali.",
      },
      {
        icon: "factory",
        who: "Engineering, electronics and industrial suppliers",
        start: "Put large part catalogues online with spec filters, dealer logins, request-for-quote forms and bulk pricing.",
      },
      {
        icon: "stethoscope",
        who: "Wellness, pharmacy and healthcare brands",
        start: "Show clear specifications, the right disclaimers and an easy repeat-order flow on mobile.",
      },
      {
        icon: "building-2",
        who: "Paint, tile, plumbing and building-material dealers",
        start: "Cope with sizes, finishes and unit conversions, and answer contractors’ enquiries with quotes instead of phone calls.",
      },
      {
        icon: "briefcase-business",
        who: "Corporate gifting and multi-brand portals",
        start: "Support role-based ordering, bulk GST invoices and links to your ERP or CRM.",
      },
    ],
  },

  flags: [
    { id: "F1", kind: "CONFIRM", where: "hero, why, faq", note: "Bangalore is SERVED from Hyderabad. The page claims no Bangalore office, team or client. If Bixeltek adds in-person workshops in Bangalore, say so deliberately; do not imply it." },
    { id: "F3", kind: "CONFIRM", where: "underperform", note: "Baymard (70.22%, 50 studies, updated 28 Oct 2026) and ClickPost (FY2026: COD RTO 37.51%, prepaid 5.28%) come from shared/india-ecommerce-facts.ts, as on the Hyderabad page. Re-check both before publishing and keep the attribution and context." },
    { id: "F5", kind: "CONFIRM", where: "local", note: "GI names from the IP India registry and a Parliament reply on GIs (Channapatna Toys & Dolls, Mysore Silk, Mysore Sandal Soap, Bidriware, Kasuti, Coorg / Chikmagalur / Bababudangiris Arabica). Re-check the Geographical Indications Registry. Mysore Pak was left out because lists disagree." },
    { id: "F6", kind: "CONFIRM", where: "local, faq", note: "Toy safety and labelling rules were NOT researched. The page only tells toy sellers to confirm theirs. Have an adviser state the exact rule before any stronger wording is added." },
    { id: "F7", kind: "CONFIRM", where: "scope, faq", note: "Confirm Kannada (and Hindi, Tamil, Telugu) delivery and testing, Meta and WhatsApp catalogue links, Merchant Center feeds, and the courier, gateway, 3PL and messaging integrations you are able to deliver." },
    { id: "F8", kind: "CONFIRM", where: "india", note: "The Nelamangala, Hoskote and Bommasandra fulfilment belts come from Knight Frank and Cushman & Wakefield (H1 2026). The page names the areas only as places many brands ship from; it names no courier or 3PL and prints no leasing figures." },
    { id: "F9", kind: "CONFIRM", where: "seo", note: "Internal URLs (/bangalore, /services/ecommerce-development, /india/bangalore/mobile-app-development, /case-studies/guerr-clothing-case-study, /case-studies/oma-computers-ecommerce-website-case-study) verified in src/app and mobile-app-development registry. Keyword volumes remain to be checked, including Bangalore vs Bengaluru." },
    { id: "F10", kind: "TO ADD", where: "proof", note: "Guerr Clothing and OMA Computer Systems case studies are linked. A Bangalore-based client story would be stronger. Add approved client testimonials when available." },
    { id: "F11", kind: "CONFIRM", where: "faq", note: "The E-Commerce Amendment Rules 2026 wording (notified Sep 2026, effective 1 Jan 2027) is reused from the Hyderabad page and was not re-verified here. Re-check before publishing." },
    { id: "F12", kind: "CONFIRM", where: "why", note: "“Hundreds of agencies list themselves in Bangalore” rests on GoodFirms (308 ecommerce companies, 3 Aug 2026). No count is printed. Remove the sentence if you want zero market claims." },
  ],
};

export default bangaloreEcommerce;