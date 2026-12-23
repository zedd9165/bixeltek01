"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Eyebrow from "@/components/pillar/Eyebrow";
import type { CityCta } from "@/types/cityPage";
import CityActionButton from "./CityActionButton";
import PurpleRadianceBackdrop from "./PurpleRadianceBackdrop";

export interface PinnedServiceCard {
  id: string;
  title: string;
  description: string;
  image: StaticImageData | string;
  imageAlt: string;
  href: string;
  ctaLabel?: string;
  tag?: string;
  meta?: string;
}

export interface ScrollPinnedServiceShowcaseProps {
  /** Optional anchor ID for in-page navigation */
  id?: string;
  /** Small eyebrow label above the heading */
  eyebrow?: string;
  /** Main section heading */
  heading: string;
  /** Optional substring within `heading` to style with editorial emphasis */
  headingAccent?: string;
  /** Concise supporting copy beside the heading */
  description?: string;
  /** Visual surface theme matching Bixeltek's dark or light sections */
  theme?: "dark" | "light";
  /** Optional extra classes on the outer <section> for background/foreground overrides */
  sectionClassName?: string;
  /** Dynamic list of service cards (supports 2, 3, 4, or more cards) */
  cards: PinnedServiceCard[];
  /** Desktop grid column count (defaults to 3 when 3 cards, otherwise 4) */
  columns?: 2 | 3 | 4;
  /** Total scroll height in vh on desktop when revealMode is "pinned-stagger" (default 240) */
  pinDurationVh?: number;
  /** "single" opens the whole section + all cards down-to-up in one scroll; "pinned-stagger" pins and reveals cards one by one */
  revealMode?: "single" | "pinned-stagger";
  /** Disable scroll-driven motion while retaining the editorial card layout */
  disablePin?: boolean;
  /** Optional section-level CTA */
  cta?: CityCta;
}

interface ShowcaseCardProps {
  card: PinnedServiceCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
  animateOnScroll: boolean;
  revealMode: "single" | "pinned-stagger";
  isDark: boolean;
}

