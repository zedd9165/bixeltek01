"use client";
// sections/ClientPartners.tsx
// 3-row alternating LTR / RTL / LTR client logo marquee modeled after
// innovwayz Partners.tsx, populated with Bixeltek's client logos from ClientLogo.tsx.

import React from "react";
import Image, { type StaticImageData } from "next/image";
import { Eyebrow, Reveal } from "./_shared";

import daddyshark from "@/assets/daddyshark logo-01.png";
import cycas from "@/assets/CYCAS-INVESTMENT-ADVISORS-2048x1677.png";
import durrat from "@/assets/durrat_logo.png";
import edify from "@/assets/edify-new-logo-1.webp";
import wheels from "@/assets/head-logo.png";
import markham from "@/assets/Logo-300x79.png.webp";
import tumble from "@/assets/TumbleWash-Logo.webp";
import revita from "@/assets/Revita-Logo-without-background-02-Colored-Font-01.png";
import blooming from "@/assets/Logo2-2048x548.png";
import pawgo from "@/assets/pawgologo.png";
import listiyo from "@/assets/ListiyoFamilyDental_Primary_Mark.webp";
import rooted from "@/assets/Rooted_Logo_new-4-wbg.png";
import oma from "@/assets/OMA-Computer-System-Trading-2-2048x426.webp";
import cloud from "@/assets/logo-2.png";
import binhindi from "@/assets/binhindi.png";
import innovwayz from "@/assets/innovwayz.avif";
import promenade from "@/assets/PDlogo_red3.webp";
import cellfashion from "@/assets/cell-fashion-us.webp";
import hasiniestate from "@/assets/hasiniestates.webp";
import martin from "@/assets/martin.png";
import whitestar from "@/assets/white-star.webp";
import enaara from "@/assets/enaara.webp";
import wefound from "@/assets/we-found-global.webp";
import sac from "@/assets/scorpion-arabia-logo.png";

interface ClientLogo {
  id: string;
  name: string;
  src: StaticImageData;
  scale?: number;
  text?: string;
  bgColor?: string;
  href?: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { id: "c1", name: "Daddy Shark Consultation", src: daddyshark, scale: 1.1, href: "https://daddyshark.sa/" },
  { id: "c2", name: "Cycas Investments", src: cycas, scale: 1, href: "https://cycas.co.in/" },
  { id: "c3", name: "Cell Fashion", src: cellfashion, scale: 1, href: "https://cellfashionusa.com/" },
  { id: "c4", name: "Durrat", src: durrat, scale: 1.3 },
  { id: "c5", name: "Edify", src: edify, scale: 1, href: "https://edifyworldschoolbalapur.com/" },
  { id: "c6", name: "Wheels On Site", src: wheels, scale: 0.8, href: "https://wheelsonsite.com/" },
  { id: "c7", name: "Innovwayz", src: innovwayz, scale: 0.8, href: "https://innovwayz.com/" },
  { id: "c8", name: "Promenade Dentistry", src: promenade, scale: 1, href: "https://www.promenadedds.com/" },
  { id: "c9", name: "White Star", src: whitestar, scale: 1, href: "https://www.whitestardumpsters.com/" },
  { id: "c10", name: "Hasini Estate", src: hasiniestate, scale: 1.2, href: "https://www.hasiniestates.in/" },
  { id: "c11", name: "Enaara High School", src: enaara, text: "Enaara High School", scale: 1.2, href: "https://www.enaraahighschool.com/" },
  { id: "c12", name: "Markham Dentistry", src: markham, scale: 1, href: "https://markhamgatewaydentistry.ca/" },
  { id: "c13", name: "Tumble Wash", src: tumble, scale: 1, href: "/case-studies/Tumblewash-Casestudy" },
  { id: "c14", name: "Revita Dentistry", src: revita, scale: 1.3, href: "https://revitadentistry.ca/" },
  { id: "c15", name: "Blooming", src: blooming, scale: 1 },
  { id: "c16", name: "Pawgo", src: pawgo, scale: 1, href: "https://pawgo.com/" },
  { id: "c17", name: "Listiyo", src: listiyo, scale: 1, href: "https://listiyofamilydentalca.com/" },
  { id: "c18", name: "Rooted", src: rooted, scale: 1, href: "https://rootedtreeservices.com/" },
  { id: "c19", name: "OMA Computer Systems", src: oma, scale: 1, href: "https://omacomputers.com/" },
  { id: "c20", name: "Cloud Upskill", src: cloud, scale: 1.3, href: "https://cloudupskills.com/" },
  { id: "c21", name: "Bin Hindi Law", src: binhindi, scale: 1.2, href: "https://www.binhindilaw.sa/en" },
  { id: "c22", name: "Martin", src: martin, scale: 1, href: "https://martincarpetcleaning.com/" },
  { id: "c23", name: "We Found Global", src: wefound, scale: 1.2, bgColor: "#000", href: "https://wefoundglobal.com/" },
  { id: "c24", name: "Scorpion Arabia", src: sac, scale: 1, href: "https://scorpion-contracting.com/" },
];

