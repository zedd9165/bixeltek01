"use client";
// sections/WhyBixeltek.tsx
// "Why choose us": left-content / right-image split layout followed by the
// interactive "before you hire" checklist.

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ListChecks, PartyPopper } from "lucide-react";
import type { WhyData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";
import { CARD_THEMES, CtaButton } from "./_newSectionParts";
import whyEcomImg from "@/assets/why-choose-bixeltek-for-shopify.webp";

function ProgressRing({ done, total }: { done: number; total: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const pct = total === 0 ? 0 : done / total;
  return (
    <div
      className="relative grid h-[72px] w-[72px] shrink-0 place-items-center"
      role="img"
      aria-label={`${done} of ${total} questions ticked`}
    >
      <svg width="72" height="72" viewBox="0 0 72 72" className="-rotate-90">
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="6"
        />
        <motion.circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="rgb(var(--bx-pink))"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      </svg>
      <span className="absolute font-mono text-sm font-bold text-white">
        {done}/{total}
      </span>
    </div>
  );
}

export default function WhyBixeltek({
  data,
  onCta,
}: {
  data: WhyData;
  onCta?: (source: string) => void;
}) {
  const [ticked, setTicked] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const allDone =
    ticked.size === data.askList.length && data.askList.length > 0;

  return (
    <Section id="why-us" tone="tint">
      {/* ───────── Left content / Right image split ───────── */}
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* Left: eyebrow, title, description, pillars & CTA */}
        <div className="flex flex-col justify-between">
          <div>
            <SectionHead
              eyebrow={data.eyebrow}
              title={data.h2}
              intro={data.intro}
              className="max-w-none"
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.pillars.map((p, i) => {
                const theme = CARD_THEMES[i % CARD_THEMES.length];
                return (
                  <motion.article
                    key={p.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className={cx(
                      "flex flex-col rounded-2xl border bg-white/85 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)]",
                      theme.border
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cx(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                          theme.iconBg
                        )}
                      >
                        <Icon name={p.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="font-inter text-base font-bold leading-snug text-[#08080C]">
                        {p.title}
                      </h3>
                    </div>
                    <p className="mt-3 font-poppins text-sm leading-relaxed text-gray-600">
                      {p.text}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-bx-line pt-6">
            <p className="max-w-xl font-poppins text-sm leading-relaxed text-bx-muted">
              {data.closingNote}
            </p>
            <CtaButton cta={data.cta} onCta={onCta} tone="dark" />
          </div>
        </div>

        {/* Right: full-height image matching left column */}
        <Reveal className="flex h-full">
          <div className="relative min-h-[340px] w-full flex-1 overflow-hidden rounded-[28px] border border-bx-line bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] lg:min-h-full">
            <Image
              src={whyEcomImg}
              alt="Custom ecommerce storefront design and shopping experience by Bixeltek"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      {/* ───────── ask-any-developer checklist ───────── */}
      {data.askList.length > 0 && (
        <Reveal className="mt-16">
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
              <div className="flex items-center gap-4">
                <ProgressRing done={ticked.size} total={data.askList.length} />
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    <ListChecks
                      className="h-3.5 w-3.5 text-bx-pink"
                      aria-hidden
                    />{" "}
                    Before you hire
                  </span>
                  <h3 className="mt-3 font-inter text-xl font-bold leading-snug tracking-tight md:text-2xl">
                    {data.askTitle}
                  </h3>
                </div>
              </div>

              <ul className="mt-7 grid gap-3 md:grid-cols-2">
                {data.askList.map((q, i) => {
                  const on = ticked.has(i);
                  return (
                    <li key={q}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(i)}
                        className={cx(
                          "flex h-full w-full items-start gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-pink",
                          on
                            ? "border-emerald-300/30 bg-emerald-400/10"
                            : "border-white/10 bg-white/5 hover:bg-white/10"
                        )}
                      >
                        <span
                          className={cx(
                            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            on
                              ? "border-emerald-300 bg-emerald-400 text-[#08080C]"
                              : "border-white/30 text-transparent"
                          )}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span
                          className={cx(
                            "font-poppins text-sm leading-relaxed",
                            on ? "text-white" : "text-white/80"
                          )}
                        >
                          {q}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div aria-live="polite" className="mt-4 min-h-[1.5rem]">
                <AnimatePresence>
                  {allDone && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 font-poppins text-sm font-medium text-emerald-300"
                    >
                      <PartyPopper className="h-4 w-4" aria-hidden /> That’s
                      your shortlist checklist. Ask us all six.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
