"use client";
// sections/Compliance.tsx
// "Rules for online sellers": a rule console. Pick a rule on the left, read the three-part card on the right:
// what it means / what we build / what you confirm. A disclaimer strip closes the section.
// Data: data.compliance  (items[], disclaimer) and, optionally, data.sources to show the cited source.

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpenText, ExternalLink, ShieldAlert, UserCheck, Wrench } from "lucide-react";
import type { ComplianceData, Source } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";
import { CARD_THEMES, CardGlow } from "./_newSectionParts";

export default function Compliance({
  data,
  sources = [],
}: {
  data: ComplianceData;
  sources?: Source[];
}) {
  const [active, setActive] = useState(0);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = data.items[active];
  const theme = CARD_THEMES[active % CARD_THEMES.length];
  const source = item.sourceId ? sources.find((s) => s.id === item.sourceId) : undefined;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = data.items.length - 1;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    btnRefs.current[next]?.focus();
  };

  return (
    <Section id="rules" tone="light">
      <SectionHead
        eyebrow={data.eyebrow}
        title={data.h2}
        intro={data.intro}
        align="center"
        className="max-w-4xl"
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
        {/* ───────── rule list ───────── */}
        <div
          role="tablist"
          aria-label={data.h2}
          aria-orientation="vertical"
          className="flex flex-col gap-2.5 lg:self-start"
        >
          {data.items.map((r, i) => {
            const t = CARD_THEMES[i % CARD_THEMES.length];
            const on = i === active;
            return (
              <button
                key={r.title}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                role="tab"
                id={`cp-tab-${i}`}
                aria-selected={on}
                aria-controls="cp-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={cx(
                  "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary",
                  on
                    ? cx("bg-white shadow-[0_18px_45px_rgba(0,0,0,0.08)]", t.border.split(" ")[0])
                    : "border-gray-100 bg-white/60 hover:border-gray-200 hover:bg-white"
                )}
              >
                <span
                  className={cx(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                    on ? t.iconBg : "border-gray-200 bg-gray-50 text-gray-500"
                  )}
                >
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                    Rule {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cx(
                      "mt-0.5 block font-inter text-[15px] font-bold leading-snug tracking-tight",
                      on ? "text-[#08080C]" : "text-gray-700"
                    )}
                  >
                    {r.title}
                  </span>
                </span>
                {on && (
                  <motion.span
                    layoutId="cp-marker"
                    aria-hidden
                    className={cx("absolute inset-y-3 right-0 w-1 rounded-l-full", t.dot)}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ───────── rule detail ───────── */}
        <div id="cp-panel" role="tabpanel" aria-labelledby={`cp-tab-${active}`}>
          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className={cx(
                "group relative h-full overflow-hidden rounded-[28px] border bg-white/80 p-7 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.05)] sm:p-9",
                theme.border.split(" ")[0]
              )}
            >
              <CardGlow gradient={theme.glow} accent={theme.accent} />

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className={cx("flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm", theme.iconBg)}>
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-inter text-xl font-bold leading-snug tracking-tight text-[#08080C] sm:text-2xl">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-7 space-y-4">
                  <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5">
                    <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                      <BookOpenText className="h-3.5 w-3.5" aria-hidden /> What it means
                    </p>
                    <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-700 sm:text-[15px]">
                      {item.whatItMeans}
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                        <Wrench className="h-3.5 w-3.5" aria-hidden /> What we build
                      </p>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-800">{item.weBuild}</p>
                    </div>
                    <div className="rounded-2xl border border-amber-100 bg-amber-50/80 p-5">
                      <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-700">
                        <UserCheck className="h-3.5 w-3.5" aria-hidden /> What you confirm
                      </p>
                      <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-800">{item.youConfirm}</p>
                    </div>
                  </div>

                  {source && (
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cx(
                        "inline-flex max-w-full items-center gap-2 truncate rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-opacity hover:opacity-80",
                        theme.badge
                      )}
                    >
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
                      <span className="truncate">Source: {source.label}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      <Reveal className="mt-10">
        <div className="mx-auto flex max-w-4xl items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
          <p className="font-poppins text-sm leading-relaxed text-gray-700">{data.disclaimer}</p>
        </div>
      </Reveal>
    </Section>
  );
}