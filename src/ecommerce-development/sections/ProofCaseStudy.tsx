"use client";
// sections/ProofCaseStudy.tsx
// Proof. Centered infinite auto-scrolling carousel of case-study order-slip cards
// with left/right arrow controls, pagination pills, and pause-on-hover.

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import type { ProofCaseStudyItem, ProofData } from "../types";
import { PlaceholderTag, Reveal, Section, SectionHead, cx } from "./_shared";
import guerrImg from "@/assets/guerr-case-study.jpeg";
import guerrLogo from "@/assets/guerr_logo_black.png";
import omaImg from "@/assets/oma-casestudy.png";

const AUTO_INTERVAL_MS = 3500;

function CaseStudyCard({ cs }: { cs: ProofCaseStudyItem }) {
  const isOma = cs.imageKey === "oma";
  const img = isOma ? omaImg : guerrImg;

  return (
    <article className="grid overflow-hidden rounded-[32px] border border-bx-line bg-white shadow-[0_40px_90px_-45px_rgb(var(--bx-primary)/.45)] lg:grid-cols-[1fr_1.05fr]">
      {/* visual */}
      <div className="relative min-h-[320px] overflow-hidden bg-bx-night lg:min-h-[430px]">
        <Image
          src={img}
          alt={`${cs.client} store build by Bixeltek`}
          fill
          sizes="(max-width:1024px) 100vw, 560px"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bx-night via-bx-night/30 to-transparent" />
        {isOma ? (
          <div className="absolute left-5 top-5 rounded-2xl bg-white px-4 py-2.5 shadow-lg">
            <span className="font-inter text-sm font-bold text-bx-ink">
              {cs.client}
            </span>
          </div>
        ) : (
          <div className="absolute left-5 top-5 rounded-2xl bg-white px-4 py-2.5 shadow-lg">
            <Image src={guerrLogo} alt={cs.client} className="h-10 w-auto" />
          </div>
        )}
        <ul className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
          {cs.chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* slip */}
      <div className="flex flex-col justify-between p-7 text-left md:p-10">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-poppins text-[10px] uppercase tracking-[0.2em] text-bx-muted">
              Project · {cs.client}
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Delivered
            </span>
          </div>

          <div className="relative mt-7 pl-8">
            <span
              aria-hidden
              className="absolute bottom-10 left-[11px] top-3 w-[2px] bg-gradient-to-b from-bx-line via-bx-primary/50 to-emerald-400"
            />
            <div className="relative">
              <span className="absolute -left-8 top-0.5 h-6 w-6 rounded-full border-[3px] border-bx-line bg-white" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bx-muted">
                The brief
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-bx-ink">
                {cs.challenge}
              </p>
            </div>
            <div className="relative mt-4">
              <span className="absolute -left-8 top-0.5 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
                ✓
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                What we delivered
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-bx-ink">
                {cs.delivered}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <a
            href={cs.link.href}
            className="group inline-flex items-center gap-3 rounded-full bg-bx-ink py-2 pl-6 pr-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-bx-primary"
          >
            {cs.link.label}
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-bx-ink transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProofCaseStudy({ data }: { data: ProofData }) {
  const studies = [data.caseStudy, ...(data.additionalCaseStudies ?? [])];
  const total = studies.length;
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setSlide([wrapped, dir]);
    },
    [total]
  );

  const handleNext = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const handlePrev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (total <= 1 || isPaused || prefersReducedMotion) return;
    const timer = setInterval(handleNext, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [total, isPaused, prefersReducedMotion, handleNext]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  // Invented sample quotes never ship: placeholders render in dev only.
  const testimonials = data.testimonials.filter(
    (t) => !t.placeholder || process.env.NODE_ENV !== "production"
  );

  const currentStudy = studies[index];

  return (
    <Section tone="light">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} align="center" />

      {/* ───────── Centered infinite carousel ───────── */}
      <div
        className="relative mx-auto mt-12 max-w-6xl"
        role="region"
        aria-roledescription="carousel"
        aria-label="Case studies"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="relative flex items-center justify-center gap-4 lg:gap-6">
          {/* Desktop Left Arrow */}
          {total > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-bx-line bg-white text-bx-ink shadow-md transition-all hover:-translate-x-0.5 hover:border-bx-primary hover:text-bx-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary lg:grid"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* Centered Slide Viewport */}
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[32px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStudy.client}
                custom={direction}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 48 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -direction * 48 }
                }
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <CaseStudyCard cs={currentStudy} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Right Arrow */}
          {total > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-bx-line bg-white text-bx-ink shadow-md transition-all hover:translate-x-0.5 hover:border-bx-primary hover:text-bx-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary lg:grid"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Bottom Controls: Mobile arrows + centered dot indicators */}
        {total > 1 && (
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              className="grid h-10 w-10 place-items-center rounded-full border border-bx-line bg-white text-bx-ink shadow-sm transition hover:border-bx-primary hover:text-bx-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary lg:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {studies.map((s, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={s.client}
                    type="button"
                    onClick={() => goTo(idx, idx > index ? 1 : -1)}
                    aria-label={`Show ${s.client}`}
                    aria-current={active ? "true" : undefined}
                    className={cx(
                      "h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary",
                      active
                        ? "w-8 bg-bx-primary"
                        : "w-2.5 bg-bx-line hover:bg-bx-primary/40"
                    )}
                  />
                );
              })}
            </div>

            <span className="font-poppins text-xs font-semibold text-bx-muted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              className="grid h-10 w-10 place-items-center rounded-full border border-bx-line bg-white text-bx-ink shadow-sm transition hover:border-bx-primary hover:text-bx-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary lg:hidden"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* testimonials */}
      {testimonials.length > 0 && (
        <>
          <Reveal className="mt-20 flex items-end justify-between gap-6">
            <h3 className="font-inter text-2xl font-extrabold tracking-tight text-bx-ink md:text-3xl">
              {data.testimonialsTitle}
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure
                  className={cx(
                    "relative flex h-full flex-col rounded-3xl border p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7",
                    i === 1
                      ? "border-transparent bg-bx-primary text-white md:-translate-y-4 md:hover:-translate-y-5"
                      : "border-bx-line bg-white"
                  )}
                >
                  <PlaceholderTag
                    show={t.placeholder}
                    className="absolute right-4 top-4"
                  />
                  <Quote
                    className={cx(
                      "h-8 w-8",
                      i === 1 ? "text-white/40" : "text-bx-primary/25"
                    )}
                    aria-hidden
                  />
                  {t.metric && (
                    <span
                      className={cx(
                        "mt-4 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold",
                        i === 1
                          ? "bg-white/15 text-white"
                          : "bg-emerald-50 text-emerald-700"
                      )}
                    >
                      {t.metric}
                    </span>
                  )}
                  <blockquote
                    className={cx(
                      "mt-4 flex-1 text-[15px] leading-relaxed",
                      i === 1 ? "text-white/90" : "text-bx-ink/85"
                    )}
                  >
                    “{t.quote}”
                  </blockquote>
                  <figcaption
                    className={cx(
                      "mt-6 flex items-center gap-3 border-t pt-5",
                      i === 1 ? "border-white/20" : "border-bx-line"
                    )}
                  >
                    <span
                      className={cx(
                        "grid h-10 w-10 place-items-center rounded-full font-inter text-sm font-bold",
                        i === 1
                          ? "bg-white text-bx-primary"
                          : "bg-bx-soft text-bx-deep"
                      )}
                    >
                      {t.company.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">
                        {t.name}
                      </span>
                      <span
                        className={cx(
                          "block text-xs",
                          i === 1 ? "text-white/65" : "text-bx-muted"
                        )}
                      >
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
