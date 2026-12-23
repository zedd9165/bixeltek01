"use client";
// sections/SeasonInsight.tsx
// Seasonal selling, built from what the data actually says, laid out to fit one view:
//   header (with "what the data covers")
//   ┌ left: two compact figure cards ┐ ┌ right: "How we plan a season" as points ┐
//   │ 21% → be ready before the rush │ │ 1 Before · 2 Before · 3 During · 4 After │
//   │ 85% → make small baskets count │ │ note + CTA                               │
//   └ caveat                         ┘ └──────────────────────────────────────────┘
// No festival dates and no lead times (doc instruction).

import { motion } from "framer-motion";
import { Database, ShoppingBasket, TrendingUp } from "lucide-react";
import type { CalendarData, SeasonInsight as Insight } from "../types";
import { CountUp, CtaLink, Eyebrow, Reveal, Section, SourceLink, cx } from "./_shared";

/* ───────── visuals ───────── */

/** Last year vs this year, indexed (last year = 100). Shows the size of the jump only. */
function GrowthBars({ pct }: { pct: number }) {
  const prev = (100 / (100 + pct)) * 100;
  return (
    <div className="flex h-24 items-end gap-3" aria-hidden>
      {[
        { label: "2025", h: prev, cls: "bg-white/30" },
        { label: "2026", h: 100, cls: "bg-white" },
      ].map((b, i) => (
        <div key={b.label} className="flex h-full w-10 flex-col items-center justify-end gap-1.5">
          <motion.span
            initial={{ height: 0 }}
            whileInView={{ height: `${b.h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className={cx("w-full rounded-t-lg", b.cls)}
          />
          <span className="text-[10px] font-semibold text-white/70">{b.label}</span>
        </div>
      ))}
    </div>
  );
}

/** 20 baskets, each = 5% of orders. Filled ones are orders under ₹1,000. */
function BasketGrid({ pct }: { pct: number }) {
  const filled = Math.round(pct / 5);
  return (
    <div aria-hidden>
      <div className="grid w-fit grid-cols-5 gap-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: i * 0.03 }}
            className={cx("grid h-5 w-5 place-items-center rounded-md", i < filled ? "bg-white text-bx-primary" : "bg-white/15 text-white/40")}
          >
            <ShoppingBasket className="h-3 w-3" />
          </motion.span>
        ))}
      </div>
      <p className="mt-1.5 text-[10px] font-medium text-white/60">1 basket = 5% of orders</p>
    </div>
  );
}

/** Compact, horizontal: purple figure on the left, what it means on the right. */
function InsightCard({ item, index }: { item: Insight; index: number }) {
  return (
    <Reveal delay={index * 0.1} className="flex-1">
      <article className="grid h-full overflow-hidden rounded-[24px] border border-bx-line bg-white shadow-[0_30px_60px_-45px_rgb(var(--bx-ink)/.45)] md:grid-cols-[1.05fr_1fr]">
        <div className="relative overflow-hidden bg-gradient-to-br from-bx-primary via-[#5A0BDB] to-bx-deep p-6 text-white">
          <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-fuchsia-400/30 blur-3xl" />
          <div className="relative flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
                {item.visual === "growth" ? <TrendingUp className="h-3 w-3" /> : <ShoppingBasket className="h-3 w-3" />}
                The data
              </p>
              <p className="mt-1 font-inter text-5xl font-extrabold tracking-[-0.04em]">
                <CountUp value={item.value} />{item.suffix}
              </p>
            </div>
            {item.visual === "growth" ? <GrowthBars pct={item.value} /> : <BasketGrid pct={item.value} />}
          </div>
          <p className="relative mt-3 text-[13px] leading-snug text-white/80">{item.label}</p>
        </div>

        <div className="flex flex-col justify-center p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-bx-deep">What it means for you</p>
          <h3 className="mt-1.5 font-inter text-xl font-bold tracking-tight text-bx-ink">{item.meaningTitle}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-bx-muted">{item.meaning}</p>
        </div>
      </article>
    </Reveal>
  );
}

/* ───────── section ───────── */

const PHASE: Record<string, { dot: string; tag: string }> = {
  Before: { dot: "bg-bx-primary text-white", tag: "bg-bx-soft text-bx-deep" },
  During: { dot: "bg-orange-500 text-white", tag: "bg-orange-50 text-orange-700" },
  After: { dot: "bg-emerald-600 text-white", tag: "bg-emerald-50 text-emerald-700" },
};

export default function SeasonInsight({ data }: { data: CalendarData }) {
  return (
    <Section id="calendar" className="!py-14 lg:!py-16">
      {/* header */}
      <Reveal className="mx-auto max-w-5xl text-center">
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">{data.h2}</h2>
        <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-bx-muted md:text-lg">{data.intro}</p>
      </Reveal>

      {/* one view: figures left, plan right */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* left: what the data shows */}
        <div className="flex flex-col gap-4">
          {data.insights.map((it, i) => <InsightCard key={it.meaningTitle} item={it} index={i} />)}
          <p className="px-1 text-sm font-medium text-bx-ink/70">{data.caveat}</p>
        </div>

        {/* right: the plan as points */}
        <Reveal delay={0.1} className="h-full">
          <div className="flex h-full flex-col rounded-[24px] bg-bx-tint p-6 ring-1 ring-bx-line md:p-7">
            <h3 className="font-inter text-xl font-bold text-bx-ink md:text-2xl">{data.planTitle}</h3>

            <ol className="relative mt-5 space-y-4">
              <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-gradient-to-b from-bx-primary via-orange-400 to-emerald-500 opacity-40" />
              {data.plan.map((p, i) => (
                <li key={p.title} className="relative flex gap-4">
                  <span className={cx("relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full font-inter text-sm font-bold ring-4 ring-bx-tint", PHASE[p.phase]?.dot)}>
                    {i + 1}
                  </span>
                  <div>
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="font-inter text-[15px] font-bold text-bx-ink">{p.title}</span>
                      <span className={cx("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", PHASE[p.phase]?.tag)}>
                        {p.phase} the season
                      </span>
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-bx-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-auto border-t border-bx-line pt-5">
              <p className="text-[13px] leading-relaxed text-bx-ink/75">{data.note}</p>
              <div className="mt-4">
                <CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
