"use client";
// sections/LocalMarket.tsx
// "How <city> buys online": six problem -> fix cards, then a festival-calendar rail with a detail panel.
// Data: data.localMarket  (items[], calendar{ title, intro, moments[], note }, cta)

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, CalendarDays, Check, ShoppingBag } from "lucide-react";
import type { LocalMarketData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";
import { CARD_THEMES, CardGlow, CtaButton } from "./_newSectionParts";

export default function LocalMarket({
  data,
  onCta,
}: {
  data: LocalMarketData;
  onCta?: (source: string) => void;
}) {
  const { calendar } = data;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const moment = calendar.moments[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = calendar.moments.length - 1;
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="how-we-sell-here" tone="tint">
      <SectionHead
        eyebrow={data.eyebrow}
        title={data.h2}
        intro={data.intro}
        align="center"
        className="max-w-4xl"
      />

      {/* ───────── problem -> fix cards ───────── */}
      <div className="mt-14 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {data.items.map((item, i) => {
          const theme = CARD_THEMES[i % CARD_THEMES.length];
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={cx(
                "group relative flex h-full flex-col overflow-hidden rounded-[28px] border bg-white/75 p-7 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] sm:p-8",
                theme.border
              )}
            >
              <CardGlow gradient={theme.glow} accent={theme.accent} />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className={cx(
                    "flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm",
                    theme.iconBg
                  )}
                >
                  <Icon name={item.icon ?? "store"} className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-gray-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative z-10 mt-5 font-inter text-xl font-bold leading-snug tracking-tight text-[#08080C]">
                {item.title}
              </h3>

              <div className="relative z-10 mt-5 flex flex-1 flex-col">
                <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-600">
                    The problem
                  </p>
                  <p className="mt-1.5 font-poppins text-sm leading-relaxed text-gray-700">
                    {item.problem}
                  </p>
                </div>

                <span
                  aria-hidden
                  className="relative z-10 mx-auto -my-3 grid h-7 w-7 place-items-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>

                <div className="flex-1 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 pt-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                    What we do
                  </p>
                  <p className="mt-1.5 font-poppins text-sm leading-relaxed text-gray-800">
                    {item.fix}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* ───────── selling calendar ───────── */}
      <Reveal className="mt-20">
        <div className="relative overflow-hidden rounded-[32px] bg-bx-night p-7 text-white md:p-10">
          <div
            aria-hidden
            className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-bx-primary/40 blur-[100px]"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-bx-pink/20 blur-[100px]"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
              <CalendarDays className="h-3.5 w-3.5 text-bx-pink" aria-hidden /> Selling calendar
            </span>
            <h3 className="mt-5 max-w-3xl font-inter text-2xl font-bold leading-tight tracking-tight md:text-3xl">
              {calendar.title}
            </h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70">{calendar.intro}</p>

            {/* rail */}
            <div className="relative mt-10">
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-[22px] hidden h-3 w-full md:block"
                viewBox="0 0 600 12"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M4 6 L596 6"
                  fill="none"
                  stroke="rgb(var(--bx-pink))"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
              </svg>

              <div
                role="tablist"
                aria-label={calendar.title}
                className="relative -mx-2 flex snap-x gap-3 overflow-x-auto px-2 pb-3 md:justify-between md:gap-2 md:overflow-visible"
              >
                {calendar.moments.map((m, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={m.moment}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      role="tab"
                      id={`lm-tab-${i}`}
                      aria-selected={on}
                      aria-controls="lm-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => onKey(e, i)}
                      className="group/tab flex shrink-0 snap-start flex-col items-center gap-2.5 focus:outline-none"
                    >
                      <span
                        className={cx(
                          "relative grid h-11 w-11 place-items-center rounded-full border text-xs font-bold transition-all duration-300 group-focus-visible/tab:ring-2 group-focus-visible/tab:ring-bx-pink",
                          on
                            ? "scale-110 border-transparent bg-white text-bx-primary shadow-[0_0_0_6px_rgb(var(--bx-primary)/.35)]"
                            : "border-white/20 bg-white/10 text-white/70 hover:bg-white/20"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                        {on && (
                          <span className="absolute inset-0 animate-pulseRing rounded-full bg-bx-pink/50" aria-hidden />
                        )}
                      </span>
                      <span
                        className={cx(
                          "max-w-[7rem] text-center text-xs font-semibold leading-tight transition-colors",
                          on ? "text-white" : "text-white/60 group-hover/tab:text-white/90"
                        )}
                      >
                        {m.moment}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* detail */}
            <div
              id="lm-panel"
              role="tabpanel"
              aria-labelledby={`lm-tab-${active}`}
              className="mt-8 min-h-[15rem]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur md:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="font-inter text-xl font-bold tracking-tight">{moment.moment}</h4>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-white/80">
                      {moment.timing}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bx-pink">
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden /> What buyers do
                      </p>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-white/85">{moment.buyersDo}</p>
                    </div>
                    <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                        <Check className="h-3.5 w-3.5" aria-hidden /> What we set up first
                      </p>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-white/90">{moment.weSetUp}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {calendar.note && (
              <p className="mt-5 max-w-3xl text-xs leading-relaxed text-white/55">{calendar.note}</p>
            )}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 flex justify-center">
        <CtaButton cta={data.cta} onCta={onCta} />
      </div>
    </Section>
  );
}