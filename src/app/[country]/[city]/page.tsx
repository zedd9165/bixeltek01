import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import {
  CITY_PAGE_REGISTRY,
  findCityPageData,
} from "@/data/locations/registry";

interface RouteParams {
  country: string;
  city: string;
}

export function generateStaticParams(): RouteParams[] {
  return CITY_PAGE_REGISTRY.map((entry) => ({
    country: entry.slug.country,
    city: entry.slug.city,
  }));
}

export function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Metadata {
  const data = findCityPageData(params.country, params.city);
  if (!data) {
    return {};
  }

  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: {
      canonical: data.seo.canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      url: data.seo.canonicalUrl,
      siteName: "Bixeltek",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.seo.title,
      description: data.seo.description,
    },
  };
}

export default function CountryCityPage({ params }: { params: RouteParams }) {
  const data = findCityPageData(params.country, params.city);
  if (!data) {
    notFound();
  }

  return <CityPageTemplate data={data} />;
}
