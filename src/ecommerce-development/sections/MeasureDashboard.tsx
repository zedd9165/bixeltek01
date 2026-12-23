"use client";
// sections/MeasureDashboard.tsx
// White-background split layout: sticky image on the left,
// eyebrow + title + description + interactive journey points on the right.

import { useState } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import type { MeasureData } from "../types";
import { Reveal, Section, SectionHead, cx } from "./_shared";
import ecomOverviewImg from "@/assets/Modern E-Commerce Customer Journey.png";

export default function MeasureDashboard({ data }: { data: MeasureData }) {
  const [active, setActive] = useState(0);

  return (
    <Section tone="light">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-bx-primary/[0.04] blur-[130px]"
      />

      <div className="grid items-stretch gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* Left: full-height visual matching right column */}
        <Reveal className="flex h-full">
          <div className="relative min-h-[320px] w-full flex-1 overflow-hidden rounded-[28px] border border-bx-line bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)] lg:min-h-full">
            <Image
              src={ecomOverviewImg}
              alt="Customer shopping journey from product discovery and checkout to order tracking"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Right: eyebrow, title, description + points */}
        <div>
          <SectionHead
            eyebrow={data.eyebrow}
            title={data.h2}
            intro={data.intro}
            className="max-w-none"
          />

          <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-bx-line pt-2 sm:grid-cols-2">
            {data.items.map((it, i) => {
              const on = i === active;
              return (
                <li key={it.title} className="border-b border-bx-line/70">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group relative flex w-full items-start gap-4 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-bx-primary"
                  >
                    <span
                      aria-hidden
                      className={cx(
                        "mt-1 h-8 w-[2px] shrink-0 rounded-full transition-colors",
                        on
                          ? "bg-bx-primary"
                          : "bg-bx-line group-hover:bg-bx-primary/40"
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        className={cx(
                          "font-inter text-lg font-bold transition-colors",
                          on
                            ? "text-bx-primary"
                            : "text-bx-ink group-hover:text-bx-primary"
                        )}
                      >
                        {it.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-bx-muted">
                        {it.text}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <Reveal
            delay={0.12}
            className="mt-8 flex items-start gap-3 border-t border-bx-line pt-6 text-sm leading-relaxed text-bx-muted"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-bx-primary" aria-hidden />
            <p>{data.note}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
