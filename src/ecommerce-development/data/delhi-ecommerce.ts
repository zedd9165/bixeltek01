// data/delhi-ecommerce.ts
//
// FORMAT: same keys as data/hyderabad-ecommerce.ts and data/bangalore-ecommerce.ts (seo, hero, underperform, local,
// india, scope, process, measure, why, proof, faq, finalCta, personas, flags). No new key, so no component change.
// `local.areasIntro` and `local.areas` stay empty.
//
// WHAT MAKES THIS PAGE DELHI, NOT A SWAP
//   - POSITIONING: Delhi is SERVED from Hyderabad (same IST). No Delhi office, team or client is claimed.
//   - THE DELHI SELLER: many are traders and wholesalers who sell by WhatsApp catalogue, PDF rate list and ledger
//     credit, to buyers across North India. The page leads with that (dealer credit, rate tiers, Hinglish search),
//     where Hyderabad led with product craft and Bangalore with app-speed expectations.
//   - THREE STATES, ONE CITY: Delhi, Gurugram/Faridabad (Haryana) and Noida/Ghaziabad (UP) are one commuter
//     region but separate states. Checkout, courier zones and GST place-of-supply are written for that.
//   - MARKETS NAMED (general knowledge, confirmed by several guides): Chandni Chowk, Khari Baoli, Sadar Bazaar, Gandhi
//     Nagar, Karol Bagh, Nehru Place, Gaffar Market, Bhagirath Palace, Kirti Nagar. No market size or "largest" claim.
//   - CALENDAR: winter wedding season, Karwa Chauth, Diwali hampers, Raksha Bandhan, Lohri.
//   - LANGUAGE: Hindi (Devanagari), English and Hinglish typed search. Punjabi and Urdu only on request.
//
// RULES USED (same as every earlier page)
//   - "we / our" = Bixeltek, "you / your" = the reader. Problem -> fix -> next step in every block.
//   - No invented testimonials, ratings, client counts, prices, timelines or mock stats.
//   - Every outside number carries its source and what it measured. Regulation is flagged, never legal advice.
//   - No guarantees of sales, rankings or ROAS. Guerr and OMA are Bixeltek's own case studies, reused unchanged.
//
// KEYWORD PLAN (volumes NOT verified: check Keyword Planner / Semrush / Search Console)
//   Primary   ecommerce website development in Delhi
//             -> seo.title, seo.description, hero.h1, local.intro, why.intro, faq (first question), finalCta.body
//   Secondary ecommerce website development company in Delhi · Shopify development company in Delhi · WooCommerce
//             development company Delhi NCR · custom ecommerce development Delhi · B2B ecommerce website Delhi ·
//             wholesale ecommerce website development India · ecommerce website cost in Delhi · ecommerce SEO Delhi
//   SERP note: search results are dense with Delhi NCR agencies (Clutch lists several hundred Shopify firms for Delhi).
//   Count NOT printed.
//
// SOURCES CHECKED 23 Dec 2026 (header only unless stated)
//   - Cushman & Wakefield H1 2026: Delhi NCR was India's largest logistics and industrial market, 8.7 msf, 24% of
//     demand. Savills H1 2026: Gurugram took over 55% of NCR supply and absorption. NOT printed on the page.
//   - Shiprocket, Bajaj Finserv (21 Jun 2026), Housing.com, Global Sources: wholesale markets and what they trade
//     (Chandni Chowk textiles and wedding wear, Khari Baoli spices and dry fruits, Sadar Bazaar household goods,
//     Nehru Place electronics, Gandhi Nagar garments, Bhagirath Palace lighting and electrical).
//   - Baymard, ClickPost, E-Commerce Rules amendment: same figures and caveats as the Hyderabad and Bangalore pages.
// NOT USED: wholesale turnover or "largest in Asia" claims, number of traders, Delhi ecommerce market size, delivery
// time promises, any courier or 3PL named as serving a Delhi NCR pincode, any GI claim for a Delhi product.

import type { EcommerceCityPage } from "../types";
import { FACTS, SOURCES } from "../shared/india-ecommerce-facts";

