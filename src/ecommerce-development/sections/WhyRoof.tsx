"use client";
// sections/WhyRoof.tsx
// "Why Bixeltek": literally "under one roof". A roof-line SVG spans the pillars, which
// stand as three columns; trust stats form the foundation strip and badges sit
// beside the intro. Placeholder stats are tagged in dev only (see data flags).

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import type { WhyRoofData } from "../types";
import { PlaceholderTag, Reveal, Section, SectionHead, toneAt, cx } from "./_shared";

export default function WhyRoof({ data }: { data: WhyRoofData }) {
  // Unverified numbers never ship: placeholders render in dev only.
  const stats = data.trustStats.filter((s) => !s.placeholder || process.env.NODE_ENV !== "production");
  return (
    <Section tone="tint">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} />
        <Reveal delay={0.1} className="flex flex-wrap gap-3 lg:justify-end">
          {data.badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 rounded-2xl border border-bx-line bg-white px-4 py-3 shadow-sm">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-bx-soft text-bx-primary"><Award className="h-5 w-5" /></span>
              <div>
                <p className="font-inter text-sm font-bold text-bx-ink">{b.label}</p>
                <p className="text-[11px] text-bx-muted">{b.sub}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      {/* roof + pillars */}
      <div className="relative mt-16">
        <svg viewBox="0 0 1000 90" preserveAspectRatio="none" className="hidden h-20 w-full md:block" aria-hidden>
          <defs>
            <linearGradient id="ecomRoof" x1="0" x2="1">
              <stop offset="0" stopColor="#670EF7" />
              <stop offset="1" stopColor="rgb(244,140,200)" />
            </linearGradient>
          </defs>
          <motion.path d="M10 86 L500 8 L990 86" fill="none" stroke="url(#ecomRoof)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
        </svg>
        <div className="grid gap-5 md:-mt-1 md:grid-cols-3">
          {data.pillars.map((p, i) => {
            const t = toneAt(i);
            return (
              <Reveal key={p.title} delay={0.2 + i * 0.1}>
                <article className={cx("group relative h-full overflow-hidden rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1", t.card)}>
                  <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 font-inter text-[120px] font-black leading-none text-white/60">{i + 1}</span>
                  <span className={cx("relative grid h-11 w-11 place-items-center rounded-2xl shadow-md", t.icon)}><BadgeCheck className="h-5 w-5" /></span>
                  <h3 className="relative mt-6 font-inter text-xl font-bold leading-snug text-bx-ink">{p.title}</h3>
                  <p className={cx("relative mt-2.5 text-sm leading-relaxed", t.text)}>{p.text}</p>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: t.solid }} />
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* foundation: trust stats */}
        <Reveal delay={0.3} className="mt-5">
          <dl className={cx("grid grid-cols-2 overflow-hidden rounded-3xl bg-bx-ink text-white", stats.length > 2 && "lg:grid-cols-4")}>
            {stats.map((s, i) => (
              <div key={s.label} className={cx("relative p-6 md:p-7", i > 0 && "lg:border-l lg:border-white/10", i % 2 === 1 && "border-l border-white/10", i > 1 && "border-t border-white/10 lg:border-t-0")}>
                <PlaceholderTag show={s.placeholder} className="absolute right-3 top-3" />
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block bg-gradient-to-r from-white to-[#D9C8FF] bg-clip-text font-inter text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">{s.value}</span>
                  <span className="mt-2 block text-xs leading-relaxed text-white/60 md:text-sm">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
