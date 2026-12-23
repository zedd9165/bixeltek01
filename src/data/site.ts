export const site = {
  name: "Bixeltek",
  url: "https://bixeltek.com",
  email: "hello@bixeltek.com",
  phones: [
    { label: "Canada & USA", value: "+1 437 525 2301" },
    { label: "India", value: "+91 9100032301" },
  ],
  whatsapp: "https://wa.me/919100032301",
  tagline: "Trusted by brands. Certified by Google. Focused on ROI.",
  primaryContactHref: "#contact",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact-us" },
  ],
  footerColumns: [
    {
      title: "Build",
      links: [
        { label: "Web design & development", href: "/services/web-design" },
        { label: "Ecommerce development", href: "/services/ecommerce-development" },
        { label: "Mobile app development", href: "/services/custom-app-development/mobile-app-development" },
      ],
    },
    {
      title: "Grow",
      links: [
        { label: "Google Ads management", href: "/services/google-ads" },
        { label: "Meta Ads management", href: "/services/meta-ads" },
        { label: "SEO services", href: "/services/seo-services" },
        { label: "Conversion rate optimization", href: "/services/conversion-rate-optimization" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about-us" },
        { label: "Case studies", href: "/case-studies" },
        { label: "Privacy policy", href: "/privacy-policy" },
        { label: "Contact us", href: "/contact-us" },
      ],
    },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/bixeltekagency/" },
    { label: "Facebook", href: "https://www.facebook.com/Bixeltek" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/bixeltek" },
  ],
} as const;
