"use client";
// sections/ProcessPath.tsx
// "How we work" as a zig-zag path of framed colour cards: a number badge breaks the
// top-left corner, an icon chip sits bottom-right, and hand-drawn curved arrows lead
// from card to card. 3 per row on laptop (alternating up/down), 2 on tablet,
// 1 on mobile with downward arrows. Works for any step count.

import { motion } from "framer-motion";
import type { ProcessData } from "../types";
import { BookButton, Icon, Reveal, Section, SectionHead, cx, type OnBook } from "./_shared";

/** Card palette (from the warm reference board). Neighbours never repeat. */
const PALETTE = [
  { bg: "#E2457A", ring: "#E2457A" }, // rose
  { bg: "#F47B4F", ring: "#F47B4F" }, // orange
  { bg: "#FBD565", ring: "#E9B320" }, // butter
  { bg: "#B8958A", ring: "#9C766B" }, // mauve
  { bg: "#F3DEC8", ring: "#D9B58F" }, // sand
  { bg: "#E9616B", ring: "#E9616B" }, // coral
];
const INK = "#3A0D1E";

/** Curved hand-drawn arrow. `dir` = where the next card sits relative to this one. */
function CurveArrow({ dir, delay = 0 }: { dir: "up" | "down"; delay?: number }) {
  const d = dir === "down" ? "M4 6 C 26 4, 40 18, 52 38" : "M4 40 C 26 42, 40 26, 52 6";
  const head = dir === "down" ? "M44 36 L53 39 L53 29" : "M44 9 L53 5 L52 15";
  return (
    <svg viewBox="0 0 60 46" className="h-12 w-16" fill="none" aria-hidden>
      <motion.path d={d} stroke={INK} strokeOpacity=".75" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay }} />
      <motion.path d={head} stroke={INK} strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: delay + 0.6 }} />
    </svg>
  );
}

function DownArrow({ delay = 0 }: { delay?: number }) {
  return (
    <svg viewBox="0 0 40 56" className="mx-auto my-3 h-12 w-9" fill="none" aria-hidden>
      <motion.path d="M20 4 C 6 18, 34 30, 20 48" stroke={INK} strokeOpacity=".7" strokeWidth="2" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }} />
      <path d="M13 42 L20 50 L27 43" stroke={INK} strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProcessPath({ data, onBook }: { data: ProcessData; onBook: OnBook }) {
  const steps = data.steps;
  return (
    <Section tone="tint">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#F47B4F]/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#E2457A]/10 blur-3xl" />

      {/* centered header */}
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" className='max-w-3xl' />

      <ol className="mx-auto mt-16 grid max-w-md grid-cols-1 md:max-w-none md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:mt-20 lg:grid-cols-3 lg:gap-x-20 lg:gap-y-10">
        {steps.map((s, i) => {
          const c = PALETTE[i % PALETTE.length];
          const low = i % 2 === 1;                       // zig-zag: odd cards sit lower
          const lastInRow = (i + 1) % 3 === 0;
          const isLast = i === steps.length - 1;
          return (
            <li key={s.n} className={cx("relative", low && "md:mt-16 lg:mt-24")}>
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: low ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="relative"
              >
                {/* white frame */}
                <div className="rounded-[22px] bg-white p-2.5 shadow-[0_24px_50px_-28px_rgba(58,13,30,0.45),0_2px_6px_rgba(58,13,30,0.06)]">
                  <div className="relative flex min-h-[230px] flex-col rounded-2xl p-6 pt-9 md:min-h-[250px]" style={{ background: c.bg, color: INK }}>
                    <h3 className="font-inter text-xl font-extrabold leading-tight">{s.title}</h3>
                    <p className="mt-2.5 pr-8 text-sm leading-relaxed" style={{ color: `${INK}CC` }}>{s.text}</p>
                    <span className="mt-auto ml-auto grid h-10 w-10 translate-y-2 place-items-center rounded-xl bg-white/85 shadow-sm" style={{ color: INK }}>
                      <Icon name={s.icon ?? "store"} className="h-5 w-5" />
                    </span>
                  </div>
                </div>
                {/* number badge breaking the corner */}
                <span className="absolute -left-3 -top-5 grid h-14 w-14 place-items-center rounded-full bg-white shadow-[0_10px_24px_-10px_rgba(58,13,30,0.45)]">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] font-inter text-sm font-extrabold" style={{ borderColor: c.ring, color: INK }}>
                    {s.n}
                  </span>
                </span>
              </motion.div>

              {/* laptop: curved arrow to the next card in the same row */}
              {!isLast && !lastInRow && (
                <span className={cx("pointer-events-none absolute -right-[4.6rem] z-10 hidden lg:block", low ? "top-[18%]" : "top-[55%]")}>
                  <CurveArrow dir={low ? "up" : "down"} delay={0.4 + (i % 3) * 0.12} />
                </span>
              )}
              {/* mobile: downward arrow between stacked cards */}
              {!isLast && <div className="md:hidden"><DownArrow delay={0.2} /></div>}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