function ShowcaseCard({
  card,
  index,
  total,
  progress,
  animateOnScroll,
  revealMode,
  isDark,
}: ShowcaseCardProps) {
  const isStaggered = revealMode === "pinned-stagger";
  const spread = 0.56;
  const step = total > 1 ? spread / (total - 1) : 0;
  const start = isStaggered ? 0.04 + index * step : 0.05;
  const end = isStaggered ? Math.min(start + 0.24, 0.86) : 0.85;

  const rawOpacity = useTransform(
    progress,
    [start, isStaggered ? Math.min(start + 0.08, end) : 0.35],
    [isStaggered ? 0 : 0.9, 1]
  );
  const rawY = useTransform(
    progress,
    [start, end],
    [isStaggered ? "105%" : "18px", "0%"]
  );
  const rawScale = useTransform(
    progress,
    [start, end],
    [isStaggered ? 0.93 : 0.99, 1]
  );
  const rawRotate = useTransform(
    progress,
    [start, end],
    [isStaggered ? 2.5 : 0, 0]
  );

  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      style={
        animateOnScroll
          ? {
              opacity: rawOpacity,
              y: rawY,
              scale: rawScale,
              rotate: rawRotate,
            }
          : undefined
      }
      className="h-full shrink-0 w-[82vw] sm:w-[320px] md:w-[340px] lg:w-[calc((100%-60px)/4)] lg:min-w-[290px] will-change-transform"
    >
      <Link
        href={card.href}
        className={`group relative flex h-[330px] md:h-[360px] lg:h-[min(48vh,430px)] w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#670EF7] ${
          isDark
            ? "border-white/15 bg-[#111118] hover:border-[#8B5CF6]/70"
            : "border-neutral-200 bg-[#08080C] hover:border-[#670EF7]/70"
        }`}
      >
        {/* Background Service Image */}
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(min-width: 1200px) 24vw, (min-width: 768px) 46vw, 94vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Editorial Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080C] via-[#08080C]/55 to-[#08080C]/65 transition-opacity duration-300 group-hover:opacity-90"
        />

        {/* Top Row: Index / Tag + Diagonal Arrow */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-poppins text-xs font-semibold tracking-widest text-white/75">
              {indexLabel}
            </span>
            {card.tag && (
              <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 font-poppins text-[11px] font-medium uppercase tracking-wider text-white/85">
                {card.tag}
              </span>
            )}
          </div>

          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-all duration-300 group-hover:border-[#8B5CF6] group-hover:bg-[#670EF7]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Bottom Row: Title, Description & Link Footer */}
        <div className="relative z-10">
          <h3 className="font-inter text-xl font-bold leading-snug tracking-tight text-white xl:text-[22px]">
            {card.title}
          </h3>
          <p className="mt-2 line-clamp-2 font-poppins text-xs leading-relaxed text-white/80 sm:text-sm">
            {card.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 font-poppins text-xs font-medium text-white/75">
            <span>{card.meta ?? "Service"}</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors group-hover:text-violet-300">
              {card.ctaLabel ?? "Explore"}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function ScrollPinnedServiceShowcase({
  id,
  eyebrow,
  heading,
  headingAccent,
  description,
  theme = "dark",
  sectionClassName = "",
  cards,
  columns,
  pinDurationVh = 240,
  revealMode = "single",
  disablePin = false,
  cta,
}: ScrollPinnedServiceShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const manualScrollTimerRef = useRef<number | null>(null);
  const hasSnappedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  useEffect(() => {
    setMounted(true);
    lastScrollYRef.current = window.scrollY;
    const mq = window.matchMedia("(min-width: 1200px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isStaggeredPin =
    revealMode === "pinned-stagger" && !disablePin && !shouldReduceMotion;
  const animateStaggered = mounted && isDesktop && isStaggeredPin;
  const enableSingleSnap =
    mounted && isDesktop && revealMode === "single" && !disablePin && !shouldReduceMotion;

  // Jitter-free one-scroll settle: wait briefly after wheel/scroll pauses before
  // aligning the 100dvh section, and cancel immediately if the user keeps scrolling.
  useEffect(() => {
    if (!enableSingleSnap) return;
    const el = containerRef.current;
    if (!el) return;

    let settleTimer: number | null = null;
    let isVisible = false;
    let scrollingDown = false;

    const clearTimer = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const scheduleSettle = () => {
      clearTimer();
      if (!isVisible || !scrollingDown || hasSnappedRef.current) return;

      settleTimer = window.setTimeout(() => {
        const rect = el.getBoundingClientRect();
        if (
          !hasSnappedRef.current &&
          rect.top > 12 &&
          rect.top < window.innerHeight * 0.82
        ) {
          hasSnappedRef.current = true;
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 90);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      scrollingDown = currentY > lastScrollYRef.current;
      lastScrollYRef.current = currentY;
      scheduleSettle();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (!isVisible) {
          hasSnappedRef.current = false;
          clearTimer();
        } else {
          scheduleSettle();
        }
      },
      { threshold: [0, 0.1] }
    );

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", clearTimer, { passive: true });
    window.addEventListener("touchstart", clearTimer, { passive: true });

    return () => {
      clearTimer();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", clearTimer);
      window.removeEventListener("touchstart", clearTimer);
    };
  }, [enableSingleSnap]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.5,
    restDelta: 0.001,
  });

  const isDark = theme === "dark";
  const hasLoop = cards.length > 1;

  useEffect(() => {
    if (!mounted || shouldReduceMotion || !hasLoop || isCarouselPaused) return;
    const track = scrollTrackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 45;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        carry += speedPxPerSec * dt;
        const delta = Math.floor(carry);
        if (delta >= 1) {
          carry -= delta;
          track.scrollLeft += delta;
          if (track.scrollLeft >= halfWidth) {
            track.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted, shouldReduceMotion, hasLoop, isCarouselPaused]);

  useEffect(() => {
    return () => {
      if (manualScrollTimerRef.current !== null) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  const scrollCards = (direction: "prev" | "next") => {
    const track = scrollTrackRef.current;
    if (!track) return;

    setIsCarouselPaused(true);
    if (manualScrollTimerRef.current !== null) {
      window.clearTimeout(manualScrollTimerRef.current);
    }

    const halfWidth = track.scrollWidth / 2;
    const step = Math.max(300, Math.round(track.clientWidth * 0.72));

    if (direction === "prev" && halfWidth > 0 && track.scrollLeft < step) {
      track.scrollLeft += halfWidth;
    } else if (direction === "next" && halfWidth > 0 && track.scrollLeft >= halfWidth) {
      track.scrollLeft -= halfWidth;
    }

    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });

    manualScrollTimerRef.current = window.setTimeout(() => {
      setIsCarouselPaused(false);
    }, 900);
  };

  // Split heading cleanly if an accent substring is provided
  const accentIndex =
    headingAccent && heading.includes(headingAccent)
      ? heading.indexOf(headingAccent)
      : -1;
  const headingLead = accentIndex >= 0 ? heading.slice(0, accentIndex) : heading;
  const headingHighlight =
    accentIndex >= 0 && headingAccent ? headingAccent : "";
  const headingTail =
    accentIndex >= 0 && headingAccent
      ? heading.slice(accentIndex + headingAccent.length)
      : "";

  const surfaceClasses = isDark
    ? "bg-[#0D051B] text-white border-white/[0.08]"
    : "bg-white text-[#08080C] border-neutral-200";

  return (
    <section
      ref={containerRef}
      id={id}
      style={
        isStaggeredPin
          ? ({ "--pin-h": `${pinDurationVh}vh` } as React.CSSProperties)
          : undefined
      }
      className={`relative w-full scroll-mt-0 overflow-hidden border-b ${surfaceClasses} ${
        isStaggeredPin ? "lg:h-[var(--pin-h)]" : ""
      } ${sectionClassName}`}
    >
      <div
        className={`relative w-full py-16 md:py-20 ${
          isStaggeredPin
            ? "lg:sticky lg:top-0 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-24 lg:pb-10"
            : "lg:flex lg:h-[100dvh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-24 lg:pb-10"
        }`}
      >
        {/* Volumetric purple radiance matching ProofPointsBar on dark theme */}
        {isDark && <PurpleRadianceBackdrop />}

        <div className="relative z-10 mx-auto w-full px-6 md:px-12 lg:max-w-[92%] lg:px-12">
          {/* Editorial Split Header */}
          <div
            className={`grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:gap-10 border-b ${
              isDark ? "border-white/10" : "border-neutral-200"
            }`}
          >
            <div className="lg:col-span-7">
              {eyebrow && <Eyebrow dark={isDark}>{eyebrow}</Eyebrow>}
              <h2 className="mt-3 font-inter text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[42px] xl:text-[46px]">
                <span>{headingLead}</span>
                {headingHighlight && (
                  <span
                    className={
                      isDark
                        ? "italic font-semibold text-violet-300"
                        : "italic font-semibold text-[#670EF7]"
                    }
                  >
                    {headingHighlight}
                  </span>
                )}
                <span>{headingTail}</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
              {description && (
                <p
                  className={`max-w-lg font-poppins text-sm leading-relaxed sm:text-base ${
                    isDark ? "text-white/75" : "text-neutral-600"
                  }`}
                >
                  {description}
                </p>
              )}

              <div className="flex w-full items-center justify-between gap-4 lg:justify-end">
                {cta && (
                  <CityActionButton
                    cta={cta}
                    variant={isDark ? "link-dark" : "link-light"}
                  />
                )}

                {/* Horizontal Scroll Controls */}
                {cards.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollCards("prev")}
                      aria-label="Scroll services left"
                      className={`grid h-10 w-10 place-items-center rounded-full border transition-colors cursor-pointer ${
                        isDark
                          ? "border-white/15 bg-white/5 text-white hover:border-[#8B5CF6] hover:bg-white/10"
                          : "border-neutral-300 bg-white text-[#08080C] hover:border-[#670EF7] hover:bg-neutral-50"
                      }`}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCards("next")}
                      aria-label="Scroll services right"
                      className={`grid h-10 w-10 place-items-center rounded-full border transition-colors cursor-pointer ${
                        isDark
                          ? "border-white/15 bg-white/5 text-white hover:border-[#8B5CF6] hover:bg-white/10"
                          : "border-neutral-300 bg-white text-[#08080C] hover:border-[#670EF7] hover:bg-neutral-50"
                      }`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {/* Desktop scroll-progress indicator */}
                {animateStaggered && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center gap-3 lg:flex"
                  >
                    <span
                      className={`font-poppins text-[11px] font-medium uppercase tracking-widest ${
                        isDark ? "text-white/50" : "text-neutral-500"
                      }`}
                    >
                      Scroll
                    </span>
                    <div
                      className={`h-1 w-24 overflow-hidden rounded-full ${
                        isDark ? "bg-white/15" : "bg-neutral-200"
                      }`}
                    >
                      <motion.div
                        style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                        className="h-full w-full bg-[#670EF7]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Horizontal Moving Service Carousel */}
          <div
            className="mt-8 py-2"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onTouchStart={() => setIsCarouselPaused(true)}
            onTouchEnd={() => setIsCarouselPaused(false)}
            onFocusCapture={() => setIsCarouselPaused(true)}
            onBlurCapture={() => setIsCarouselPaused(false)}
          >
            <div
              ref={scrollTrackRef}
              className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {cards.map((card, index) => (
                <ShowcaseCard
                  key={card.id}
                  card={card}
                  index={index}
                  total={cards.length}
                  progress={smoothProgress}
                  animateOnScroll={animateStaggered}
                  revealMode={revealMode}
                  isDark={isDark}
                />
              ))}
              {hasLoop &&
                cards.map((card, index) => (
                  <div
                    key={`${card.id}-loop-${index}`}
                    aria-hidden="true"
                    className="contents"
                  >
                    <ShowcaseCard
                      card={card}
                      index={index}
                      total={cards.length}
                      progress={smoothProgress}
                      animateOnScroll={animateStaggered}
                      revealMode={revealMode}
                      isDark={isDark}
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
