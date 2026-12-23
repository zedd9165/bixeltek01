import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/navbar/Header";
import { Footer } from "@/sections/Footer";
import CountryClientPage from "@/country-page/CountryClientPage";
import { COUNTRY_ROUTES, findCountryRoute } from "@/country-page/data/registry";

interface RouteParams {
  country: string;
}

// Only the countries in the registry exist; anything else at /<segment> is a 404.
export const dynamicParams = false;

export function generateStaticParams(): RouteParams[] {
  return COUNTRY_ROUTES.map(({ slug }) => ({ country: slug }));
}

export function generateMetadata({ params }: { params: RouteParams }): Metadata {
  const data = findCountryRoute(params.country);
  if (!data) return {};
  const { seo } = data;
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
      languages: { [seo.hreflang]: seo.canonical },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      siteName: "Bixeltek",
      locale: seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
    robots: { index: true, follow: true },
  };
}

export default function CountryPage({ params }: { params: RouteParams }) {
  const data = findCountryRoute(params.country);
  if (!data) notFound();

  const { seo } = data;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "ProfessionalService",
      name: seo.schema.name,
      url: seo.canonical,
      logo: "https://bixeltek.com/BIXELTEKLOGO.png",
      description: seo.description,
      areaServed: { "@type": "Country", name: seo.schema.areaServed },
      slogan: seo.schema.slogan,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: seo.breadcrumb.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.label,
        item: `https://bixeltek.com${b.href === "/" ? "" : b.href}`,
      })),
    },
  ];
  // Doc: add FAQPage markup only once every answer is verified.
  if (seo.faqSchema) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: data.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
      />
      <Header />
      <CountryClientPage data={data} />
      <Footer />
    </>
  );
}
