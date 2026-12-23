import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import type { CityPageData } from "@/types/cityPage";
import { hyd3CityData } from "@/data/locations/temp/hyd3";

/**
 * Dynamic temporary preview route using the exact CityPageTemplate UI & structure
 * (same as `/hyd-2`) populated with the preview Hyderabad content:
 * - `/temp/hyd-3`
 *
 * Uses noindex/nofollow and omits canonical so preview URLs do not compete
 * with live location pages.
 */
const TEMP_CITY_PREVIEWS: Record<string, CityPageData> = {
  "hyd-3": hyd3CityData,
};

interface TempRouteParams {
  slug: string;
}

export function generateStaticParams(): TempRouteParams[] {
  return Object.keys(TEMP_CITY_PREVIEWS).map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: TempRouteParams;
}): Metadata {
  const data = TEMP_CITY_PREVIEWS[params.slug.toLowerCase()];
  if (!data) {
    return {};
  }

  return {
    title: data.seo.title,
    description: data.seo.description,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      siteName: "Bixeltek",
      type: "website",
    },
  };
}

export default function TempCityPreviewPage({
  params,
}: {
  params: TempRouteParams;
}) {
  const data = TEMP_CITY_PREVIEWS[params.slug.toLowerCase()];
  if (!data) {
    notFound();
  }

  return <CityPageTemplate data={data} includeStructuredData={false} />;
}
