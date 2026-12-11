import React from "react";
import type { Metadata } from "next";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import { hyderabadCityData } from "@/data/locations/india/hyderabad";

/**
 * Temporary review route for the new Hyderabad location page.
 * Uses noindex/nofollow and omits canonical so it does not compete with `/hyderabad`.
 */
export const metadata: Metadata = {
  title: hyderabadCityData.seo.title,
  description: hyderabadCityData.seo.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: hyderabadCityData.seo.title,
    description: hyderabadCityData.seo.description,
    siteName: "Bixeltek",
    type: "website",
  },
};

export default function HyderabadPreviewPage() {
  return <CityPageTemplate data={hyderabadCityData} />;
}
