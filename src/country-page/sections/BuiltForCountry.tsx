"use client";
// sections/BuiltForCountry.tsx
// "Designed for how India actually buys." Dark ledger: each row pairs a fact of the
// market ("In India...") with our response ("So we..."), joined by a flowing line.
// The one place each India topic is explained in full (no statistics here).

import type { LocalData } from "../types";
import { Eyebrow, Icon, Reveal, cx } from "./_shared";

const GLOWS = [
  "group-hover:text-violet-300", "group-hover:text-orange-300", "group-hover:text-emerald-300",
  "group-hover:text-sky-300", "group-hover:text-rose-300",
];

export default function BuiltForCountry({ data }: { data: LocalData }) {
  return (
    <section id="built-for-india" className="relative scroll-mt-24 overflow-hidden bg-[#06070B] py-20 font-poppins text-white lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-bx-primary/15 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <Reveal className="max-w-3xl">
          <Eyebrow dark>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">{data.h2}</h2>
          <p className="mt-5 text-base leading-relaxed text-white/60 md:text-lg">{data.intro}</p>
        </Reveal>

        <div className="mt-14 rounded-[28px] border border-white/10 bg-white/[0.02]">
          <div className="hidden grid-cols-[1fr_80px_1.3fr] border-b border-white/10 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/40 md:grid">
            <span>{data.leftLabel}</span>
            <span />
            <span>{data.rightLabel}</span>
          </div>
          <ul>
            {data.rows.map((r, i) => (
              <li key={r.inCountry} className={cx("group grid gap-4 px-6 py-7 transition-colors hover:bg-white/[0.035] md:grid-cols-[1fr_80px_1.3fr] md:items-center md:px-8", i > 0 && "border-t border-white/[0.07]")}>
                <Reveal className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition-colors group-hover:border-bx-primary/50 group-hover:bg-bx-primary/20 group-hover:text-white">
                    <Icon name={r.icon} className="h-5 w-5" />
                  </span>
                  <h3 className={cx("font-inter text-lg font-bold leading-snug transition-colors md:text-xl", "text-white", GLOWS[i % GLOWS.length])}>
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 md:hidden">{data.leftLabel}</span>
                    {r.inCountry}
                  </h3>
                </Reveal>
                <span aria-hidden className="relative hidden h-0.5 md:block">
                  <span className="cp-flow-x absolute inset-0 opacity-40 transition-opacity group-hover:opacity-100" />
                </span>
                <Reveal delay={0.05}>
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-bx-pink md:hidden">{data.rightLabel}</span>
                  <p className="text-[15px] leading-relaxed text-white/70 transition-colors group-hover:text-white/85">{r.soWe}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
