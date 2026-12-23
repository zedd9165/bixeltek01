"use client";
// sections/Growth.tsx
// "Ecommerce SEO and product discovery": a staggered discovery path. Six stepping stones, each with a muted "Today" line
// (the problem) and a highlighted "We build" line (the fix), joined by a dashed route on large screens.
// Data: data.growth  (items[], note, cta{ label, source, href })

import { motion } from "framer-motion";
import { Check, Compass, X } from "lucide-react";
import type { GrowthData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";
import { CARD_THEMES, CardGlow, CtaButton } from "./_newSectionParts";

export default function Growth({
  data,
  onCta,
}: {
  data: GrowthData;
  onCta?: (source: string) => void;
}) {
  return (
    <Section id="be-found" tone="tint">
      <SectionHead
        eyebrow={data.eyebrow}
        title={data.h2}
        intro={data.intro}
        align="center"
        className="max-w-4xl"
      />

      <div className="relative mt-14">
        {/* dashed route behind the cards (large screens only) */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block"
          viewBox="0 0 900 96"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0 52 C 90 8, 170 92, 300 48 S 520 6, 600 50 S 800 90, 900 40"
            fill="none"
            stroke="rgb(var(--bx-pink))"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeDasharray="6 9"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </svg>

        <div className="relative grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {data.items.map((item, i) => {
            const theme = CARD_THEMES[i % CARD_THEMES.length];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={cx(
                  "group relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white/80 p-7 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] sm:p-8",
                  theme.border,
                  // gentle stagger so the cards read as a path, not a flat grid
                  i % 3 === 1 && "lg:translate-y-8"
                )}
              >
                <CardGlow gradient={theme.glow} accent={theme.accent} />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className={cx("flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm", theme.iconBg)}>
                    <Icon name={item.icon ?? "search"} className="h-5 w-5" />
                  </span>
                  <span
                    className={cx(
                      "rounded-full border px-3 py-1 font-mono text-[11px] font-semibold",
                      theme.badge
                    )}
                  >
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 font-inter text-xl font-bold leading-snug tracking-tight text-[#08080C]">
                  {item.title}
                </h3>

                <ul className="relative z-10 mt-5 flex flex-1 flex-col gap-4 font-poppins text-sm leading-relaxed">
                  <li className="flex gap-3 text-gray-500">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                      <X className="h-3 w-3" aria-hidden />
                    </span>
                    <span>
                      <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-600">
                        Today
                      </span>
                      {item.problem}
                    </span>
                  </li>
                  <li className="flex flex-1 gap-3 text-gray-800">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    <span>
                      <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                        We build
                      </span>
                      {item.fix}
                    </span>
                  </li>
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-20 lg:mt-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[28px] border border-gray-100 bg-white/70 p-7 text-center backdrop-blur-xl sm:p-9">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-purple-200 bg-purple-50 text-purple-600">
            <Compass className="h-5 w-5" aria-hidden />
          </span>
          <p className="max-w-2xl font-poppins text-sm leading-relaxed text-gray-600 sm:text-[15px]">{data.note}</p>
          <CtaButton cta={data.cta} onCta={onCta} />
        </div>
      </Reveal>
    </Section>
  );
}