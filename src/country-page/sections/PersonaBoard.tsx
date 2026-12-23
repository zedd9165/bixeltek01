"use client";
// sections/PersonaBoard.tsx
// "Find yourself in this list." Purple-backed endless horizontal marquee of imaged
// industry/persona cards (no arrows), centered header, and MSME footnote below.

import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import type { IconName, PersonasData } from "../types";
import { Eyebrow, Icon, Reveal, SourceLink, TONE, TONES, cx } from "./_shared";

import localBusinessImg from "@/assets/local-business.jpg";
import ecomImg from "@/assets/ecom-overview.webp";
import clinicImg from "@/assets/medical-clinics-overview.jpg";
import educationImg from "@/assets/education-overview.jpg";
import realEstateImg from "@/assets/real-estate-overview.jpg";
import manufacturingImg from "@/assets/manufacturing-overview.jpg";
import foodImg from "@/assets/food-beverage-overview.jpg";
import hospitalityImg from "@/assets/hospitality-overview.jpg";
import techImg from "@/assets/technology-overview.jpg";
import consultingImg from "@/assets/consulting-overview.jpg";
import travelImg from "@/assets/travel-overview.jpg";
import accountingImg from "@/assets/accounting-overview.jpg";

const PERSONA_IMG: Partial<Record<IconName, StaticImageData>> = {
  store: localBusinessImg,
  bag: ecomImg,
  "shopping-bag": ecomImg,
  stethoscope: clinicImg,
  school: educationImg,
  "graduation-cap": educationImg,
  building: realEstateImg,
  "building-2": realEstateImg,
  factory: manufacturingImg,
  utensils: foodImg,
  "map-pin": hospitalityImg,
  plane: travelImg,
  rocket: techImg,
  scale: accountingImg,
  "briefcase-business": consultingImg,
  car: manufacturingImg,
  cpu: techImg,
  activity: clinicImg,
  gem: ecomImg,
  shirt: ecomImg,
  ship: travelImg,
  monitor: techImg,
  package: ecomImg,
  boxes: manufacturingImg,
  home: realEstateImg,
  settings: manufacturingImg,
  globe: techImg,
  laptop: techImg,
};

export default function PersonaBoard({
  data,
  ctaHref = "#start",
}: {
  data: PersonasData;
  ctaHref?: string;
}) {
  const items = [...data.items, ...data.items];

  return (
    <section
      id="who-we-help"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-bx-primary via-[#5A0BDB] to-bx-deep py-20 font-poppins text-white lg:py-28"
    >
      <style>{`
        @keyframes cp-persona-scroll {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
        .cp-persona-track {
          display: flex;
          width: max-content;
          animation: cp-persona-scroll 65s linear infinite;
        }
        .cp-persona-marquee:hover .cp-persona-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .cp-persona-track {
            animation: none !important;
          }
        }
      `}</style>

      {/* texture + light leaks matching LeakFinder */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-fuchsia-400/30 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-[440px] w-[440px] rounded-full bg-indigo-400/30 blur-[140px]" />

      {/* Centered header */}
      <div className="relative mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center">
            <Eyebrow dark>{data.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
            {data.h2}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {data.intro}
          </p>
        </Reveal>
      </div>

      {/* Endless horizontal marquee */}
      <div
        className="cp-persona-marquee relative mt-14 w-full overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-x-hidden"
        dir="ltr"
      >
        <div
          className="cp-persona-track gap-6 pr-6"
          style={{ animationDuration: `${Math.max(65, data.items.length * 6)}s` }}
        >
          {items.map((p, idx) => {
            const origIndex = idx % data.items.length;
            const tone = TONES[origIndex % TONES.length];
            const t = TONE[tone];
            const img = p.image ?? PERSONA_IMG[p.icon] ?? localBusinessImg;
            const isDup = idx >= data.items.length;

            return (
              <article
                key={`${p.who}-${idx}`}
                aria-hidden={isDup ? true : undefined}
                className="group relative flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[26px] bg-white text-bx-ink shadow-[0_30px_60px_-30px_rgba(20,0,60,0.55)] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[340px] lg:w-[380px]"
              >
                {/* Card image */}
                <div className="relative h-44 w-full overflow-hidden bg-bx-tint sm:h-48">
                  <Image
                    src={img}
                    alt={p.who}
                    fill
                    sizes="(max-width: 768px) 320px, 380px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className={cx("grid h-10 w-10 place-items-center rounded-xl shadow-md", t.icon)}>
                      <Icon name={p.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-inter text-xs font-bold tracking-wider text-bx-ink">
                      {String(origIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-inter text-lg font-bold leading-snug text-bx-ink md:text-xl">
                      {p.who}
                    </h3>
                    {p.thinking ? (
                      <>
                        <p className="mt-2.5 text-sm italic leading-relaxed text-bx-ink/80">
                          {p.thinking}
                        </p>
                        <div className="mt-4 rounded-xl bg-bx-tint p-3.5 ring-1 ring-bx-line">
                          <p className={cx("text-[10px] font-bold uppercase tracking-[0.16em]", t.text)}>
                            Where we’d start
                          </p>
                          <p className="mt-1 text-[13px] leading-relaxed text-bx-muted">
                            {p.start}
                          </p>
                        </div>
                      </>
                    ) : (
                      <p className="mt-3 text-[14px] leading-relaxed text-bx-muted">
                        {p.start}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-dashed border-bx-line pt-4">
                    <a
                      href={ctaHref}
                      tabIndex={isDup ? -1 : undefined}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-bx-deep transition-colors hover:text-bx-primary"
                    >
                      <span>Talk to an expert</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Footnote */}
      {data.footnote && (
        <div className="relative mx-auto mt-12 w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
          <Reveal>
            <div className="rounded-[28px] border border-white/15 bg-white/10 p-7 backdrop-blur-md md:p-9">
              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
                <p className="font-inter text-6xl font-extrabold tracking-[0.01em] text-white md:text-7xl">
                  {data.footnote.stat}
                </p>
                <div>
                  <p className="text-[15px] leading-relaxed text-white/85">{data.footnote.text}</p>
                  <SourceLink source={data.footnote.source} className="mt-2 text-white/75 hover:text-white" />
                  <p className="mt-4 font-inter text-lg font-semibold leading-relaxed text-white md:text-xl">
                    {data.footnote.close}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      )}
    </section>
  );
}
