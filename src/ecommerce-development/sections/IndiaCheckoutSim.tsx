"use client";
// sections/IndiaCheckoutSim.tsx
// Clean 6-card grid for "INDIA-READY COMMERCE" — all items visible at once with
// full copy, subtle hover elevation, and a compact bottom scope bar.

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { IndiaData } from "../types";
import { Icon, Reveal, Section, SectionHead, cx } from "./_shared";

export default function IndiaCheckoutSim({ data }: { data: IndiaData }) {
  const [active, setActive] = useState(0);

  return (
    <Section tone="tint">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[660px] -translate-x-1/2 rounded-full bg-bx-primary/10 blur-[120px]"
      />

      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" className="max-w-5xl" />

      {/* ───── 6 clean content cards ───── */}
      <Reveal className="mt-12">
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 bx-noscroll sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
          {data.items.map((it, i) => {
            const on = i === active;
            return (
              <motion.button
                key={it.title}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-pressed={on}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={cx(
                  "group relative flex w-[82vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-[26px] border bg-white p-6 text-left transition-all duration-300 sm:w-auto sm:max-w-none md:p-7",
                  on
                    ? "border-bx-primary shadow-[0_28px_60px_-28px_rgb(var(--bx-primary)/.45)] ring-2 ring-bx-primary/15"
                    : "border-bx-line shadow-[0_14px_34px_-26px_rgb(var(--bx-ink)/.22)] hover:border-bx-primary/40"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cx(
                        "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300",
                        on
                          ? "bg-bx-primary text-white shadow-md shadow-bx-primary/25"
                          : "bg-bx-soft text-bx-primary group-hover:bg-bx-primary group-hover:text-white"
                      )}
                    >
                      <Icon name={it.icon} className="h-5 w-5" />
                    </span>

                    <span className="font-poppins text-xs font-bold tabular-nums text-bx-muted/70">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-inter text-lg font-bold leading-snug text-bx-ink">
                    {it.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-bx-muted">
                    {it.text}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-dashed border-bx-line pt-4 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em]">
                  <span className={cx(on ? "text-bx-primary" : "text-bx-muted")}>
                    {on ? "Selected flow" : "India workflow"}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}