export const delhiEcommerce: EcommerceCityPage = {
  city: "Delhi",
  slug: "india/delhi/ecommerce-development",

  /* ───────────── SEO ───────────── */
  seo: {
    title: "Ecommerce Website Development in Delhi | Bixeltek",
    description:
      "Ecommerce website development in Delhi for traders, brands and wholesalers. Shopify, WooCommerce and custom stores with UPI, COD, dealer pricing and GST invoices.",
    url: "https://bixeltek.com/india/delhi/ecommerce-development",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Delhi", href: "/delhi" },
      { label: "Ecommerce Development", href: "/india/delhi/ecommerce-development" },
    ],
    parentHref: "/services/ecommerce-development",
    primaryKeyword: "ecommerce website development in Delhi",
    secondaryKeywords: [
      "ecommerce website development company in Delhi",
      "Shopify development company in Delhi",
      "WooCommerce development company Delhi NCR",
      "custom ecommerce development Delhi",
      "B2B ecommerce website Delhi",
      "wholesale ecommerce website development India",
      "ecommerce website cost in Delhi",
      "ecommerce SEO Delhi",
    ],
    supportingTerms: [
      "wholesale ordering portal",
      "dealer login and rate tiers",
      "wedding wear online store",
      "dry fruits and spices online store",
      "Hindi ecommerce website",
      "UPI and COD checkout",
      "GST invoice ecommerce",
      "Delhi NCR delivery",
    ],
    schema: { service: true, faq: true, breadcrumb: true, localBusiness: true },
  },

  /* ───────────── 1 · HERO ───────────── */
  hero: {
    eyebrow: "ECOMMERCE DEVELOPMENT · DELHI",
    h1: "Let's Take Your Catalogue from WhatsApp to a Real Online Store",
    highlight: "WhatsApp to a Real Online Store",
    body: [
      "A lot of Delhi trade still runs on a PDF rate list, a WhatsApp group and a ledger. It works until a buyer in Lucknow asks for the price at 11 pm, a dealer wants to reorder without calling, or your best week of the year arrives and nobody can reply fast enough. Every message you answer by hand is an order someone else might take first.",
      "We serve Delhi businesses from our base in Hyderabad, in the same time zone, so calls fall inside your working day. We build online stores around how you sell today: retail checkout for walk-in buyers, dealer logins and rate tiers for traders, Hindi and English search, and delivery that understands Delhi, Gurugram and Noida are three different states. Whether you run a shop in Karol Bagh, a brand in Gurugram or a godown in Sadar Bazaar, we start with your order book, then choose the platform.",
    ],
    cta: { label: "Get In Touch", source: "del-ecom-hero" },
    secondaryCta: { label: "See What We Build", source: "del-ecom-hero-secondary" },
    supportingLine: ["Shopify", "WooCommerce", "Custom Ecommerce", "Wholesale Portals", "UPI & COD", "Ecommerce SEO"],
    trustLine: "We work with businesses across India, North America and Saudi Arabia",
    floating: {
      placeholder: false,
      product: { name: "Block-Print Cotton Kurta Set", price: "₹1,899", tag: "Sample" },
      checkout: { title: "Choose how to pay", methods: ["UPI", "Cards", "COD"], total: "₹1,899" },
      order: { label: "Order #2087", status: "Packed · Ships today" },
    },
  },

  /* ───────────── 2 · WHERE YOU LOSE ORDERS ───────────── */
  underperform: {
    eyebrow: "WHICH ONE IS YOURS?",
    h2: "What is costing your Delhi store its orders?",
    body: [
      "Driving more visitors to a store that is awkward to buy from only wastes the advertising. Pick the problem below that sounds most like your business and see what we would do about it.",
    ],
    cta: { label: "Review My Current Store", source: "del-ecom-underperform" },
    stat: {
      value: 70,
      suffix: "%",
      label: "average documented cart abandonment rate (about 7 in 10 carts)",
      source: "Baymard Institute",
      sourceNote: "Average of 50 studies, 2006–2025 · page updated 28 Oct 2026. Optional: hide if the stat block is not rendered.",
    },
    globalReasons: FACTS.baymard.reasons.map((r) => `${r.label} (${r.value})`),
    globalNote:
      "These reasons come from Baymard’s research with US shoppers who abandoned a cart (not browsers). Use them as an audit list for your own checkout, not as a prediction for Delhi.",
    indiaFrictions: [
      {
        title: "“My buyers are in Lucknow and Jaipur, but I sell like a local shop.”",
        text: "Your catalogue travels across North India, but your shipping rules stop at the city limit. We show delivery charges and serviceability by pincode before payment, so a buyer in another state sees a clear total and not a call-back.",
      },
      {
        title: "“My dealers wait for a PDF rate list and a phone call.”",
        text: "Traders want to see their own price, order in bulk and reorder in a minute. We build dealer logins with rate tiers, minimum quantities and saved reorder lists, so your sales team spends time on new accounts, not repeat quotes.",
      },
      {
        title: "“I ship COD and watch the parcels come back.”",
        text: `On ClickPost’s FY2026 D2C network, COD orders were returned ${FACTS.clickpost.codRto} of the time, against ${FACTS.clickpost.prepaidRto} for prepaid (one platform’s data). We add call or OTP confirmation, COD limits for new buyers and a prepaid incentive. That trims avoidable returns; it can’t end them.`,
      },
      {
        title: "“Noida, Gurugram and Delhi are three states, and my checkout treats them as one.”",
        text: "These areas are one commuting region but separate states, and couriers, delivery charges and GST place of supply can differ across them. We set up zones and tax fields to match what your accountant confirms, so an order across the border doesn’t trigger a manual fix.",
      },
      {
        title: "“Buyers search in Hindi, in Hinglish, or by a nickname. My catalogue only knows English.”",
        text: "Someone types “saree falls”, “kajoo” or a Devanagari word and gets nothing. We add Hindi and English fields, synonyms and spelling variants to your search, so people find the product by the name they actually use.",
      },
      {
        title: "“Marketplace price wars have eaten my margin.”",
        text: "On a marketplace, the lowest price wins and the buyer belongs to the platform. We build your own store around what a listing can’t show: bundles, a story, faster reorders and direct updates, so some of your buyers return without a fee on every order.",
      },
    ],
  },

  /* ───────────── 3 · WHAT YOU SELL ───────────── */
  local: {
    eyebrow: "BUILT AROUND WHAT YOU SELL",
    h2: "Selling from Delhi means a different store for every kind of trade",
    intro:
      "Delhi’s markets trade in textiles and wedding wear, spices and dry fruits, electronics, lighting, furniture and household goods, and its NCR neighbours add new brands and corporate buyers. Good ecommerce website development in Delhi begins with what you sell and who buys it, not a stock template.",
    categories: [
      {
        icon: "shirt",
        title: "Ethnic wear, fabrics and wedding fashion",
        text: "If you trade out of Chandni Chowk, Gandhi Nagar, Karol Bagh or Lajpat Nagar, a buyer needs measurements, fabric detail and a delivery date before the wedding. We build occasion and fabric filters, size and custom-stitch forms, swatch requests and a clear policy for made-to-order pieces, so a bride’s family isn’t sending screenshots back and forth.",
      },
      {
        icon: "utensils",
        title: "Dry fruits, spices, sweets and festive hampers",
        text: "Khari Baoli is known for spices, nuts and dried fruit, and Diwali turns gifting into your biggest week. We set up weight-based variants, hamper builders, corporate bulk orders and cut-off dates for delivery. Online food sellers carry FSSAI duties, so please confirm your licence and labelling with an adviser.",
      },
      {
        icon: "boxes",
        title: "Electronics, IT, lighting and hardware for trade buyers",
        text: "Nehru Place, Gaffar Market and Bhagirath Palace buyers care about model numbers, warranty, GST invoices and what’s in stock today. We build a B2B ecommerce website for Delhi buyers, with brand and spec filters, serial and warranty fields, dealer prices and request-for-quote forms. Refurbished stock should be labelled clearly as such.",
      },
      {
        icon: "gem",
        title: "Jewellery, imitation jewellery and gifts",
        text: "Buyers can’t hold the piece, so the doubt is about finish, size and whether it matches the photo. We add close-up photography slots, size guides, material details and gift-box and message options. Precious-metal jewellery has purity and hallmarking rules, so please confirm what applies to you.",
      },
      {
        icon: "store",
        title: "Furniture, décor and bulky home goods",
        text: "A sofa from a Kirti Nagar showroom doesn’t ship like a kurta. We build shipping by volume or weight, delivery and assembly options, floor and lift details and a clear policy on damage in transit, so the first problem isn’t on the doorstep.",
      },
      {
        icon: "rocket",
        title: "D2C brands, startups and corporate buyers across NCR",
        text: "Brands in Gurugram and Noida compete for the same buyer, and corporate teams want gifting and bulk orders with proper invoices. We plan product education, bundles, subscriptions, honest reviews and GST-ready corporate ordering, so you can test offers without rebuilding the store.",
      },
    ],
    areasIntro: "",
    areas: [],
    confirm:
      "Market names and what each trades in come from published guides (Shiprocket, Bajaj Finserv 21 Jun 2026, Housing.com). No market size, trader count or “largest” claim is printed. No GI claim is made for any Delhi product. Gold hallmarking, electronics certification and any other product-specific rule were NOT researched, so the page only tells sellers to confirm theirs.",
  },

  /* ───────────── 4 · CHECKOUT AND DELIVERY ───────────── */
  india: {
    eyebrow: "PAYMENT, TAX AND DELIVERY",
    h2: "Payment, GST and delivery that work across Delhi, Noida and Gurugram",
    intro:
      "A sale can fail at the last step because a dealer can’t pay on credit, a courier doesn’t cover a pincode, or an invoice shows the wrong tax. We sort these out with you before we design the store.",
    items: [
      {
        icon: "wallet",
        title: "Retail buyers pay by UPI, dealers want credit or a bank transfer",
        text: "We connect UPI, cards and net banking through a gateway such as Razorpay, PayU or Cashfree, subject to your merchant account and the provider’s approval. For trade buyers we can add bank-transfer instructions, advance-payment orders and approved credit accounts that your team controls. Credit is your commercial decision; we only build the mechanism.",
      },
      {
        icon: "shield",
        title: "COD that you can afford",
        text: "We switch COD on where your courier supports it, then add confirmation, a cap for first-time buyers and a prepaid incentive. You keep the buyers who prefer COD without paying for every refused parcel.",
      },
      {
        icon: "truck",
        title: "One city, three states, many courier zones",
        text: "Delhi, Gurugram and Faridabad, and Noida and Ghaziabad, sit in different states, and couriers often price them differently. We set delivery zones and charges by pincode, show the total before payment, and offer faster options only where your courier really provides them.",
      },
      {
        icon: "receipt",
        title: "GST invoices that match where the buyer is",
        text: "When a buyer in Noida orders from a Delhi seller, the tax treatment can differ from a sale inside Delhi. We capture the buyer’s GSTIN and delivery state, apply the HSN codes and invoice format your accountant confirms, and support bulk invoices for corporate orders. Please ask your accountant what applies to you.",
      },
      {
        icon: "bell",
        title: "Buyers who message in Hindi and Hinglish",
        text: "Order, dispatch and delivery updates go out by WhatsApp, SMS or email in Hindi or English, with the buyer’s consent, so fewer people ring you to ask where the parcel is. Provider rules apply.",
      },
      {
        icon: "route",
        title: "Returns, warranty claims and exchanges",
        text: "Wedding wear, electronics and furniture each need their own return and claim path. We publish your terms on the product page and set up the workflow your platform supports: serial-number warranty, size exchange or damage reports with photos. Buyers see what happens next, and so does your team.",
      },
    ],
    confirm:
      "Only list gateways, couriers and messaging integrations Bixeltek currently supports and has agreed to deliver. Never imply a provider’s approval is guaranteed. Credit accounts, bank-transfer flows and place-of-supply GST handling need confirming with the client’s accountant. Do not name a courier or 3PL as serving a Delhi NCR pincode.",
  },

  /* ───────────── 5 · WHAT YOU GET ───────────── */
  scope: {
    eyebrow: "WHAT YOU GET",
    h2: "One system for the shopper on a phone and the dealer with a purchase order",
    intro:
      "Online store development in Delhi often has to serve two buyers at once: a retail customer who wants a quick checkout, and a trader who wants his own price. This is how we plan for both.",
    items: [
      {
        icon: "store",
        title: "A storefront that works as a catalogue and a shop",
        text: "Problem: your rate list is a 60-page PDF and your Instagram is a scroll. We design collection, product and cart pages for phones first, with fast category browsing for buyers who know what they want and rich product pages for those who need convincing.",
      },
      {
        icon: "layers",
        title: "Hindi, English and Hinglish search",
        text: "Problem: customers type the product the way they say it, and the shop’s own spelling returns nothing. We organise categories, attributes and filters, then add synonyms, transliteration and Hindi and English fields so search forgives the way people actually write.",
      },
      {
        icon: "wallet",
        title: "Checkout with advance, credit and COD routes",
        text: "Problem: a retail buyer, a dealer on credit and a COD customer all need different last steps. We build one checkout that sends each of them down the right path, and test failed and pending payments as well as successful ones.",
      },
      {
        icon: "package",
        title: "Stock across your shop, godown and marketplaces",
        text: "Problem: the same item is counted in the showroom, the godown and two marketplace accounts, and sells twice. We set up stock by location, low-stock alerts and an order desk for packing and refunds. Live links to your billing or warehouse software depend on the APIs your tools offer.",
      },
      {
        icon: "boxes",
        title: "A dealer portal with rate tiers and reorder lists",
        text: "Problem: every dealer gets a different price on a different phone call. We build approved dealer accounts, price tiers, minimum quantities, spec sheets, quotes and one-click reorders from past orders.",
      },
      {
        icon: "plug",
        title: "Billing, courier and marketplace connections, and migration",
        text: "Problem: the same order is typed into Tally, a courier panel and a spreadsheet. We connect supported accounting, shipping and CRM tools where an integration exists, and when you’re moving from an older site we carry over products, customers and orders and redirect the old URLs.",
      },
    ],
    note: "Photography, bulk copywriting, paid advertising and continuing SEO are quoted separately, so the launch price stays clear.",
    cta: { label: "Discuss My Store Requirements", source: "del-ecom-scope" },
  },

  /* ───────────── 6 · HOW WE WORK ───────────── */
  process: {
    eyebrow: "HOW WE WORK WITH YOU",
    h2: "A clear route from your order book to a live store, ahead of your season",
    intro:
      "You’ll always know what we’re building, what we need from you and what you need to approve. We work with you remotely from Hyderabad, on your hours, and schedule backwards from the wedding season, Diwali or whichever peak matters most to you.",
    steps: [
      {
        n: "01",
        title: "We sit with your order book",
        text: "You show us how orders reach you now, which buyers are retail and which are trade, and which questions eat your day. We note your languages, delivery areas and your peak dates.",
      },
      {
        n: "02",
        title: "We agree the platform and the scope",
        text: "You get our platform recommendation with reasons, a written scope, a timeline and an estimate. Extras are priced on their own line.",
      },
      {
        n: "03",
        title: "We lay out the catalogue and the price tiers",
        text: "Before design starts, we agree how products are named, grouped and filtered, who sees which price, and who writes and approves the Hindi and English content.",
      },
      {
        n: "04",
        title: "We design, build and connect",
        text: "You approve product, cart and checkout screens on a phone. We then build the store and connect the agreed payment, courier, billing and messaging tools.",
      },
      {
        n: "05",
        title: "We run test orders, including the awkward ones",
        text: "With you, we place prepaid, failed, COD, cross-state and dealer-credit orders, check the GST invoices, and test a rush of visitors, so problems appear before your buyers find them.",
      },
      {
        n: "06",
        title: "We launch, train your team and review",
        text: "After going live, we train your staff and share the first real numbers: where visitors drop off and what to fix first.",
      },
    ],
    cta: { label: "Talk Through My Ecommerce Project", source: "del-ecom-process" },
  },

  /* ───────────── 7 · FROM FIRST CLICK TO ORDER ───────────── */
  measure: {
    eyebrow: "WHAT YOUR BUYER GOES THROUGH",
    h2: "Six steps from first search to repeat order, and where we look for leaks",
    intro:
      "Buyers don’t leave a store because of one big mistake. They leave because one step is slightly harder than they expected. We plan each step and then measure it.",
    items: [
      { title: "1. Find", text: "The right product appears when someone searches in Hindi, English or Hinglish, from Google, Instagram or a dealer’s forwarded link." },
      { title: "2. Check", text: "Specifications, fabric or warranty details, delivery charges and stock status answer the questions buyers would otherwise phone in." },
      { title: "3. Believe", text: "Real photos, clear policies, a GST invoice promise and genuine reviews help a stranger trust a store they have never visited." },
      { title: "4. Pay", text: "UPI, cards, COD or an approved credit route appears in the right order for each kind of buyer, with the total shown early." },
      { title: "5. Follow", text: "Updates in Hindi or English tell the buyer when to expect the parcel, which matters most for wedding and festival orders." },
      { title: "6. Reorder", text: "Saved carts, past-order lists and consented reminders make the next order a two-minute job, especially for trade buyers." },
    ],
    note: "We set up analytics for product views, add-to-cart, checkout steps and completed orders, subject to your consent set-up and platform access. You then see where buyers leave, and we agree the first fixes together. We don’t promise a conversion rate.",
  },

  /* ───────────── WHY BIXELTEK ───────────── */
  why: {
    eyebrow: "WHY BIXELTEK",
    h2: "Why Delhi businesses choose Bixeltek for their online store",
    intro:
      "Delhi isn’t short of agencies, and many will build you a pretty storefront. Fewer will ask how your dealers order today, what happens when a parcel crosses into Noida, or how credit works. If you’re comparing every ecommerce website development company in Delhi, ask exactly that. It is how we approach ecommerce website development in Delhi, and we do it remotely from Hyderabad.",
    pillars: [
      {
        icon: "route",
        title: "We begin with your trade, not with a template",
        text: "Retail, wholesale and corporate buyers behave differently. We map who buys from you and how, then design the store for those people.",
      },
      {
        icon: "boxes",
        title: "Wholesale features are standard, not a custom extra",
        text: "Dealer logins, price tiers, minimum quantities, quotes and reorder lists are part of how we plan from day one for trade sellers.",
      },
      {
        icon: "layers",
        title: "An honest platform recommendation",
        text: "If a managed Shopify store is all you need, we’ll say so. We suggest custom only when your pricing, credit or system links can’t be met any other way.",
      },
      {
        icon: "wallet",
        title: "Payments, tax and delivery tested across state lines",
        text: "We test UPI, failed payments, COD refusals and cross-state GST invoices with real scenarios from Delhi, Gurugram and Noida.",
      },
      {
        icon: "shield",
        title: "Compliance questions raised before launch",
        text: "E-Commerce Rules, FSSAI, hallmarking, warranty terms and data consent affect what a product page may say. We flag them early, and you confirm the final requirements with your adviser.",
      },
      {
        icon: "rocket",
        title: "Remote, on your clock, and able to build the whole stack",
        text: "We work Delhi hours from Hyderabad with shared designs, test builds and written updates. The same team has delivered a custom Medusa commerce backend with mobile apps and a 2,000-product WooCommerce store.",
      },
    ],
    askTitle: "Six questions to ask any developer on your shortlist",
    askList: [
      "Can you show me how a dealer, a retail buyer and a COD buyer will each pay on my store?",
      "How will cross-state orders and GST invoices be handled, and who confirms the rules?",
      "Which platform do you recommend for me, and why not the others?",
      "Who owns the domain, the store account, the code and my customer list?",
      "How will you protect my current Google traffic and marketplace listings?",
      "What happens after launch, and what does support cost?",
    ],
    closingNote:
      "We don’t promise sales, rankings or ad returns. We promise a written scope, direct advice and a store that shows you what is and isn’t working.",
    cta: { label: "Plan My Ecommerce Website", source: "del-ecom-why" },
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
    eyebrow: "ASK BEFORE YOU BUILD",
    h2: "Still Got Questions?",
    items: [
      {
        q: "How do I choose a company for ecommerce website development in Delhi?",
        a: "With so many agencies around, compare how they think, not how their portfolios look. Ask how they will handle your dealers and retail buyers, your credit terms, cross-state GST, your catalogue structure and, if you’re moving platforms, your search traffic. We start with those questions, then recommend a platform.",
      },
      {
        q: "Do you have an office in Delhi?",
        a: "No. We’re a Hyderabad team that works with Delhi businesses remotely, in the same time zone. You get calls in your working hours, plus shared designs, test builds and written updates through the project.",
      },
      {
        q: "How much does an ecommerce website cost in Delhi?",
        a: "It depends on the platform, catalogue size, languages, design, dealer features, integrations and migration. Share what you sell and how orders arrive today, and we’ll send a written scope and estimate.",
      },
      {
        q: "How long does a store take to build?",
        a: "A small Shopify store can be live much sooner than a custom wholesale portal with credit accounts and billing links. We give you dates once the scope is agreed, counted back from your next peak.",
      },
      {
        q: "Should I choose Shopify, WooCommerce or a custom build?",
        a: "Shopify suits most retail launches that want managed hosting. WooCommerce suits content-heavy sites and teams that want control. Custom fits dealer pricing, credit rules and deep system links. We compare them against your needs and tell you which we’d pick.",
      },
      {
        q: "I sell through WhatsApp groups and a PDF catalogue. Why move to a store?",
        a: "A PDF can’t show live stock, take a payment or remember a dealer’s price. A store does, and you can keep WhatsApp for conversation. Most sellers find the repeat questions drop first.",
      },
      {
        q: "Can my dealers see their own prices and reorder?",
        a: "Yes. We build approved dealer accounts with price tiers, minimum quantities, saved reorder lists and quote requests. Who qualifies for which price stays your decision.",
      },
      {
        q: "Can I offer credit to trusted dealers?",
        a: "We can build the mechanism: approved credit accounts, limits you set and order approval. Whether to extend credit, and on what terms, is a commercial and legal decision for you and your adviser.",
      },
      {
        q: "Does COD make sense for my store?",
        a: "If your buyers expect it, yes, but plan for returns. ClickPost’s FY2026 network saw COD orders returned far more often than prepaid ones. We add confirmation, order limits and a prepaid incentive to reduce avoidable cost.",
      },
      {
        q: "How does GST work when I sell to Noida or Gurugram?",
        a: "Buyers there are in other states, which can change how an invoice is raised. Please confirm the treatment with your accountant. We set up the GSTIN, state and invoice fields to match.",
      },
      {
        q: "Will the new e-commerce rules affect my store?",
        a: "Amendments to the Consumer Protection (E-Commerce) Rules were notified in September 2026 and take effect on 1 January 2027. They cover seller disclosures, price comparisons, dark patterns and grievances. Whether each duty applies to a store on your own site is a question for your legal adviser, and we’ll build the pages and fields you confirm.",
      },
      {
        q: "Can the store be in Hindi?",
        a: "Yes. We plan Hindi and English together, and Punjabi or Urdu if your buyers need them. We test Devanagari and, for Urdu, right-to-left display on real phones. Each language adds content, so agree early who writes and approves it.",
      },
      {
        q: "I sell dry fruits, spices or sweets. What should I know?",
        a: "Online food sellers have FSSAI licensing and labelling duties. We add fields for licence number, packing date, shelf life and pack declarations to each product. What FSSAI currently requires is for you to confirm with your adviser.",
      },
      {
        q: "I sell jewellery. Are there special rules?",
        a: "Precious-metal jewellery has purity and hallmarking requirements. We add product fields for the details your adviser confirms, and keep claims on the page accurate. We have not researched the current rules, so please confirm them.",
      },
      {
        q: "Should I sell on Amazon or Flipkart, or build my own store?",
        a: "You don’t have to pick one. Marketplaces bring discovery; your own store keeps the customer relationship, your pricing and your brand. We build the store to sit alongside your listings.",
      },
      {
        q: "Can you move my old site without losing Google rankings?",
        a: "We map every old URL to its new page, add redirects and watch your traffic after launch. That limits avoidable losses, but nobody can promise rankings stay unchanged.",
      },
      {
        q: "Do I need an app too?",
        a: "Get the mobile site right first. An app makes sense once buyers, or dealers, come back often. See our mobile app development in Delhi.",
        link: { label: "Mobile App Development in Delhi", href: "/india/delhi/mobile-app-development" },
      },
      {
        q: "Who owns the store and my customer list?",
        a: "You should hold the domain, the store account and the customer data. Before work starts, we put in writing who owns the code and design and which third-party licences apply.",
      },
      {
        q: "Can you promise me orders?",
        a: "No. Your product, price, photos, delivery and marketing matter as much as the website. We build the store properly and show you where buyers leave, so each fix is based on evidence.",
      },
    ],
  },

  /* ───────────── FINAL CTA ───────────── */
  finalCta: {
    eyebrow: "START WITH YOUR ORDER BOOK",
    h2: "Which part of your selling would you like to take off WhatsApp first?",
    body: "Tell us what you sell, who buys it and how orders reach you today. For ecommerce website development in Delhi, we’ll come back with a platform recommendation, the first features worth building and a route to launch before your next peak.",
    cta: { label: "Plan My Ecommerce Website", source: "del-ecom-final" },
    contacts: [
      { label: "Call: +91 91000 32301", href: "tel:+919100032301" },
      { label: "WhatsApp", href: "https://wa.me/919100032301" },
      { label: "Email: hello@bixeltek.com", href: "mailto:hello@bixeltek.com" },
    ],
    footerLine: "Bixeltek · Ecommerce Website Development · Serving Delhi from Hyderabad, India",
  },

  /* ───────────── RELATED, SOURCES, LAYOUT, FLAGS ───────────── */
  personas: {
    eyebrow: "Who we build for",
    h2: "Stores for the traders, brands and showrooms that make Delhi sell.",
    intro:
      "From Old Delhi wholesalers and Karol Bagh boutiques to Gurugram brands and Noida suppliers, we build around the way your customers buy.",
    items: [
      {
        icon: "store",
        who: "Wholesalers and market traders",
        start: "Move your rate list and catalogue to a dealer portal with tiers, minimum quantities and reorder lists.",
      },
      {
        icon: "shopping-bag",
        who: "Ethnic wear, fabric and wedding fashion sellers",
        start: "Add occasion filters, measurement forms, custom-stitch options and delivery-by-date promises.",
      },
      {
        icon: "utensils",
        who: "Dry fruit, spice, sweet and gift hamper sellers",
        start: "Set weight variants, hamper builders, corporate bulk orders and festival cut-off dates.",
      },
      {
        icon: "factory",
        who: "Electronics, lighting and hardware distributors",
        start: "List spec-heavy catalogues with brand filters, warranty fields, dealer prices and quote requests.",
      },
      {
        icon: "building-2",
        who: "Furniture, décor and home-goods showrooms",
        start: "Handle bulky shipping, assembly options and clear damage and return terms.",
      },
      {
        icon: "rocket",
        who: "D2C and startup brands in Gurugram and Noida",
        start: "Launch quickly with clear product pages, bundles, subscriptions and analytics you can act on.",
      },
      {
        icon: "stethoscope",
        who: "Pharmacies, wellness and healthcare suppliers",
        start: "Present specifications and disclaimers clearly, with an easy repeat-order flow on mobile.",
      },
      {
        icon: "briefcase-business",
        who: "Corporate gifting and procurement portals",
        start: "Offer role-based ordering, bulk GST invoices and links to your ERP or CRM.",
      },
    ],
  },

  flags: [
    { id: "F1", kind: "CONFIRM", where: "hero, why, faq", note: "Delhi is SERVED from Hyderabad. The page claims no Delhi office, team or client. Keep it that way unless that changes." },
    { id: "F3", kind: "CONFIRM", where: "underperform", note: "Baymard (70.22%, 50 studies, updated 28 Oct 2026) and ClickPost (FY2026: COD RTO 37.51%, prepaid 5.28%) via shared/india-ecommerce-facts.ts. Re-check both before publishing and keep the attribution." },
    { id: "F4", kind: "CONFIRM", where: "local", note: "Market names and trades come from Shiprocket, Bajaj Finserv (21 Jun 2026) and Housing.com. No size or ranking claim is printed. No Delhi GI claim is made." },
    { id: "F5", kind: "CONFIRM", where: "local, faq", note: "Gold hallmarking, electronics certification and any product-specific rule were NOT researched. The page only tells sellers to confirm theirs. Have an adviser state the rule before any stronger wording is added." },
    { id: "F6", kind: "CONFIRM", where: "india, faq", note: "Cross-state GST place-of-supply wording is deliberately general. Have an accountant confirm before publishing. Credit accounts are described as a mechanism only; the commercial decision stays with the client." },
    { id: "F7", kind: "CONFIRM", where: "scope, faq", note: "Confirm Hindi, Punjabi and Urdu delivery (Urdu is right to left), Hinglish search synonyms, and the courier, gateway, Tally and billing integrations you can deliver." },
    { id: "F8", kind: "CONFIRM", where: "seo", note: "Internal URLs (/services/ecommerce-development, /india/delhi/mobile-app-development, /case-studies/guerr-clothing-case-study, /case-studies/oma-computers-ecommerce-website-case-study) verified; /delhi was not found in src/app (confirm breadcrumb href). Keyword volumes also remain to be checked." },
    { id: "F9", kind: "CONFIRM", where: "faq", note: "E-Commerce Amendment Rules 2026 wording (notified Sep 2026, effective 1 Jan 2027) is reused from the Hyderabad page and not re-verified here. Re-check before publishing." },
    { id: "F10", kind: "TO ADD", where: "proof", note: "Guerr Clothing and OMA Computer Systems case studies are linked. A Delhi NCR client story would be stronger. Add approved client testimonials when available." },
  ],
};

export default delhiEcommerce;