"use client";
// sections/LeakFinder.tsx
// "Sound familiar?" on the Bixeltek purple. Six white cards in one scroll-snap row
// (2 wide cards + a peek of the 3rd on desktop) with arrows and pagination dots. Each card:
// the owner's quote up top, then what is happening → what it costs you →
// what we do → what you can expect. The cost line is the "leak" (rose), the
// expectation is the fix (green).

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Droplets, Sparkles } from "lucide-react";
import type { ProblemItem, ProblemsData } from "../types";
import { CtaLink, Eyebrow, Icon, Reveal, TONE, cx } from "./_shared";

const PARTS: { key: keyof Pick<ProblemItem, "happening" | "cost" | "fix" | "expect">; label: string }[] = [
  { key: "happening", label: "What is happening" },
  { key: "cost", label: "What it costs you" },
  { key: "fix", label: "What we do" },
  { key: "expect", label: "What you can expect" },
];

function ProblemCard({ item, index }: { item: ProblemItem; index: number }) {
  const t = TONE[item.tone];
  const [mobileTab, setMobileTab] = useState<"leak" | "fix">("leak");
  const visibleParts = PARTS.filter((p) =>
    mobileTab === "leak" ? p.key === "happening" || p.key === "cost" : p.key === "fix" || p.key === "expect"
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-white p-5 text-bx-ink transition-transform duration-300 hover:-translate-y-1.5 sm:p-6 md:p-7">
      <span aria-hidden className="pointer-events-none absolute -right-2 -top-5 select-none font-inter text-[110px] font-black leading-none tracking-tighter text-bx-primary/[0.05]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-start gap-3.5">
        <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-2xl", t.icon)}>
          <Icon name={item.icon} className="h-5 w-5" />
        </span>
        <h3 className="font-inter text-lg font-bold leading-snug md:text-[19px] my-auto">{item.quote}</h3>
      </div>

      {item.solution ? (
        <div className="relative mt-5 flex flex-1 flex-col justify-between border-t border-dashed border-bx-line pt-5">
          <div className="rounded-xl bg-emerald-50/70 p-4 ring-1 ring-emerald-200/70">
            <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              How we fix it
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-bx-ink/85">{item.solution}</p>
          </div>
        </div>
      ) : (
        <>
          {/* Mobile: 2-tab switcher so card height stays compact */}
          <div className="relative mt-4 flex rounded-xl bg-bx-tint p-1 md:hidden" role="tablist" aria-label="Problem details">
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "leak"}
              onClick={() => setMobileTab("leak")}
              className={cx(
                "flex-1 rounded-lg py-2 text-xs font-bold transition-all",
                mobileTab === "leak" ? "bg-white text-bx-ink shadow-sm" : "text-bx-muted"
              )}
            >
              The leak
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "fix"}
              onClick={() => setMobileTab("fix")}
              className={cx(
                "flex-1 rounded-lg py-2 text-xs font-bold transition-all",
                mobileTab === "fix" ? "bg-white text-bx-ink shadow-sm" : "text-bx-muted"
              )}
            >
              How we fix it
            </button>
          </div>

          {/* Mobile active tab boxes */}
          <dl className="relative mt-3.5 grid flex-1 gap-3 md:hidden">
            {visibleParts.map((p) => {
              const cost = p.key === "cost";
              const expect = p.key === "expect";
              return (
                <div
                  key={p.key}
                  className={cx(
                    "rounded-xl p-3.5",
                    cost ? "bg-rose-50 ring-1 ring-rose-100" : expect ? "bg-emerald-50 ring-1 ring-emerald-100" : "bg-bx-tint ring-1 ring-bx-line"
                  )}
                >
                  <dt
                    className={cx(
                      "flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em]",
                      cost ? "text-rose-600" : expect ? "text-emerald-700" : "text-bx-deep"
                    )}
                  >
                    {cost && <Droplets className="h-3.5 w-3.5" />}
                    {expect && <Sparkles className="h-3.5 w-3.5" />}
                    {p.label}
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-bx-ink/80">{item[p.key]}</dd>
                </div>
              );
            })}
          </dl>

          {/* Desktop/Tablet: 2 × 2 grid */}
          <dl className="relative mt-5 hidden flex-1 gap-3.5 border-t border-dashed border-bx-line pt-5 md:grid md:grid-cols-2 md:gap-4">
            {PARTS.map((p) => {
              const cost = p.key === "cost";
              const expect = p.key === "expect";
              return (
                <div
                  key={p.key}
                  className={cx(
                    "rounded-xl p-3.5",
                    cost ? "bg-rose-50 ring-1 ring-rose-100" : expect ? "bg-emerald-50 ring-1 ring-emerald-100" : "bg-bx-tint ring-1 ring-bx-line"
                  )}
                >
                  <dt
                    className={cx(
                      "flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em]",
                      cost ? "text-rose-600" : expect ? "text-emerald-700" : "text-bx-deep"
                    )}
                  >
                    {cost && <Droplets className="h-3.5 w-3.5" />}
                    {expect && <Sparkles className="h-3.5 w-3.5" />}
                    {p.label}
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-bx-ink/80">{item[p.key]}</dd>
                </div>
              );
            })}
          </dl>
        </>
      )}
    </article>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const I = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous problem" : "Next problem"}
      className="grid h-12 w-12 place-items-center rounded-full bg-white text-bx-primary shadow-[0_10px_30px_-10px_rgba(20,0,60,0.6)] transition-all hover:-translate-y-0.5 hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-white"
    >
      <I className="h-5 w-5" />
    </button>
  );
}

