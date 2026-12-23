import React from "react";
import type { Metadata } from "next";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import { riyadhCityData } from "@/data/locations/saudi-arabia/riyadh";

export const metadata: Metadata = {
  title: riyadhCityData.seo.title,
  description: riyadhCityData.seo.description,
  alternates: {
    canonical: riyadhCityData.seo.canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: riyadhCityData.seo.title,
    description: riyadhCityData.seo.description,
    url: riyadhCityData.seo.canonicalUrl,
    siteName: "Bixeltek",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: riyadhCityData.seo.title,
    description: riyadhCityData.seo.description,
  },
};

export default function RiyadhPage() {
  return <CityPageTemplate data={riyadhCityData} />;
}
