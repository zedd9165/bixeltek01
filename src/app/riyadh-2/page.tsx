import React from "react";
import type { Metadata } from "next";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import { riyadhCityData } from "@/data/locations/saudi-arabia/riyadh";

/**
 * Preview route for the templatized Riyadh location page.
 * Uses noindex/nofollow so it does not compete with `/saudi-arabia/riyadh`.
 */
export const metadata: Metadata = {
  title: riyadhCityData.seo.title,
  description: riyadhCityData.seo.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: riyadhCityData.seo.title,
    description: riyadhCityData.seo.description,
    siteName: "Bixeltek",
    type: "website",
  },
};

export default function RiyadhPreviewPage() {
  return <CityPageTemplate data={riyadhCityData} includeStructuredData={false} />;
}
