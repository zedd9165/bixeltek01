"use client";
// sections/BeyondMetros.tsx
// No cards. A photo strip whose panel widths are proportional to each tier's
// share of orders, then a full-bleed photo band carrying the COD ring.
// Each number keeps its own limits and source right next to it.

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import type { MetrosData } from "../types";
import { CountUp, CtaLink, Eyebrow, Reveal, Section, SourceLink, TONE } from "./_shared";
import tier3Img from "@/assets/local-market.jpg";
import metroImg from "@/assets/india-gate-delhi-1-attr-hero.jpeg";
import tier2Img from "@/assets/local-business.jpg";
import codImg from "@/assets/retail-overview.jpg";

const TIER_IMG: Record<string, { src: StaticImageData; alt: string; caption: string }> = {
  "Tier 3 cities": {
    src: tier3Img,
    alt: "A busy local market street with shopfronts and shoppers",
    caption: "Small-town bazaars, now buying online",
  },
  "Metros and Tier 1": {
    src: metroImg,
    alt: "India Gate in New Delhi representing metro and Tier 1 markets",
    caption: "Where most brands already look",
  },
  "Tier 2 cities": {
    src: tier2Img,
    alt: "Local business storefront in a growing Indian city",
    caption: "Growing cities with real spending power",
  },
};
const COD_IMG = codImg;

function Ring({ value }: { value: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-44 w-44 shrink-0 md:h-52 md:w-52">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="10" />
        <motion.circle
          cx="60" cy="60" r={r} fill="none" stroke="url(#cp-cod)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="cp-cod" x1="0" x2="1">
            <stop offset="0" stopColor="#FDBA74" />
            <stop offset="1" stopColor="#FB7185" />
          </linearGradient>
        </defs>
      </svg>
      <p className="absolute inset-0 grid place-items-center font-inter text-5xl font-extrabold tracking-tight text-white md:text-6xl">
        <span><CountUp value={value} />%</span>
      </p>
    </div>
  );
}

export default function BeyondMetros({ data }: { data: MetrosData }) {
  const total = data.tiers.reduce((a, t) => a + t.value, 0);

  return (
    <Section tone="tint" id="beyond-metros">
      {/* header */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
            {data.h2}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-bx-muted md:text-[17px]">{data.approach}</p>
          <div className="mt-6"><CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} /></div>
        </Reveal>
      </div>

      {/* tier photo strip: panel width = share of orders */}
      <div className="mt-14 md:mt-16">
        <div
          className="flex flex-col gap-3 md:h-[460px] md:flex-row"
          role="img"
          aria-label={data.tiers.map((t) => `${t.label} ${t.value}%`).join(", ")}
        >
          {data.tiers.map((t, i) => {
            const img = TIER_IMG[t.label];
            const isLead = t.value === Math.max(...data.tiers.map((x) => x.value));
            return (
              <motion.figure
                key={t.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{ flexGrow: t.value, flexBasis: 0 }}
                className="group relative min-h-[220px] overflow-hidden rounded-[32px]"
              >
                {img && (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                )}
                {/* tone wash + readability gradient */}
                <div className="absolute inset-0 mix-blend-multiply opacity-60" style={{ background: TONE[t.tone].solid }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p
                    className={`font-inter font-extrabold leading-none tracking-tight text-white ${
                      isLead ? "text-6xl md:text-8xl" : "text-5xl md:text-6xl"
                    }`}
                  >
                    {t.value}%
                  </p>
                  <p className="mt-2 font-inter text-base font-bold text-white md:text-lg">{t.label}</p>
                  {img && <p className="mt-1 text-sm text-white/75">{img.caption}</p>}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* COD: full-bleed photo band, ring floats on the image */}
      <Reveal className="relative mt-14 overflow-hidden rounded-[36px] md:mt-20">
        <Image
          src={COD_IMG}
          alt="A delivery rider handing a parcel to a customer at their doorstep"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="relative flex flex-col items-start gap-8 p-8 md:flex-row md:items-center md:gap-14 md:p-14 lg:p-16">
          <Ring value={data.cod.value} />
          <div className="max-w-xl">
            <p className="font-inter text-2xl font-bold leading-tight text-white md:text-3xl">{data.cod.label}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/80 md:text-base">{data.cod.body}</p>
            <SourceLink source={data.cod.source} className="mt-4 text-white/70 hover:text-white" />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}