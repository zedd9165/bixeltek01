import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/navbar/Header";
import { Footer } from "@/sections/Footer";
import CityServiceClientPage from "@/mobile-app-development/CityServiceClientPage";
import saudiArabiaMobileAppData from "@/mobile-app-development/data/saudi-arabia-mobile-app-development.data";

export const metadata: Metadata = {
  title: saudiArabiaMobileAppData.meta.title,
  description: saudiArabiaMobileAppData.meta.description,
  alternates: {
    canonical: saudiArabiaMobileAppData.meta.canonical,
  },
  openGraph: {
    title: saudiArabiaMobileAppData.meta.title,
    description: saudiArabiaMobileAppData.meta.description,
    url: saudiArabiaMobileAppData.meta.canonical,
  },
};

export default function SaudiArabiaMobileAppDevelopmentPage() {
  return (
    <>
      <Header />
      <CityServiceClientPage
        data={saudiArabiaMobileAppData}
        template="consult-build"
      />
      <Footer />
    </>
  );
}
