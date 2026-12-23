"use client";
// sections/BixeltekStandard.tsx
// Six promises as an expanding photo-panel row (like the industries section).
// Desktop: one panel is open, the rest collapse to a vertical title; hover,
// focus or click opens another. Mobile: every panel is stacked and fully open.

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Eyebrow, Reveal, Section } from "./_shared";
import plainLanguageImg from "@/assets/creative-people-working-office.jpg";
import honestNumbersImg from "@/assets/why-choose-bixeltek-for-analytics.jpeg";
import yourAssetsImg from "@/assets/laptop-office-wooden-table-workplace-technology-concept.jpg";
import rupeesImg from "@/assets/audit-hero.jpg";
import namedPersonImg from "@/assets/bixeltek-team.jpeg";
import noEmptyPromisesImg from "@/assets/meeting.avif";

type Point = { title: string; description: string };
type StandardData = { eyebrow: string; h2: string; points: Point[] };

const META: { src: StaticImageData; alt: string; tag: string }[] = [
  { src: plainLanguageImg, alt: "Team members collaborating and explaining ideas clearly", tag: "Clarity" },
  { src: honestNumbersImg, alt: "Analytics and performance reporting on screen", tag: "Reporting" },
  { src: yourAssetsImg, alt: "Laptop and workspace representing client-owned digital assets", tag: "Ownership" },
  { src: rupeesImg, alt: "Transparent project audit and pricing breakdown", tag: "Pricing" },
  { src: namedPersonImg, alt: "Bixeltek team members working together", tag: "People" },
  { src: noEmptyPromisesImg, alt: "Straightforward strategy discussion in a meeting", tag: "Honesty" },
];

function Body({ p, n }: { p: Point; n: number }) {
  return (
    <>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-violet-300">
        {String(n).padStart(2, "0")} · Our promise
      </p>
      <h3 className="mt-2 font-inter text-2xl font-extrabold leading-tight tracking-tight text-white md:text-3xl">
        {p.title}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/80">{p.description}</p>
    </>
  );
}

export default function BixeltekStandard({ data }: { data: StandardData }) {
  const [active, setActive] = useState(0);

  return (
    <Section tone="tint" id="standard">
      <Reveal className="max-w-3xl">
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
          {data.h2}
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 md:mt-16">
        <div className="flex flex-col gap-3 md:h-[540px] md:flex-row">
          {data.points.map((p, i) => {
            const m = META[i % META.length];
            const open = i === active;
            return (
              <article
                key={p.title}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={p.title}
                style={{ flexGrow: open ? 6 : 1, flexBasis: 0 }}
                className={`group relative min-h-[320px] cursor-pointer overflow-hidden rounded-[28px] border bg-[#0b0814] outline-none transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-violet-400 md:min-h-0 md:min-w-[84px] ${
                  open ? "border-violet-500/60" : "border-white/10"
                }`}
              >
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`object-cover transition-all duration-700 ${
                    open ? "scale-100 opacity-100" : "scale-110 opacity-45 md:grayscale"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07050f] via-[#07050f]/55 to-[#07050f]/10" />

                {/* chip + number */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                  <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur">
                    {m.tag}
                  </span>
                  <span className="font-inter text-xs font-bold text-white/60">{String(i + 1).padStart(2, "0")}</span>
                </div>

                {/* mobile: always open */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:hidden">
                  <Body p={p} n={i + 1} />
                </div>

                {/* desktop: open panel */}
                <div
                  className={`absolute inset-x-0 bottom-0 hidden p-8 transition-opacity duration-500 md:block ${
                    open ? "opacity-100 delay-200" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Body p={p} n={i + 1} />
                </div>

                {/* desktop: collapsed vertical title */}
                <p
                  className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-inter text-lg font-bold text-white/85 transition-opacity duration-300 [writing-mode:vertical-rl] md:block ${
                    open ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  {p.title}
                </p>
              </article>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}