const ROWS = 3;
const ROW_SIZE = Math.ceil(CLIENT_LOGOS.length / ROWS);
const CLIENT_ROWS = Array.from({ length: ROWS }, (_, idx) =>
  CLIENT_LOGOS.slice(idx * ROW_SIZE, (idx + 1) * ROW_SIZE)
);

function PartnerCard({ logo }: { logo: ClientLogo }) {
  const card = (
    <div className="group flex h-[96px] w-[170px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-4 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-bx-primary/40 hover:shadow-[0_12px_32px_rgba(103,14,247,0.12)] md:h-[120px] md:w-[220px] md:p-5">
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden">
        <Image
          src={logo.src}
          alt={logo.name}
          width={160}
          height={64}
          className={`w-auto object-contain transition-transform duration-300 ${
            logo.text ? "max-h-10 md:max-h-12 max-w-[75%]" : "max-h-14 md:max-h-16 max-w-[80%]"
          } ${logo.bgColor ? "rounded px-2 py-1" : ""}`}
          style={{
            transform: `scale(${Math.min(logo.scale ?? 1, 1.15)})`,
            ...(logo.bgColor ? { backgroundColor: logo.bgColor } : {}),
          }}
        />
        {logo.text && (
          <span className="max-w-full truncate font-inter text-[11px] font-bold tracking-tight text-bx-ink">
            {logo.text}
          </span>
        )}
      </div>
    </div>
  );

  if (logo.href && logo.href !== "#") {
    return (
      <a
        href={logo.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={logo.name}
        className="inline-block shrink-0 rounded-xl"
      >
        {card}
      </a>
    );
  }

  return card;
}

export default function ClientPartners() {
  return (
    <section className="w-full overflow-hidden bg-white py-16 font-poppins text-bx-ink lg:py-24">
      <style>{`
        @keyframes cp-partners-ltr {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-33.333%, 0, 0); }
        }
        @keyframes cp-partners-rtl {
          from { transform: translate3d(-33.333%, 0, 0); }
          to   { transform: translate3d(0, 0, 0); }
        }
        .cp-partners-track {
          display: flex;
          width: max-content;
          animation: cp-partners-ltr linear infinite;
        }
        .cp-partners-track.reverse {
          animation-name: cp-partners-rtl;
        }
        .cp-partners-row:hover .cp-partners-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .cp-partners-track {
            animation: none !important;
          }
        }
      `}</style>
      <div className="mx-auto px-4 md:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-6xl text-center lg:mb-16">
          <div className="flex justify-center">
            <Eyebrow>Our Clients</Eyebrow>
          </div>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
            Trusted by Businesses Across Industries
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-bx-muted md:text-lg">
            Partnering with growing companies across India, Saudi Arabia, the UAE, the USA, Canada, the UK, and Ireland.
          </p>
        </Reveal>

        <div className="space-y-5 md:space-y-6">
          {CLIENT_ROWS.map((rowClients, rowIndex) => {
            const isReversed = rowIndex % 2 === 1;
            return (
              <div
                key={rowIndex}
                className="cp-partners-row relative w-full overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent_0,black_40px,black_calc(100%-40px),transparent_100%)] md:[mask-image:linear-gradient(to_right,transparent_0,black_100px,black_calc(100%-100px),transparent_100%)]"
                dir="ltr"
              >
                <div
                  className={`cp-partners-track gap-4 pr-4 md:gap-6 md:pr-6 ${isReversed ? "reverse" : ""}`}
                  style={{ animationDuration: `${45 + rowIndex * 5}s` }}
                >
                  {[...rowClients, ...rowClients, ...rowClients].map((logo, idx) => (
                    <PartnerCard key={`${logo.id}-${idx}`} logo={logo} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
