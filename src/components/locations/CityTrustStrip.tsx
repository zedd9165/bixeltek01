import React from "react";
import Image from "next/image";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityPageData } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";
import ftcciLogo from "@/assets/ftcci-logo.jpg";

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
            <h2 className="mt-3 text-4xl sm:text-[44px] lg:text-[54px] xl:text-[58px] font-extrabold tracking-tight leading-[1.05] font-inter text-[#08080C]">
              {trustStrip.heading}
            </h2>
            <p className="mt-4 text-lg sm:text-xl lg:text-[21px] leading-relaxed text-neutral-600 font-poppins">
              {trustStrip.body}
            </p>
            <div className="mt-4">
              <CityActionButton cta={trustStrip.cta} variant="link-light" />
            </div>
          </div>

          {/* Right verifiable partner & chamber badges */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 shrink-0">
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
                className="h-16 sm:h-20 w-auto"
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
                className="h-16 sm:h-20 w-auto"
              />
            </a>
            <div className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4">
              <img
                src="/new-logo.png"
                alt="BigCommerce Partner"
                width={120}
                height={80}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </div>
            <div className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4">
              <Image
                src={ftcciLogo}
                alt="FTCCI - Federation of Telangana Chambers of Commerce and Industry"
                width={180}
                height={64}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
