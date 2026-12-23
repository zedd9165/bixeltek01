"use client";
// sections/DataLawTrack.tsx
// DPDP explainer. Deliberately calm: no countdown. The phases sit on a track with a
// quiet "today" marker, penalties are shown as ceilings ("up to"), and the help list
// reads like a checklist. Copy says plainly that the law is for a legal adviser.

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileLock2, ShieldCheck } from "lucide-react";
import type { DpdpData } from "../types";
import { CtaLink, Eyebrow, Reveal, Section, cx } from "./_shared";

function useTodayPosition(isos: string[]) {
  const [pos, setPos] = useState<number | null>(null);
  useEffect(() => {
    const ts = isos.map((d) => new Date(d).getTime());
    const now = Date.now();
    const first = ts[0];
    const last = ts[ts.length - 1];
    if (now < first || now > last) return setPos(null);
    // place between the nodes, which are evenly spaced on the track
    for (let i = 0; i < ts.length - 1; i++) {
      if (now >= ts[i] && now <= ts[i + 1]) {
        const local = (now - ts[i]) / (ts[i + 1] - ts[i]);
        setPos(((i + local) / (ts.length - 1)) * 100);
        return;
      }
    }
  }, [isos]);
  return pos;
}

export default function DataLawTrack({ data }: { data: DpdpData }) {
  const today = useTodayPosition(data.phases.map((p) => p.iso));
  const n = data.phases.length;

  return (
    <Section tone="tint" id="dpdp">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">{data.h2}</h2>
          <p className="mt-6 text-base leading-relaxed text-bx-muted md:text-[17px]">{data.body[0]}</p>
          <blockquote className="mt-6 border-l-4 border-emerald-400 pl-5 font-inter text-lg font-medium leading-relaxed text-bx-ink/85">
            {data.body[1]}
          </blockquote>
        </Reveal>

        {/* help card */}
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[28px] border border-bx-line bg-white p-7 shadow-[0_40px_80px_-50px_rgb(var(--bx-ink)/.4)] md:p-9">
            <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-100 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white"><FileLock2 className="h-5 w-5" /></span>
              <h3 className="font-inter text-xl font-bold text-bx-ink">{data.helpTitle}</h3>
            </div>
            <ul className="relative mt-6 divide-y divide-bx-line">
              {data.help.map((h) => (
                <li key={h} className="flex items-start gap-3 py-3.5 text-[15px] leading-relaxed text-bx-ink/85">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="relative mt-5 rounded-2xl bg-bx-tint p-4 text-sm leading-relaxed text-bx-muted">{data.disclaimer}</p>
            <div className="relative mt-6">
              <CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} variant="ink" />
            </div>
          </div>
        </Reveal>
      </div>

      {/* phase track */}
      <Reveal className="mt-16">
        <p className="font-inter text-lg font-semibold text-bx-ink">{data.phasesIntro}</p>
        <div className="relative mt-10">
          <div className="absolute left-0 right-0 top-[11px] hidden h-1 rounded-full bg-bx-line md:block" />
          <motion.div
            aria-hidden
            className="absolute left-0 top-[11px] hidden h-1 rounded-full bg-gradient-to-r from-bx-primary to-emerald-500 md:block"
            initial={{ width: 0 }}
            whileInView={{ width: today !== null ? `${today}%` : "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {today !== null && (
            <span className="absolute -top-7 hidden -translate-x-1/2 md:block" style={{ left: `${today}%` }}>
              <span className="rounded-full bg-bx-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Today</span>
            </span>
          )}
          <ol className="relative grid gap-6 md:grid-cols-3">
            {data.phases.map((p, i) => (
              <li key={p.iso} className={cx("relative pl-8 md:pl-0", i === n - 1 && "md:text-right", i > 0 && i < n - 1 && "md:text-center")}>
                <span
                  className={cx(
                    "absolute left-0 top-0 grid h-[26px] w-[26px] place-items-center rounded-full border-4 border-bx-tint md:relative md:inline-grid",
                    i === n - 1 ? "bg-emerald-500" : "bg-bx-primary"
                  )}
                />
                <p className="mt-0 font-inter text-2xl font-extrabold tracking-tight text-bx-ink md:mt-4">{p.date}</p>
                <p className="mt-1 text-sm font-semibold text-bx-deep">{p.title}</p>
                <p className={cx("mt-2 max-w-sm text-sm leading-relaxed text-bx-muted", i === n - 1 && "md:ml-auto", i > 0 && i < n - 1 && "md:mx-auto")}>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* penalties as ceilings */}
      <Reveal className="mt-14 rounded-[28px] border border-dashed border-bx-line bg-white/60 p-7 md:p-9">
        <p className="text-sm font-semibold text-bx-muted">{data.penaltiesIntro}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {data.penalties.map((p) => (
            <div key={p.amount} className="rounded-2xl bg-white p-5 ring-1 ring-bx-line">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-bx-muted">Up to</p>
              <p className="mt-1 font-inter text-3xl font-extrabold tracking-tight text-bx-ink">{p.amount}</p>
              <p className="mt-2 text-sm leading-relaxed text-bx-muted">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-bx-ink/80">{data.penaltyNote}</p>
      </Reveal>
    </Section>
  );
}
