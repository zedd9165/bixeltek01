"use client";
// sections/AbandonmentStat.tsx
// "Why online stores underperform". Left column holds the sticky editorial header
// and CTA; right column displays shopper exit reasons as checkout "error toasts"
// and India-specific frictions as pinned pastel notes.

import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import type { UnderperformData } from "../types";
import { BookButton, Eyebrow, Pin, Reveal, Section, TONES, toneAt, cx, type OnBook } from "./_shared";

export default function AbandonmentStat({ data, onBook }: { data: UnderperformData; onBook: OnBook }) {
  return (
    <Section tone="light">
      <div
        aria-hidden
        className="bx-dot-bg pointer-events-none absolute -left-10 top-10 h-64 w-64 opacity-60 [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />

      <div className="grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        {/* ───── left: eyebrow, title, description & CTA ───── */}
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
              {data.h2}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bx-muted md:text-lg">
              {data.body[0]}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {data.body[1] && (
              <p className="mt-8 border-l-2 border-bx-primary pl-4 text-base leading-relaxed text-bx-ink/80">
                {data.body[1]}
              </p>
            )}
            <Reveal delay={0.08}>
            <ul className="mt-3 space-y-2.5">
              {(data.globalReasons ?? []).map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.45 }}
                  className="flex items-center gap-3 rounded-xl border border-rose-100 bg-gradient-to-r from-rose-50 to-white px-4 py-2.5 text-sm text-bx-ink shadow-[0_10px_24px_-20px_rgba(225,29,72,0.6)]"
                  style={{ marginLeft: `${(i % 3) * 14}px` }}
                >
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-hidden />
                  <span className="font-medium">{r}</span>
                </motion.li>
              ))}
            </ul>
            {data.globalNote && (
              <p className="mt-3 text-xs leading-relaxed text-bx-muted">
                {data.globalNote}
              </p>
            )}
          </Reveal>
            <div className="mt-7">
              <BookButton label={data.cta.label} source={data.cta.source} onBook={onBook} variant="ink" />
            </div>
          </Reveal>
        </div>

        {/* ───── right: error toasts & pinned friction cards ───── */}
        <div className="space-y-10">
      
          {/* India frictions as pinned notes */}
          <Reveal delay={0.14}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bx-deep">
              How it shows up in India
            </p>
            <div className="mt-5 grid auto-rows-fr gap-5 sm:grid-cols-2">
              {data.indiaFrictions.map((f, i) => {
                const t = toneAt(i + 1);
                return (
                  <div
                    key={f.title}
                    className={cx(
                      "relative flex h-full flex-col rounded-2xl border p-5 shadow-[0_26px_50px_-30px_rgba(8,8,12,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0",
                      t.card
                    )}
                    style={{ rotate: `${i % 2 ? 1.2 : -1.2}deg` }}
                  >
                    <Pin tone={TONES[(i + 1) % TONES.length]} x={i % 2 ? 62 : 38} />
                    <p className="font-inter text-[15px] font-bold text-bx-ink">{f.title}</p>
                    <p className={cx("mt-1.5 text-sm leading-relaxed", t.text)}>{f.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}