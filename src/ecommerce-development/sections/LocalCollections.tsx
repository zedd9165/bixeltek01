"use client";
// sections/LocalCollections.tsx
// Local business context cards styled after the Web Design glassmorphism card grid,
// with optional delivery-route block when `data.areas` is populated.

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import type { LocalData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";

const slug = (s: string) =>
  s
    .toLowerCase()
    .split(/[,&]| and /)[0]
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const CARD_THEMES = [
  {
    iconBg: "bg-purple-50 border-purple-200 text-purple-600",
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
    glowGradient: "from-purple-500/10 via-indigo-500/5 to-transparent",
    topAccent: "from-transparent via-purple-500/40 to-transparent",
    borderColor: "border-purple-100 hover:border-purple-300",
  },
  {
    iconBg: "bg-blue-50 border-blue-200 text-blue-600",
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    glowGradient: "from-blue-500/10 via-sky-500/5 to-transparent",
    topAccent: "from-transparent via-blue-500/40 to-transparent",
    borderColor: "border-blue-100 hover:border-blue-300",
  },
  {
    iconBg: "bg-amber-50 border-amber-200 text-amber-600",
    badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
    glowGradient: "from-amber-500/10 via-yellow-500/5 to-transparent",
    topAccent: "from-transparent via-amber-500/40 to-transparent",
    borderColor: "border-amber-100 hover:border-amber-300",
  },
  {
    iconBg: "bg-emerald-50 border-emerald-200 text-emerald-600",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    glowGradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
    topAccent: "from-transparent via-emerald-500/40 to-transparent",
    borderColor: "border-emerald-100 hover:border-emerald-300",
  },
  {
    iconBg: "bg-rose-50 border-rose-200 text-rose-600",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    glowGradient: "from-rose-500/10 via-pink-500/5 to-transparent",
    topAccent: "from-transparent via-rose-500/40 to-transparent",
    borderColor: "border-rose-100 hover:border-rose-300",
  },
  {
    iconBg: "bg-cyan-50 border-cyan-200 text-cyan-600",
    badgeBg: "bg-cyan-50 text-cyan-700 border-cyan-200",
    glowGradient: "from-cyan-500/10 via-sky-500/5 to-transparent",
    topAccent: "from-transparent via-cyan-500/40 to-transparent",
    borderColor: "border-cyan-100 hover:border-cyan-300",
  },
];

export default function LocalCollections({ data }: { data: LocalData }) {
  const n = data.areas.length;

  return (
    <Section tone="light">
      <SectionHead
        eyebrow={data.eyebrow}
        title={data.h2}
        intro={data.intro}
        align="center"
        className="max-w-4xl"
      />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {data.categories.map((c, i) => {
          const theme = CARD_THEMES[i % CARD_THEMES.length];
          return (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cx(
                "group relative flex flex-col justify-between overflow-hidden rounded-[28px] border bg-white/75 p-8 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] sm:p-9",
                theme.borderColor
              )}
            >
              {/* Subtle Card Ambient Glow & Top Specular Highlight */}
              <div
                aria-hidden
                className={cx(
                  "pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gradient-to-br blur-2xl transition-transform duration-500 group-hover:scale-125",
                  theme.glowGradient
                )}
              />
              <div
                aria-hidden
                className={cx(
                  "pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                  theme.topAccent
                )}
              />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cx(
                      "flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm transition-all duration-300",
                      theme.iconBg
                    )}
                  >
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-gray-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-inter text-xl font-bold leading-snug tracking-tight text-[#08080C]">
                    {c.title}
                  </h3>
                  <p className="font-poppins text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                    {c.text}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                <span
                  className={cx(
                    "truncate rounded-full border px-3 py-1 font-mono text-[11px] font-medium",
                    theme.badgeBg
                  )}
                >
                  /collections/{slug(c.title)}
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* delivery route (only rendered when areas are provided) */}
      {n > 0 && (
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
            <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                  <Navigation className="h-3.5 w-3.5 text-bx-pink" /> Service areas
                </span>
                <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">
                  {data.areasIntro}
                </p>
              </div>

              <div className="relative">
                <svg
                  className="absolute inset-x-0 top-1/2 hidden h-16 w-full -translate-y-1/2 md:block"
                  viewBox="0 0 600 64"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <motion.path
                    d="M10 40 C 90 6, 150 60, 220 30 S 360 4, 420 34 S 540 58, 590 22"
                    fill="none"
                    stroke="rgb(var(--bx-pink))"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </svg>
                <ul className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-2">
                  {data.areas.map((a, i) => (
                    <motion.li
                      key={a}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i / Math.max(n, 1)) * 1.6 }}
                      className={cx(
                        "flex items-center gap-3 md:flex-col md:gap-2",
                        i % 2 ? "md:translate-y-6" : "md:-translate-y-6"
                      )}
                    >
                      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-bx-primary shadow-[0_0_0_6px_rgb(var(--bx-primary)/.35)]">
                        <MapPin className="h-4 w-4" />
                        {i === 0 && (
                          <span className="absolute inset-0 animate-pulseRing rounded-full bg-bx-pink/60" />
                        )}
                      </span>
                      <span className="whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {a}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
