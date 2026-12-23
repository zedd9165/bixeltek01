"use client";
// sections/RealProjects.tsx
// Inspired by CampaignShowcaseSection (wall variant): copy + CTA on the left,
// three vertical scrolling columns on the right:
//   Col 1 (down): Web design & development projects
//   Col 2 (up, middle): Paid media / Meta Ads campaign creatives
//   Col 3 (down): Web design, ecommerce & mobile commerce projects

import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import type { RealProjectsData } from "../types";
import { CtaLink, Eyebrow, Reveal, Section } from "./_shared";

// Web design screenshots (from WebDesignWorkShowcase.tsx)
import promenadeImg from "@/assets/promenade-full.png";
import innovwayzImg from "@/assets/innovwayz-full.png";
import revitaImg from "@/assets/revita-full.png";
import rootedTreeImg from "@/assets/rootedtreeservices.com_(hd screenshot).png";
import cloudUpskillImg from "@/assets/cloudupskill-full.png";
import omaImg from "@/assets/omacomputers.com_home_(hd screenshot).png";
import pawgoImg from "@/assets/pawgo-full.png";
import binHindiImg from "@/assets/binhindi-full.png";
import guerrImg from "@/assets/guerr-case-study-1.jpeg";

// Campaign creatives (from services/meta-ads/page.tsx)
import realEstateCampaignImg from "@/assets/meta-ads-campaigns/realppestate.jpeg";
import dentalCampaignImg from "@/assets/meta-ads-campaigns/dental.jpeg";
import ecomCampaignImg from "@/assets/meta-ads-campaigns/ecom.jpeg";
import cafeCampaignImg from "@/assets/meta-ads-campaigns/cafe.jpeg";
import interiorCampaignImg from "@/assets/meta-ads-campaigns/interior.jpeg";
import fitnessCampaignImg from "@/assets/meta-ads-campaigns/fitness.jpeg";
import b2bCampaignImg from "@/assets/meta-ads-campaigns/b2b.jpeg";
import itSolutionsCampaignImg from "@/assets/meta-ads-campaigns/it-solutions.jpeg";

interface ShowcaseTile {
  src: StaticImageData;
  alt: string;
  label: string;
  objectTop?: boolean;
}

const COL_WEB_1: ShowcaseTile[] = [
  { src: promenadeImg, alt: "Promenade Dental website design", label: "Promenade Dental", objectTop: true },
  { src: innovwayzImg, alt: "Innovwayz corporate website", label: "Innovwayz", objectTop: true },
  { src: revitaImg, alt: "Revita Dentistry website", label: "Revita Dentistry", objectTop: true },
  { src: rootedTreeImg, alt: "Rooted Tree Services website", label: "Rooted Tree Services", objectTop: true },
];

const COL_CAMPAIGNS_MID: ShowcaseTile[] = [
  { src: realEstateCampaignImg, alt: "Real estate Meta ad creative", label: "Real Estate Campaign" },
  { src: dentalCampaignImg, alt: "Dental clinic Meta ad creative", label: "Dental Campaign" },
  { src: ecomCampaignImg, alt: "D2C ecommerce Meta ad creative", label: "Ecommerce Campaign" },
  { src: cafeCampaignImg, alt: "Cafe & hospitality Meta ad creative", label: "Hospitality Campaign" },
  { src: interiorCampaignImg, alt: "Interior design Meta ad creative", label: "Interior Design Campaign" },
  { src: fitnessCampaignImg, alt: "Fitness brand Meta ad creative", label: "Fitness Campaign" },
  { src: b2bCampaignImg, alt: "B2B lead generation Meta ad creative", label: "B2B Campaign" },
  { src: itSolutionsCampaignImg, alt: "IT solutions Meta ad creative", label: "IT Solutions Campaign" },
];

