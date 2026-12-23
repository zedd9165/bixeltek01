"use client";
// sections/AreasWeServe.tsx
// Modeled after innovwayz AreaWeServe.tsx: centered heading, city/region pill badges
// (linked pills for cities with dedicated pages, muted dashed pills otherwise),
// soft ambient glows, CTA link, and market note.

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CitiesData } from "../types";
import { CtaLink, Reveal, Section, SectionHead, cx } from "./_shared";

type CountryAccent = "purple" | "green" | "red" | "gold" | "blue" | "cyan" | "orange";

const AREAS_ACCENT: Record<
  CountryAccent,
  {
    glow: string;
    legendBadge: string;
    linkedPill: string;
    linkedBadge: string;
    linkedGlow: string;
  }
> = {
  purple: {
    glow: "bg-bx-primary/15",
    legendBadge: "bg-bx-primary/10 text-bx-primary",
    linkedPill: "border-bx-primary text-bx-ink hover:bg-bx-primary hover:text-white",
    linkedBadge: "bg-bx-primary text-white group-hover:bg-white group-hover:text-bx-primary",
    linkedGlow: "from-bx-primary/20",
  },
  green: {
    glow: "bg-green-500/15",
    legendBadge: "bg-green-50 text-green-700",
    linkedPill: "border-green-700 text-bx-ink hover:bg-green-700 hover:text-white",
    linkedBadge: "bg-green-700 text-white group-hover:bg-white group-hover:text-green-700",
    linkedGlow: "from-green-500/20",
  },
  red: {
    glow: "bg-red-500/15",
    legendBadge: "bg-red-50 text-red-700",
    linkedPill: "border-red-700 text-bx-ink hover:bg-red-700 hover:text-white",
    linkedBadge: "bg-red-700 text-white group-hover:bg-white group-hover:text-red-700",
    linkedGlow: "from-red-500/20",
  },
  gold: {
    glow: "bg-yellow-400/20",
    legendBadge: "bg-yellow-50 text-yellow-700",
    linkedPill: "border-yellow-500 text-bx-ink hover:bg-yellow-500 hover:text-white",
    linkedBadge: "bg-yellow-500 text-white group-hover:bg-white group-hover:text-yellow-600",
    linkedGlow: "from-yellow-400/20",
  },
  blue: {
    glow: "bg-blue-500/15",
    legendBadge: "bg-blue-50 text-blue-700",
    linkedPill: "border-blue-600 text-bx-ink hover:bg-blue-600 hover:text-white",
    linkedBadge: "bg-blue-600 text-white group-hover:bg-white group-hover:text-blue-600",
    linkedGlow: "from-blue-500/20",
  },
  cyan: {
    glow: "bg-cyan-400/20",
    legendBadge: "bg-cyan-50 text-cyan-600",
    linkedPill: "border-cyan-500 text-bx-ink hover:bg-cyan-500 hover:text-white",
    linkedBadge: "bg-cyan-500 text-white group-hover:bg-white group-hover:text-cyan-500",
    linkedGlow: "from-cyan-400/20",
  },
  orange: {
    glow: "bg-orange-500/15",
    legendBadge: "bg-orange-50 text-orange-700",
    linkedPill: "border-orange-600 text-bx-ink hover:bg-orange-600 hover:text-white",
    linkedBadge: "bg-orange-600 text-white group-hover:bg-white group-hover:text-orange-600",
    linkedGlow: "from-orange-500/20",
  },
};

