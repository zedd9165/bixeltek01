"use client";
// sections/NowStats.tsx
// "India, right now". A ledger of four sourced figures that count up in view,
// hairline-divided like a market board. Each figure carries its own source chip.

import Image from "next/image";
import ftcciLogo from "@/assets/ftcci-logo.jpg";
import type { NowData } from "../types";
import { CountUp, Eyebrow, Highlight, Reveal, SourceLink, cx } from "./_shared";

const ACCENTS = [
  "from-bx-primary to-fuchsia-500",
  "from-orange-500 to-rose-500",
  "from-emerald-600 to-teal-500",
  "from-blue-600 to-bx-primary",
];

export default function NowStats({ data, showBadges = false }: { data: NowData; showBadges?: boolean }) {
  return (
    <section id="india-now" className="relative scroll-mt-24 overflow-hidden bg-white py-20 font-poppins text-bx-ink lg:py-28">
      <div aria-hidden className="bx-dot-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            <Highlight text={data.h2} highlight={data.highlight} />
          </h2>

          {showBadges && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <div className="flex items-center justify-center">
                <Image
                  src={ftcciLogo}
                  alt="FTCCI - Federation of Telangana Chambers of Commerce and Industry"
                  className="h-16 w-auto object-contain md:h-20"
                />
              </div>
              <a
                href="https://www.google.com/partners/agency?id=2188074075"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-opacity hover:opacity-85"
              >
                <img
                  src="https://www.gstatic.com/partners/badge/images/2024/PartnerBadgeClickable.svg"
                  alt="Google Partner Badge"
                  className="h-16 w-auto md:h-20"
                />
              </a>
              <a
                href="https://www.goodfirms.co/company/bixeltek"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-opacity hover:opacity-85"
              >
                <img
                  src="https://assets.goodfirms.co/badges/color-badge/top-digital-marketing-companies.svg"
                  title="Top Digital Marketing Company"
                  alt="Top Digital Marketing Company on GoodFirms"
                  className="h-16 w-auto md:h-20"
                />
              </a>
            </div>
          )}
        </Reveal>

        <div className="mt-14 grid overflow-hidden rounded-[28px] border border-bx-line bg-white shadow-[0_40px_80px_-50px_rgb(var(--bx-ink)/.35)] md:grid-cols-2 lg:grid-cols-4">
          {data.stats.map((s, i) => (
            <Reveal
              key={s.caption}
              delay={i * 0.08}
              className={cx(
                "min-w-0 group relative flex flex-col justify-between gap-6 p-6 transition-colors hover:bg-bx-tint sm:p-7 lg:p-8",
                i > 0 && "border-t border-bx-line md:border-t-0",
                i % 2 === 1 && "md:border-l",
                i >= 2 && "md:border-t lg:border-t-0",
                i > 0 && "lg:border-l"
              )}
            >
              <span aria-hidden className={cx("absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100", ACCENTS[i % ACCENTS.length])} />
              <div className="min-w-0">
                <p className="flex items-baseline gap-2 font-inter font-extrabold tracking-[-0.04em]">
                  <span className={cx("bg-gradient-to-br bg-clip-text text-6xl text-transparent xl:text-7xl", ACCENTS[i % ACCENTS.length])}>
                    {s.prefix}<CountUp value={s.value} decimals={s.decimals} />{s.suffix}
                  </span>
                  {s.unit && <span className="text-lg font-bold tracking-tight text-bx-ink/80">{s.unit}</span>}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-bx-muted">{s.caption}</p>
              </div>
              <SourceLink source={s.source} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-14 max-w-5xl text-center">
          <p className="font-inter text-xl font-medium leading-relaxed text-bx-ink/85 md:text-2xl">{data.body}</p>
          <a href="#problems" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-bx-deep underline decoration-bx-primary/30 decoration-2 underline-offset-4 hover:decoration-bx-primary">
            Where we usually find the gaps ↓
          </a>
        </Reveal>
      </div>
    </section>
  );
}