export default function LeakFinder({ data }: { data: ProblemsData }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const count = data.items.length;

  const step = useCallback(() => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const s = step();
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    // at the very end the last card is "active", even if it can't snap to the left edge
    setActive(el.scrollLeft >= max - 4 ? count - 1 : s ? Math.round(el.scrollLeft / s) : 0);
  }, [count, step]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left = Math.max(0, Math.min(i, count - 1)) * step();
    el.scrollTo({ left: Math.min(left, max), behavior: "smooth" });
  };

  // Step from where the row actually is (not from `active`): at the end of the row the
  // last card can't snap to the left edge, so `active` runs ahead of the scroll position.
  const move = (dir: -1 | 1) => {
    const el = trackRef.current;
    const s = step();
    if (!el || !s) return;
    const pos = el.scrollLeft / s;
    goTo(dir < 0 ? Math.ceil(pos - 0.05) - 1 : Math.floor(pos + 0.05) + 1);
  };

  return (
    <section id="problems" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-bx-primary via-[#5A0BDB] to-bx-deep py-20 font-poppins text-white lg:py-28">
      {/* texture + light leaks on the brand purple */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-fuchsia-400/30 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-[440px] w-[440px] rounded-full bg-indigo-400/30 blur-[140px]" />

      <div className="relative mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-6xl">
            <Eyebrow dark>{data.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">{data.h2}</h2>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-white/75 md:text-lg">{data.intro}</p>
          </Reveal>
          <div className="flex shrink-0 items-center gap-3">
            <ArrowButton dir="prev" disabled={atStart} onClick={() => move(-1)} />
            <ArrowButton dir="next" disabled={atEnd} onClick={() => move(1)} />
          </div>
        </div>

        {/* one row of wide cards: 2 + a peek of the 3rd on desktop, 1 + peek on tablet and phone */}
        <div
          ref={trackRef}
          onScroll={sync}
          role="region"
          aria-roledescription="carousel"
          aria-label={data.eyebrow}
          className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-pl-4 gap-5 overflow-x-auto scroll-smooth px-4 pb-6 pt-2 [scrollbar-width:none] md:-mx-6 md:scroll-pl-6 md:px-6 lg:ml-0 lg:mr-[-5vw] lg:gap-6 lg:pl-0 lg:pr-[5vw] lg:[scroll-padding-left:0] [&::-webkit-scrollbar]:hidden"
        >
          {data.items.map((it, i) => (
            <div
              key={it.quote}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className={cx(
                "w-[86%] shrink-0 snap-start",
                it.solution
                  ? "md:w-[calc((100%-1.25rem)/1.8)] lg:w-[calc((90vw-4rem-3rem)/3.15)]"
                  : "md:w-[calc((100%-1.25rem)/1.35)] lg:w-[calc((90vw-4rem-1.5rem)/2.2)]"
              )}
            >
              <ProblemCard item={it} index={i} />
            </div>
          ))}
        </div>

        {/* pagination */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <span className="font-inter text-sm font-semibold tabular-nums text-white/80">
            {String(active + 1).padStart(2, "0")} <span className="text-white/40">/ {String(count).padStart(2, "0")}</span>
          </span>
          <div className="flex items-center gap-2">
            {data.items.map((it, i) => (
              <button
                key={it.quote}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to problem ${i + 1}`}
                aria-current={i === active}
                className={cx("h-2 rounded-full transition-all duration-300", i === active ? "w-8 bg-white" : "w-2 bg-white/35 hover:bg-white/60")}
              />
            ))}
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl font-inter text-xl font-semibold leading-relaxed md:text-2xl">{data.outro}</p>
          <CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} variant="white" />
        </Reveal>
      </div>
    </section>
  );
}
