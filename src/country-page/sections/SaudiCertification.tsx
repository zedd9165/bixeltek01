"use client";

import React from "react";
import Image from "next/image";
import ftcciLogo from "@/assets/ftcci-logo.jpg";
import { CtaLink, Eyebrow } from "./_shared";

export default function SaudiCertification() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white py-12 text-[#08080C] sm:py-14">
      <div className="mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left copy */}
          <div className="max-w-2xl">
            <Eyebrow>WHAT YOU CAN VERIFY</Eyebrow>
            <h2 className="mt-3 font-inter text-4xl font-extrabold leading-[1.05] tracking-tight text-[#08080C] sm:text-[44px] lg:text-[54px] xl:text-[58px]">
              One team for the whole path from click{" "}
              <span className="whitespace-nowrap">to customer.</span>
            </h2>
            <p className="mt-4 font-poppins text-lg leading-relaxed text-neutral-600 sm:text-xl lg:text-[21px]">
              Bixeltek is a Google Partner digital marketing agency serving businesses across Saudi Arabia that also builds the bilingual website or app your ads send people to. Clients across India, Canada, the US and Saudi Arabia.
            </p>
            <div className="mt-5">
              <CtaLink label="Talk to an expert" href="#start" source="saudi-certification" />
            </div>
          </div>

          {/* Right verifiable partner & chamber badges */}
          <div className="grid shrink-0 grid-cols-2 gap-4 sm:gap-5">
            <a
              href="https://www.google.com/partners/agency?id=2188074075"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4 transition-colors hover:border-[#670EF7]/40"
            >
              <img
                src="https://www.gstatic.com/partners/badge/images/2024/PartnerBadgeClickable.svg"
                alt="Google Partner Badge"
                width={200}
                height={80}
                className="h-16 w-auto sm:h-20"
              />
            </a>
            <a
              href="https://www.goodfirms.co/company/bixeltek"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4 transition-colors hover:border-[#670EF7]/40"
            >
              <img
                src="https://assets.goodfirms.co/badges/color-badge/top-digital-marketing-companies.svg"
                alt="Top Digital Marketing Company on GoodFirms"
                width={170}
                height={80}
                className="h-16 w-auto sm:h-20"
              />
            </a>
            <div className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4">
              <img
                src="/new-logo.png"
                alt="BigCommerce Partner"
                width={120}
                height={80}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </div>
            <div className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#FAFBFF] px-6 py-4">
              <Image
                src={ftcciLogo}
                alt="FTCCI - Federation of Telangana Chambers of Commerce and Industry"
                width={180}
                height={64}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
