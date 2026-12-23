"use client";

import React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type ServiceSlug =
  | "google-ads"
  | "seo"
  | "web-development"
  | "ecommerce"
  | "mobile-apps";

export interface CaseStudyItem {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  link: string;
  services: ServiceSlug[];
}

const SERVICE_LABELS: Record<ServiceSlug, string> = {
  "google-ads": "Google Ads",
  seo: "SEO",
  "web-development": "Web Development",
  ecommerce: "Ecommerce",
  "mobile-apps": "Mobile Apps",
};

const SERVICE_FILTERS: { label: string; value: ServiceSlug | "all" }[] = [
  { label: "All Case Studies", value: "all" },
  { label: "Google Ads", value: "google-ads" },
  { label: "SEO", value: "seo" },
  { label: "Web Development", value: "web-development" },
  { label: "Ecommerce", value: "ecommerce" },
  { label: "Mobile Apps", value: "mobile-apps" },
];

export default function CaseStudiesGrid({
  casestudies,
}: {
  casestudies: CaseStudyItem[];
}) {
  const searchParams = useSearchParams();
  const rawService = searchParams.get("service");
  const activeService =
    rawService && rawService in SERVICE_LABELS
      ? (rawService as ServiceSlug)
      : null;

  const filteredStudies = activeService
    ? casestudies.filter((study) => study.services.includes(activeService))
    : casestudies;

  const countForFilter = (value: ServiceSlug | "all") =>
    value === "all"
      ? casestudies.length
      : casestudies.filter((study) => study.services.includes(value)).length;

  return (
    <>
      {/* Filter Pills */}
      <div
        className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        role="navigation"
        aria-label="Filter case studies by service"
      >
        {SERVICE_FILTERS.map((filter) => {
          const isActive =
            filter.value === "all"
              ? !activeService
              : activeService === filter.value;
          const href =
            filter.value === "all"
              ? "/case-studies"
              : `/case-studies?service=${filter.value}`;

          return (
            <Link
              key={filter.value}
              href={href}
              scroll={false}
              aria-current={isActive ? "true" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 font-poppins focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#670ef7] ${
                isActive
                  ? "bg-[#670ef7] text-white shadow-sm"
                  : "border border-purple-300 bg-white text-gray-700 hover:border-[#670ef7] hover:text-[#670ef7]"
              }`}
            >
              {filter.label}{" "}
              <span
                className={`ml-1 text-xs ${
                  isActive ? "text-purple-100" : "text-gray-400"
                }`}
              >
                ({countForFilter(filter.value)})
              </span>
            </Link>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      {filteredStudies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudies.map((study) => (
            <Link
              key={study.id}
              href={study.link}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-purple-400 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-[0_20px_40px_-12px_rgba(103,14,247,0.25)] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#670ef7]"
            >
              {/* Image */}
              <div className="relative overflow-hidden pt-[50%] sm:pt-[70%]">
                <Image
                  src={study.image}
                  alt={study.title}
                  className="absolute start-0 top-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 group-focus:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {study.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full bg-[#f5f0ff] px-2.5 py-0.5 text-[11px] font-medium text-[#670ef7] font-poppins"
                    >
                      {SERVICE_LABELS[service]}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 transition-colors group-hover:text-[#670ef7] font-sofiasanscondensed md:text-2xl">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base font-poppins">
                  {study.description}
                </p>
                <p className="mt-auto inline-flex items-center gap-x-1 pt-5 text-sm font-semibold text-[#670ef7]">
                  Read more
                  <svg
                    className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-md rounded-2xl border border-purple-200 bg-white p-8 text-center">
          <p className="text-base text-gray-600 font-poppins">
            No case studies found for this service category.
          </p>
          <Link
            href="/case-studies"
            scroll={false}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#670ef7] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#550bd1]"
          >
            View All Case Studies
          </Link>
        </div>
      )}
    </>
  );
}
