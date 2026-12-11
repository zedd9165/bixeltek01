import React from "react";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";

interface CityTrustStripProps {
  trustStrip: CityPageData["trustStrip"];
}

export default function CityTrustStrip({ trustStrip }: CityTrustStripProps) {
  return (
    <section className="w-full bg-white text-[#08080C] py-12 sm:py-14 border-b border-neutral-200">
      <div className="mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left copy */}
          <div className="max-w-2xl">
            <Eyebrow>{trustStrip.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-4xl sm:text-[44px] lg:text-[54px] xl:text-[58px] font-extrabold tracking-tight leading-[1.28] font-inter text-[#08080C]">
              {trustStrip.heading}
            </h2>
            <p className="mt-4 text-lg sm:text-xl lg:text-[21px] leading-relaxed text-neutral-600 font-poppins">
              {trustStrip.body}
            </p>
            <div className="mt-4">
              <CityActionButton cta={trustStrip.cta} variant="link-light" />
            </div>
          </div>

          {/* Right verifiable partner badges */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 shrink-0">
            <a
              href={trustStrip.googlePartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4 transition-colors hover:border-[#670EF7]/40"
            >
              {/* Official Google Partner clickable asset */}
              <img
                src="https://www.gstatic.com/partners/badge/images/2024/PartnerBadgeClickable.svg"
                alt={trustStrip.googlePartnerBadgeAlt}
                width={200}
                height={80}
                className="h-20 sm:h-24 w-auto"
              />
            </a>
            <a
              href={trustStrip.goodFirmsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4 transition-colors hover:border-[#670EF7]/40"
            >
              <img
                src="https://assets.goodfirms.co/badges/color-badge/top-digital-marketing-companies.svg"
                alt={trustStrip.goodFirmsBadgeAlt}
                width={170}
                height={80}
                className="h-20 sm:h-24 w-auto"
              />
            </a>
          </div>
        </div>

        {/* Approved Client Logos Band */}
        <div className="mt-10 pt-8 border-t border-neutral-200/80">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
            {trustStrip.clientLogos.map((logo) => {
              const card = (
                <div className="flex h-16 items-center justify-center rounded-xl border border-neutral-200/90 bg-[#FAFBFF] px-4 py-2.5 transition-colors hover:border-[#670EF7]/40">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={140}
                    height={52}
                    className="max-h-10 w-auto object-contain grayscale opacity-80 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
              );

              if (logo.href) {
                return (
                  <Link key={logo.id} href={logo.href} aria-label={logo.name}>
                    {card}
                  </Link>
                );
              }
              return <div key={logo.id}>{card}</div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
