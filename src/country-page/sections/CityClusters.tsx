"use client";
// sections/CityClusters.tsx
// "Your city has its own rules. We learn them." Postcard-style cluster cards:
// cities, the languages we'd write in, the local trades, and a link to the city
// page where one exists. Markets we plan for, never implied offices.

import Link from "next/link";
import { ArrowUpRight, Languages, MapPin } from "lucide-react";
import type { CitiesData } from "../types";
import { Section, SectionHead, TONE, TONES, cx } from "./_shared";

export default function CityClusters({ data }: { data: CitiesData }) {
  return (
    <Section id="cities">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} intro={data.intro} align="center" />

      <ul className={cx("mt-12 grid gap-5 md:grid-cols-2", data.clusters.length === 6 ? "xl:grid-cols-3" : "xl:grid-cols-4")}>
        {data.clusters.map((c, i) => {
          const tone = TONES[i % TONES.length];
          const t = TONE[tone];
          return (
            <li
              key={c.cities.join()}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-bx-line bg-white transition-shadow hover:shadow-[0_30px_60px_-40px_rgb(var(--bx-primary)/.6)]"
            >
              {/* postcard header */}
              <div className={cx("relative border-b border-dashed p-5", t.card)}>
                <span className="absolute right-4 top-4 rounded-md border border-white/70 bg-white/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-bx-ink/70">
                  {c.region}
                </span>
                <MapPin className="h-5 w-5" style={{ color: t.solid }} />
                <h3 className="mt-3 pr-14 font-inter text-xl font-bold leading-snug text-bx-ink">
                  {c.cities.join(", ")}
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex-1 text-sm leading-relaxed text-bx-muted">{c.text}</p>
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <Languages className="h-3.5 w-3.5 text-bx-muted" aria-label="Languages" />
                  {c.languages.map((l) => (
                    <span key={l} className={cx("rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", t.chip)}>{l}</span>
                  ))}
                </div>
                {c.href && (
                  <Link href={c.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bx-deep hover:underline">
                    Our {c.cities[0]} page <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs text-bx-muted">{data.note}</p>
    </Section>
  );
}