const COL_WEB_2: ShowcaseTile[] = [
  { src: cloudUpskillImg, alt: "Cloud Upskill WordPress website", label: "Cloud Upskill", objectTop: true },
  { src: omaImg, alt: "OMA Computer Systems WooCommerce store", label: "OMA Computers", objectTop: true },
  { src: pawgoImg, alt: "Pawgo pet grooming web application", label: "Pawgo", objectTop: true },
  { src: binHindiImg, alt: "Bin Hindi Law website", label: "Bin Hindi Law", objectTop: true },
  { src: guerrImg, alt: "Guerr mobile commerce app and backend", label: "Guerr" },
];

const MOTION_CSS = `
@keyframes rp-y-up{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes rp-y-down{from{transform:translateY(-50%)}to{transform:translateY(0)}}
.rp-y-up{animation:rp-y-up var(--rp-d,55s) linear infinite;will-change:transform}
.rp-y-down{animation:rp-y-down var(--rp-d,55s) linear infinite;will-change:transform}
.rp-pause:hover .rp-y-up,.rp-pause:hover .rp-y-down,
.rp-pause:focus-within .rp-y-up,.rp-pause:focus-within .rp-y-down{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){
  .rp-y-up,.rp-y-down{animation:none!important}
  .rp-dup{display:none!important}
  .rp-wall{overflow-y:auto!important}
}
`;

const MASK_Y = "linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent)";

function TileCard({ item, hidden = false }: { item: ShowcaseTile; hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-bx-line bg-[#0b0a12] shadow-sm"
    >
      <Image
        src={item.src}
        alt={hidden ? "" : item.alt}
        fill
        sizes="(min-width:1024px) 220px, 33vw"
        className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
          item.objectTop ? "object-top" : "object-center"
        }`}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 pt-8"
      >
        <p className="truncate font-inter text-xs font-semibold text-white">{item.label}</p>
      </div>
    </div>
  );
}

function WallColumn({
  items,
  direction,
  duration,
  offset,
}: {
  items: ShowcaseTile[];
  direction: "down" | "up";
  duration: number;
  offset: number;
}) {
  const groupClass = "flex flex-col gap-3 sm:gap-4 pb-3 sm:pb-4";
  const style = { "--rp-d": `${duration}s`, animationDelay: `-${offset}s` } as CSSProperties;

  return (
    <div className="h-full overflow-hidden">
      <div className={`${direction === "down" ? "rp-y-down" : "rp-y-up"} flex flex-col`} style={style}>
        <div className={groupClass}>
          {items.map((item, i) => (
            <TileCard key={i} item={item} />
          ))}
        </div>
        <div className={`rp-dup ${groupClass}`} aria-hidden="true">
          {items.map((item, i) => (
            <TileCard key={i} item={item} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RealProjects({ data }: { data: RealProjectsData }) {
  return (
    <Section tone="tint" id="real-projects">
      <style>{MOTION_CSS}</style>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left copy + case study links */}
        <Reveal className="lg:col-span-5">
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
            {data.h2}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-bx-muted md:text-lg">
            {data.intro}
          </p>

          <div className="mt-8">
            <CtaLink label="Connect with us" href="#start" source="india-real-projects" />
          </div>
        </Reveal>

        {/* Right 3-column scrolling showcase: Web (down) | Campaigns (up) | Web (down) */}
        <div
          className="rp-pause rp-wall grid h-[440px] grid-cols-2 gap-3 overflow-hidden sm:h-[560px] sm:grid-cols-3 sm:gap-4 lg:col-span-7 lg:h-[660px]"
          style={{ WebkitMaskImage: MASK_Y, maskImage: MASK_Y }}
          role="region"
          aria-label="Websites, ecommerce stores, and ad campaigns delivered by Bixeltek"
        >
          <WallColumn items={COL_WEB_1} direction="down" duration={55} offset={0} />
          <WallColumn items={COL_CAMPAIGNS_MID} direction="up" duration={68} offset={16} />
          <div className="hidden h-full overflow-hidden sm:block">
            <WallColumn items={COL_WEB_2} direction="down" duration={60} offset={30} />
          </div>
        </div>
      </div>
    </Section>
  );
}
