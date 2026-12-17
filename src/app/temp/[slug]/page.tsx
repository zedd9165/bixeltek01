import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityPageTemplate from "@/components/locations/CityPageTemplate";
import type { CityPageData } from "@/types/cityPage";
import { hyd3CityData } from "@/data/locations/temp/hyd3";
import { jeddah2CityData } from "@/data/locations/temp/jeddah2";
import { riyadh2CityData } from "@/data/locations/temp/riyadh2";
import { toronto2CityData } from "@/data/locations/temp/toronto2";
import { vancouver2CityData } from "@/data/locations/temp/vancouver2";
import { mississauga2CityData } from "@/data/locations/temp/mississauga2";

/**
 * Dynamic temporary preview routes using the exact CityPageTemplate UI & structure
 * (same as `/hyd-2`) populated with the new Hyderabad, Jeddah, and Riyadh content:
 * - `/temp/hyd-3`
 * - `/temp/jeddah-2`
 * - `/temp/riyadh-2`
 *
 * Uses noindex/nofollow and omits canonical so preview URLs do not compete
 * with live location pages.
 */
const TEMP_CITY_PREVIEWS: Record<string, CityPageData> = {
  "hyd-3": hyd3CityData,
  "jeddah-2": jeddah2CityData,
  "riyadh-2": riyadh2CityData,
  "toronto-2": toronto2CityData,
  "vancouver-2": vancouver2CityData,
  "mississauga-2": mississauga2CityData,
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
