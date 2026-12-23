import type { Source } from "../types";

export const SOURCES: Record<string, Source> = {
  baymard: {
    id: "baymard",
    label: "Baymard Institute: Cart Abandonment Rate Statistics",
    href: "https://baymard.com/blog/cart-abandonment-rate",
    context: "Average of 50 studies (2006-2025). The reasons list is from US online shoppers, so use it as a checklist, not a forecast for India.",
    asOf: "2026-10-28",
  },
  clickpost: {
    id: "clickpost",
    label: "ClickPost: Ecommerce RTO statistics, India",
    href: "https://www.clickpost.ai/blog/ecommerce-rto-statistics-india",
    context: "ClickPost's FY2026 D2C network, brands with 1,000+ COD shipments. One logistics platform's network, not the whole market.",
  },
  ecomRules2026: {
    id: "ecomRules2026",
    label: "Consumer Protection (E-Commerce) (Amendment) Rules, 2026: Chambers summary",
    href: "https://chambers.com/articles/india-s-new-e-commerce-rules-what-the-consumer-protection-e-commerce-amendment-rules-2026",
    context: "Notified 9 Sept 2026 (G.S.R. 789(E)); in force 1 Jan 2027. Law-firm commentary differs on how far each duty reaches own-website sellers.",
  },
  ecomRules2026b: {
    id: "ecomRules2026b",
    label: "Bar & Bench: Consumer Protection (E-Commerce) (Amendment) Rules, 2026",
    href: "https://www.barandbench.com/law-firms/view-point/consumer-protection-e-commerce-amendment-rules-2026-from-consumer-disclosure-to-platform-governance",
  },
  shopifyIndia: {
    id: "shopifyIndia",
    label: "Razorpay: Shopify payment gateway cost in India",
    href: "https://razorpay.com/blog/shopify-payment-gateway-cost-india/",
    context: "States India is not listed among Shopify Payments' supported countries; third-party transaction fees depend on plan.",
    asOf: "2026-12-16",
  },
  siasatGi: {
    id: "siasatGi",
    label: "Siasat: Telangana's GI-tagged products",
    href: "https://www.siasat.com/from-hyderabad-haleem-to-lac-bangles-telanganas-gi-tagged-products-2986254",
    context: "Lists 17 Telangana GI products incl. Pochampally Ikat, Gadwal saree, Narayanpet sarees, Siddipet Gollabama, Hyderabad Haleem and lac bangles. Pearls are not on the list.",
    asOf: "2024-03-03",
  },
  telanganaTodayRamzan: {
    id: "telanganaTodayRamzan",
    label: "Telangana Today: Ramzan shopping rush in Hyderabad markets",
    href: "https://telanganatoday.com/ramzan-shopping-rush-begins-in-hyderabad-markets",
    context: "Qualitative reporting on Old City market demand during Ramzan (clothing, footwear, dry fruits). No figures are used.",
  },
  dpdp: {
    id: "dpdp",
    label: "PIB: DPDP Rules, 2025 notified",
    href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
    context: "Rules notified 14 Nov 2025; duties phase in over about 18 months.",
  },
};

export const FACTS = {
  baymard: {
    abandonmentRate: 70.22, // percent
    studies: 50,
    reasons: [
      { label: "Extra costs such as shipping, tax or fees were too high", value: "40%" },
      { label: "Delivery was too slow", value: "20%" },
      { label: "They did not trust the site with card details", value: "19%" },
      { label: "The site wanted them to create an account", value: "18%" },
      { label: "Checkout was too long or complicated", value: "17%" },
      { label: "The site had errors or crashed", value: "17%" },
    ],
  },
  clickpost: { codRto: "37.51%", prepaidRto: "5.28%", period: "FY2026" },
  ecomRules2026: {
    notified: "9 September 2026",
    inForce: "1 January 2027",
    // Reported duties; wording of reach to own-website sellers VARIES by commentary -> always send readers to an adviser.
    duties: [
      "Show a reduced price next to the lowest price of the previous 30 days",
      "Follow the 2023 dark-pattern guidelines, with an annual self-audit and a displayed compliance certificate",
      "Disclose country of origin, return and refund terms, warranty and GST or MSME numbers",
      "Acknowledge grievances within 48 hours and resolve them within one month",
    ],
  },
  shopify: { paymentsInIndia: false, thirdPartyFee: "depends on your plan" },
  dpdp: { notified: "14 November 2025", phasing: "about 18 months" },
} as const;