"use client";
// sections/StagePipeline.tsx
// Build → Grow → Automate as one pipeline: three pinned pastel stage cards joined
// by animated "flow" pipes, then a worked example (the clinic) as a dark rail.

import { Check, ChevronRight } from "lucide-react";
import type { PillarsData } from "../types";
import { Eyebrow, Icon, Pin, Reveal, Section, TONE, cx } from "./_shared";

export default function StagePipeline({ data }: { data: PillarsData }) {
  return (
    <Section id="pillars">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">{data.h2}</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed text-bx-muted md:text-[17px]">
          {data.intro.map((p, i) => (
            <p key={i} className={cx(i === 1 && "font-semibold text-bx-ink")}>{p}</p>
          ))}
        </Reveal>
      </div>

      {/* pipeline */}
      <div className="relative mt-16 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {data.stages.map((s, i) => {
          const t = TONE[s.tone];
          return (
            <Reveal key={s.name} delay={i * 0.12} className="relative">
              {/* pipe to next stage */}
              {i < data.stages.length - 1 && (
                <>
                  <span aria-hidden className="cp-flow-x absolute -right-8 top-[92px] z-20 hidden h-0.5 w-8 lg:block" />
                  <span aria-hidden className="absolute -right-[22px] top-[80px] z-30 hidden h-7 w-7 place-items-center rounded-full border border-bx-line bg-white text-bx-primary shadow lg:grid">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                  <span aria-hidden className="cp-flow-y absolute -bottom-10 left-1/2 h-10 w-0.5 -translate-x-1/2 lg:hidden" />
                </>
              )}

              <article className={cx("relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 shadow-[0_30px_60px_-40px_rgba(8,8,12,0.35)] md:p-8", t.card)}>
                <Pin tone={s.tone} x={18} />
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 select-none font-inter text-[140px] font-black leading-none tracking-tighter text-bx-ink/[0.04]">
                  0{i + 1}
                </span>

                <div className="flex items-center gap-3">
                  <span className={cx("grid h-12 w-12 place-items-center rounded-2xl", t.icon)}><Icon name={s.icon} className="h-5 w-5" /></span>
                  <span className={cx("rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]", t.chip)}>{s.kicker}</span>
                </div>

                <h3 className="mt-6 font-inter text-4xl font-extrabold tracking-tight text-bx-ink md:text-5xl">{s.name}</h3>
                <p className={cx("mt-3 text-[15px] font-medium leading-relaxed", t.text)}>{s.purpose}</p>

                <ul className="mt-6 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-[15px] font-medium text-bx-ink/90">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-white/80 shadow-sm" style={{ color: t.solid }}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="rounded-2xl border border-white/70 bg-white/75 p-4 backdrop-blur">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: t.solid }}>{s.connectLabel}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-bx-ink/80">{s.connect}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* worked example */}
      <Reveal className="mt-14">
        <div className="relative overflow-hidden rounded-[28px] bg-bx-night p-7 text-white md:p-10">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-bx-primary/40 blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-[220px_1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-bx-pink">Worked example</p>
              <p className="mt-2 font-inter text-2xl font-bold tracking-tight">{data.example.label}</p>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {data.example.steps.map((st, i) => {
                const tone = data.stages[i]?.tone ?? "violet";
                return (
                  <li key={st.stage} className="relative rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                    <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: TONE[tone].solid }}>
                      {st.stage}
                    </span>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/80">{st.text}</p>
                    {i < data.example.steps.length - 1 && (
                      <ChevronRight aria-hidden className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-white/40 md:block" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
