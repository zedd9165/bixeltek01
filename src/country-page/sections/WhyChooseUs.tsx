"use client";
// sections/WhyChooseUs.tsx
// Data-driven "Why choose us" 6-card section for country pages.

import { Layers, Compass, Smartphone, Workflow, ShieldCheck, Target } from "lucide-react";
import type { WhyChooseUsData } from "../types";
import { Eyebrow, Reveal, Section } from "./_shared";

const ICONS = [Layers, Compass, Smartphone, Workflow, ShieldCheck, Target];

type CountryAccent = "purple" | "green" | "red" | "gold" | "blue" | "cyan" | "orange";

const WHY_ACCENT: Record<CountryAccent, { card: string; icon: string }> = {
  purple: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-bx-primary/40 hover:shadow-[0_24px_60px_-30px_rgb(var(--bx-primary)/.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-bx-primary/10 text-bx-primary transition-colors duration-300 group-hover:bg-bx-primary group-hover:text-white",
  },
  green: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-green-600/40 hover:shadow-[0_24px_60px_-30px_rgba(22,163,74,0.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-green-50 text-green-700 transition-colors duration-300 group-hover:bg-green-700 group-hover:text-white",
  },
  red: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-red-600/40 hover:shadow-[0_24px_60px_-30px_rgba(220,38,38,0.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-700 transition-colors duration-300 group-hover:bg-red-700 group-hover:text-white",
  },
  gold: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:shadow-[0_24px_60px_-30px_rgba(234,179,8,0.4)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-yellow-50 text-yellow-600 transition-colors duration-300 group-hover:bg-yellow-500 group-hover:text-white",
  },
  blue: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/40 hover:shadow-[0_24px_60px_-30px_rgba(37,99,235,0.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white",
  },
  cyan: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_24px_60px_-30px_rgba(6,182,212,0.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-cyan-50 text-cyan-500 transition-colors duration-300 group-hover:bg-cyan-500 group-hover:text-white",
  },
  orange: {
    card: "group relative flex flex-col rounded-[24px] border border-bx-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/45 hover:shadow-[0_24px_60px_-30px_rgba(234,88,12,0.35)]",
    icon: "grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-600 transition-colors duration-300 group-hover:bg-orange-600 group-hover:text-white",
  },
};

export default function WhyChooseUs({
  data,
  accent = "purple",
}: {
  data: WhyChooseUsData;
  accent?: CountryAccent;
}) {
  const theme = WHY_ACCENT[accent];
  return (
    <Section tone="tint" id="why-choose-us">
      <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
            {data.h2}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-bx-muted md:text-lg">
            {data.intro}
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item, i) => {
          const IconComp = ICONS[i % ICONS.length];
          return (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className={theme.card}
            >
              <div className="flex items-center justify-between">
                <span className={theme.icon}>
                  <IconComp className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-inter text-xs font-bold tracking-widest text-bx-muted/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-inter text-xl font-bold tracking-tight text-bx-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-bx-muted">
                {item.description}
              </p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