const CITY_PAGE_HREFS: Record<string, string> = {
  // India
  hyderabad: "/india/hyderabad",
  bangalore: "/india/bangalore",
  bengaluru: "/india/bangalore",
  chennai: "/india/chennai",
  delhi: "/india/delhi",
  "new delhi": "/india/delhi",
  "delhi ncr": "/india/delhi",
  mumbai: "/india/mumbai",
  pune: "/india/pune",
  // Saudi Arabia
  riyadh: "/saudi-arabia/riyadh",
  jeddah: "/saudi-arabia/jeddah",
  dammam: "/saudi-arabia/dammam",
  khobar: "/saudi-arabia/al-khobar",
  "al khobar": "/saudi-arabia/al-khobar",
  "al-khobar": "/saudi-arabia/al-khobar",
  // Canada
  toronto: "/canada/toronto",
  vancouver: "/canada/vancouver",
  mississauga: "/canada/mississauga",
};

export default function AreasWeServe({
  data,
  accent = "purple",
  maxCities = 20,
}: {
  data: CitiesData;
  accent?: CountryAccent;
  maxCities?: number;
}) {
  const theme = AREAS_ACCENT[accent];
  // Round-robin across regional clusters up to maxCities pills so every region is represented.
  // Only link cities that have a dedicated city page.
  const cities: { name: string; href?: string }[] = [];
  const maxLen = Math.max(0, ...data.clusters.map((c) => c.cities.length));
  for (let i = 0; i < maxLen && cities.length < maxCities; i++) {
    for (const cluster of data.clusters) {
      if (cities.length >= maxCities) break;
      const city = cluster.cities[i];
      if (city) {
        cities.push({
          name: city,
          href: CITY_PAGE_HREFS[city.trim().toLowerCase()],
        });
      }
    }
  }
  const hasAnyLinkedCity = cities.some((c) => Boolean(c.href));

  return (
    <Section id="cities" className="relative overflow-hidden bg-white">
      {/* Soft ambient glows */}
      <div
        aria-hidden
        className={cx("pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full blur-3xl", theme.glow)}
      />
      <div
        aria-hidden
        className={cx("pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full blur-3xl", theme.glow)}
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" />

        {hasAnyLinkedCity && (
          <Reveal className="mt-8 inline-flex items-center gap-2 font-poppins text-sm text-bx-muted">
            <span className={cx("inline-flex h-5 w-5 items-center justify-center rounded-full", theme.legendBadge)}>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span>Cities with a dedicated guide are marked — tap to view city-specific details.</span>
          </Reveal>
        )}

        {/* Cities Pills Grid */}
        <Reveal className="mb-12 mt-10 flex flex-wrap justify-center gap-3 md:gap-4">
          {cities.map((city) => {
            if (city.href) {
              return (
                <Link
                  key={city.name}
                  href={city.href}
                  className={cx(
                    "group relative inline-flex items-center gap-2 rounded-full border-2 bg-white px-5 py-2.5 font-poppins text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg md:px-6 md:py-3 md:text-lg",
                    theme.linkedPill
                  )}
                >
                  <span>{city.name}</span>
                  <span
                    className={cx(
                      "inline-flex h-4 w-4 items-center justify-center rounded-full transition-colors duration-300 md:h-5 md:w-5",
                      theme.linkedBadge
                    )}
                  >
                    <ArrowUpRight className="h-3 w-3 md:h-3.5 md:w-3.5" aria-hidden />
                  </span>
                  <span
                    aria-hidden
                    className={cx(
                      "pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r to-transparent opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100",
                      theme.linkedGlow
                    )}
                  />
                </Link>
              );
            }

            return (
              <div
                key={city.name}
                className="inline-flex cursor-default select-none items-center rounded-full border border-dashed border-gray-300 bg-gray-50 px-5 py-2.5 font-poppins text-sm font-medium text-gray-600 md:px-6 md:py-3 md:text-lg"
              >
                <span>{city.name}</span>
              </div>
            );
          })}
        </Reveal>

        <Reveal>
          <CtaLink label="Talk to an expert" href="#start" source="country-areas" />
        </Reveal>

        <div className="mt-12 border-t border-bx-line pt-8">
          <p className="font-poppins text-sm text-bx-muted md:text-base">{data.note}</p>
        </div>
      </div>
    </Section>
  );
}
