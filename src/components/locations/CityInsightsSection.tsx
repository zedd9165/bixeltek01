"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { CityInsightsData } from "@/types/cityPage";

interface CityInsightsSectionProps {
  insights: CityInsightsData;
}

export default function CityInsightsSection({ insights }: CityInsightsSectionProps) {
  return (
    <section
      id="insights"
      className="relative scroll-mt-24 overflow-hidden bg-white px-6 py-16 pb-20 font-poppins text-[#0e0b1f]"
    >
      {/* Subtle background glow orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#670EF7] blur-3xl" />
        <div className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-[#0e0b1f] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto md:max-w-[90%]">
        {/* Section header */}
        <div className="mb-16 space-y-4 md:text-center">
          {insights.eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#670EF7]">
              {insights.eyebrow}
            </p>
          )}
          <h2 className="font-inter text-3xl font-bold text-[#0e0b1f] md:text-5xl">
            {insights.heading}
          </h2>
          <p className="mx-auto max-w-3xl font-poppins text-lg text-gray-600">
            {insights.description}
          </p>
        </div>

        {/* 4-column card grid — 4 cards in one row on desktop */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-8">
          {insights.items.map((item) => (
            <article
              key={`${item.href}-${item.title}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all duration-500 hover:border-[#670EF7] hover:shadow-2xl"
            >
              <Link href={item.href} className="relative block h-48 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent"
                />
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center gap-4 font-poppins text-xs text-gray-500 sm:text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {item.readTime}
                  </span>
                </div>

                <Link href={item.href}>
                  <h3 className="mb-3 line-clamp-2 font-inter text-lg font-bold text-[#0e0b1f] transition-colors group-hover:text-[#670EF7] xl:text-xl">
                    {item.title}
                  </h3>
                </Link>

                <p className="mb-6 line-clamp-3 flex-1 font-poppins text-gray-600">
                  {item.excerpt}
                </p>

                <Link
                  href={item.href}
                  className="group/link inline-flex items-center gap-2 font-poppins font-semibold text-[#670EF7] transition-colors hover:text-[#0e0b1f]"
                >
                  <span>Read More</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link
            href={insights.ctaHref || "/blog"}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#0e0b1f] px-7 py-3.5 font-poppins text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#670EF7]"
          >
            <span>{insights.ctaLabel || "View All Articles"}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
