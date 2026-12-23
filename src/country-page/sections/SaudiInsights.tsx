"use client";

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Eyebrow, Reveal } from "./_shared";

import saudiWebDesignImg from "@/assets/Saudi Web Design.png";
import omaCaseStudyImg from "@/assets/oma-casestudy.png";
import seoRiyadhImg from "@/assets/seodashboardriyadh.jpg";
import whatsappAutoImg from "@/assets/whatsapp-automation.png";

interface InsightCardItem {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
}

const INSIGHTS: InsightCardItem[] = [
  {
    title: "Bilingual Websites & Conversion Architecture for Saudi Enterprises",
    excerpt:
      "How Arabic-English UX, clear service pathways, and fast enquiry routing turn corporate visitors into qualified RFQs across Saudi Arabia.",
    date: "Dec 10, 2026",
    readTime: "6 min read",
    href: "/case-studies/scorpion-arabia-enterprise-website-case-study",
    image: saudiWebDesignImg,
    imageAlt: "Bilingual website design and conversion architecture in Saudi Arabia",
  },
  {
    title: "Scaling Ecommerce in KSA with mada, Apple Pay & Structured Catalogues",
    excerpt:
      "Structuring 2,000+ SKUs, local payment gateways, and fast mobile checkout to capture high-intent online shoppers in Saudi Arabia.",
    date: "Dec 04, 2026",
    readTime: "7 min read",
    href: "/case-studies/oma-computers-ecommerce-website-case-study",
    image: omaCaseStudyImg,
    imageAlt: "Ecommerce store architecture and local checkout in Saudi Arabia",
  },
  {
    title: "Arabic & English SEO and AI Search Visibility in Riyadh & Jeddah",
    excerpt:
      "Capturing high-intent search demand across Google and AI answer engines with structured bilingual content and local authority signals.",
    date: "Nov 26, 2026",
    readTime: "5 min read",
    href: "/services/seo-services",
    image: seoRiyadhImg,
    imageAlt: "SEO performance and search visibility dashboard for Saudi Arabia",
  },
  {
    title: "Automating WhatsApp, CRM & Lead Follow-Up Without Losing Enquiries",
    excerpt:
      "Connecting ad clicks, website forms, and WhatsApp conversations to instant CRM routing so no Saudi business lead goes cold.",
    date: "Nov 18, 2026",
    readTime: "6 min read",
    href: "/services/automation",
    image: whatsappAutoImg,
    imageAlt: "WhatsApp and CRM workflow automation for Saudi businesses",
  },
];

export default function SaudiInsights() {
  return (
    <section
      id="insights"
      className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-10 pb-20 font-poppins text-bx-ink"
    >
      {/* Subtle background glow orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#670EF7] blur-3xl" />
        <div className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-[#0e0b1f] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto md:max-w-[90%]">
        {/* Section header */}
        <Reveal className="mb-16 space-y-4 md:text-center">
          <div className="flex md:justify-center">
            <Eyebrow>Insights &amp; Updates</Eyebrow>
          </div>
          <h2 className="font-inter text-3xl font-bold text-bx-ink md:text-5xl">
            Latest Insights &amp; Updates
          </h2>
          <p className="mx-auto max-w-3xl font-poppins text-lg text-gray-600">
            Stay informed with practical digital growth guides, Saudi market strategies, and real project breakdowns from our team.
          </p>
        </Reveal>

        {/* 4-column card grid — 4 cards in one row on desktop */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-8">
          {INSIGHTS.map((item) => (
            <article
              key={item.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all duration-500 hover:border-[#670EF7] hover:shadow-2xl"
            >
              <Link href={item.href} className="relative block h-48 overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent"
                />
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center gap-4 font-poppins text-xs sm:text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {item.readTime}
                  </span>
                </div>

                <Link href={item.href}>
                  <h3 className="mb-3 line-clamp-2 font-inter text-lg xl:text-xl font-bold text-bx-ink transition-colors group-hover:text-[#670EF7]">
                    {item.title}
                  </h3>
                </Link>

                <p className="mb-6 line-clamp-3 flex-1 font-poppins text-gray-600">
                  {item.excerpt}
                </p>

                <Link
                  href={item.href}
                  className="group/link inline-flex items-center gap-2 font-poppins font-semibold text-[#670EF7] transition-colors hover:text-bx-ink"
                >
                  <span>Read More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#0e0b1f] px-7 py-3.5 font-poppins text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#670EF7]"
          >
            <span>View All Articles</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
