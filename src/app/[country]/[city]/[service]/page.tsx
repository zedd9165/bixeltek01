import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/sections/Footer";
import CityServiceClientPage from "@/mobile-app-development/CityServiceClientPage";
import {
  CITY_SERVICE_ROUTES,
  findCityServiceRoute,
} from "@/mobile-app-development/data/registry";
import MetaAdsCityClientPage from "@/components/meta-ads-city/MetaAdsCityClientPage";
import {
  META_ADS_CITY_ROUTES,
  findMetaAdsCityRoute,
} from "@/data/meta-ads-city/registry";
import EcommerceCityClientPage from "@/ecommerce-development/EcommerceCityClientPage";
import {
  ECOMMERCE_CITY_ROUTES,
  findEcommerceCityRoute,
} from "@/ecommerce-development/data/registry";
import { Header } from "@/components/navbar/Header";

interface RouteParams {
  country: string;
  city: string;
  service: string;
}

export function generateStaticParams(): RouteParams[] {
  return [
    ...CITY_SERVICE_ROUTES.map(({ country, city, service }) => ({
      country,
      city,
      service,
    })),
    ...META_ADS_CITY_ROUTES.map(({ country, city, service }) => ({
      country,
      city,
      service,
    })),
    ...ECOMMERCE_CITY_ROUTES.map(({ country, city, service }) => ({
      country,
      city,
      service,
    })),
  ];
}

export function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Metadata {
  const { country, city, service } = params;
  const cityServiceEntry = findCityServiceRoute(country, city, service);
  if (cityServiceEntry) {
    const { data } = cityServiceEntry;
    return {
      title: data.meta.title,
      description: data.meta.description,
      alternates: {
        canonical: `https://bixeltek.com/${country}/${city}/${service}`,
      },
      openGraph: {
        title: data.meta.title,
        description: data.meta.description,
        url: `https://bixeltek.com/${country}/${city}/${service}`,
      },
    };
  }

  const metaAdsEntry = findMetaAdsCityRoute(country, city, service);
  if (metaAdsEntry) {
    const { data } = metaAdsEntry;
    return {
      title: data.seo.metaTitle,
      description: data.seo.metaDescription,
      alternates: {
        canonical: `https://bixeltek.com/${country}/${city}/${service}`,
      },
      openGraph: {
        title: data.seo.metaTitle,
        description: data.seo.metaDescription,
        url: `https://bixeltek.com/${country}/${city}/${service}`,
      },
    };
  }

  const ecommerceEntry = findEcommerceCityRoute(country, city, service);
  if (ecommerceEntry) {
    const { data } = ecommerceEntry;
    return {
      title: data.seo.title,
      description: data.seo.description,
      alternates: {
        canonical: data.seo.url,
      },
      openGraph: {
        title: data.seo.title,
        description: data.seo.description,
        url: data.seo.url,
      },
    };
  }

  return {};
}

export default function DynamicCityServicePage({
  params,
}: {
  params: RouteParams;
}) {
  const { country, city, service } = params;
  const cityServiceEntry = findCityServiceRoute(country, city, service);

  if (cityServiceEntry) {
    return (
      <>
        <Header />
        <CityServiceClientPage
          data={cityServiceEntry.data}
          template={cityServiceEntry.template}
        />
        <Footer />
      </>
    );
  }

  const metaAdsEntry = findMetaAdsCityRoute(country, city, service);

  if (metaAdsEntry) {
    return (
      <>
        <Header />
        <MetaAdsCityClientPage data={metaAdsEntry.data} country={metaAdsEntry.country} />
        <Footer />
      </>
    );
  }

  const ecommerceEntry = findEcommerceCityRoute(country, city, service);

  if (ecommerceEntry) {
    return (
      <>
        <Header />
        <EcommerceCityClientPage data={ecommerceEntry.data} />
        <Footer />
      </>
    );
  }

  notFound();
}
