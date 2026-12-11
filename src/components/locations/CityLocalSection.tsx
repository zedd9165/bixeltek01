"use client";

import React from "react";
import Image from "next/image";
import { Globe2, MapPin } from "lucide-react";
import type { CityPageData } from "@/types/cityPage";
import hyderabadImg from "@/assets/Hyderabad.jpg";

interface CityLocalSectionProps {
  localRelevance: CityPageData["localRelevance"];
}

const REGIONS = ["India", "Canada", "United States", "Saudi Arabia", "UAE"];

export default function CityLocalSection({
  localRelevance,
}: CityLocalSectionProps) {
  return (
    <section className="w-full bg-[#F6F7FA] py-20 text-[#08080C] sm:py-24 lg:py-28 border-b border-neutral-200">
      <div className="mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visual City & Active Markets Card */}
          <div className="lg:col-span-6 lg:order-1">
            <div className="group overflow-hidden rounded-3xl border border-neutral-200/80 bg-[#0D051B] text-white shadow-[0_20px_50px_rgba(13,5,27,0.14)]">
              <div className="relative h-64 w-full overflow-hidden sm:h-80">
                <Image
                  src={localRelevance.image ?? hyderabadImg}
                  alt={localRelevance.office?.label ?? localRelevance.eyebrow}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D051B] via-[#0D051B]/35 to-transparent" />

                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0D051B]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200 font-poppins">
                  {localRelevance.office ? (
                    <>
                      <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>{localRelevance.office.label}</span>
                    </>
                  ) : (
                    <>
                      <Globe2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <span>{localRelevance.eyebrow}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="relative p-7 sm:p-9">
                {localRelevance.office && (
                  <div className="mb-6 border-b border-white/10 pb-5">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-300">
                      Office Address
                    </p>
                    <address className="mt-2 not-italic font-inter text-lg font-bold leading-relaxed text-white sm:text-xl">
                      {localRelevance.office.address}
                    </address>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 font-poppins text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
                    <Globe2 className="h-4 w-4 text-[#8B5CF6]" />
                    <span>Active Markets</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {REGIONS.map((region) => (
                      <span
                        key={region}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-poppins text-xs font-medium text-neutral-200"
                      >
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-6 lg:order-2">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#670EF7]/20 bg-[#F3EEFF] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#670EF7] font-poppins">
              <span className="h-1.5 w-1.5 rounded-full bg-[#670EF7]" />
              <span>{localRelevance.eyebrow}</span>
            </div>

            <h2 className="font-inter text-3xl font-extrabold leading-[1.12] tracking-tight text-[#08080C] sm:text-4xl lg:text-[44px]">
              {localRelevance.heading}
            </h2>

            <div className="mt-5 space-y-4 font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg">
              {localRelevance.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <p className="mt-7 border-t border-neutral-200 pt-5 font-poppins text-sm leading-relaxed text-neutral-500">
              {localRelevance.bridgeLine}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
