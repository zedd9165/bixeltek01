"use client";
// sections/ProcessTrack.tsx
// "No jargon. No mystery. No surprises." Five steps on a track; each step ends in a
// tear-off "You get" ticket so the deliverable is as visible as the activity.

import { Ticket } from "lucide-react";
import type { ProcessData } from "../types";
import { Reveal, Section, SectionHead, cx } from "./_shared";

type CountryAccent = "purple" | "green" | "red" | "gold" | "blue" | "cyan" | "orange";

const PROCESS_ACCENT: Record<
  CountryAccent,
  {
    flowX: string;
    flowY: string;
    shadow: string;
    stepBg: string;
    lastStepBg: string;
    ticketBox: string;
    ticketLabel: string;
  }
> = {
  purple: {
    flowX: "cp-flow-x",
    flowY: "cp-flow-y",
    shadow: "shadow-[0_14px_30px_-12px_rgb(var(--bx-primary)/.7)]",
    stepBg: "bg-bx-primary text-white",
    lastStepBg: "bg-gradient-to-br from-bx-primary to-fuchsia-500 text-white",
    ticketBox: "border-bx-primary/40 bg-bx-soft/60",
    ticketLabel: "text-bx-deep",
  },
  green: {
    flowX: "cp-flow-x-green",
    flowY: "cp-flow-y-green",
    shadow: "shadow-[0_14px_30px_-12px_rgba(21,128,61,0.7)]",
    stepBg: "bg-green-700 text-white",
    lastStepBg: "bg-gradient-to-tr from-green-500 via-green-700 to-green-950 text-white",
    ticketBox: "border-green-600/40 bg-green-50/70",
    ticketLabel: "text-green-800",
  },
  red: {
    flowX: "cp-flow-x-red",
    flowY: "cp-flow-y-red",
    shadow: "shadow-[0_14px_30px_-12px_rgba(185,28,28,0.7)]",
    stepBg: "bg-red-700 text-white",
    lastStepBg: "bg-gradient-to-tr from-red-500 via-red-700 to-red-950 text-white",
    ticketBox: "border-red-600/40 bg-red-50/70",
    ticketLabel: "text-red-800",
  },
  gold: {
    flowX: "cp-flow-x-gold",
    flowY: "cp-flow-y-gold",
    shadow: "shadow-[0_14px_30px_-12px_rgba(234,179,8,0.65)]",
    stepBg: "bg-yellow-500 text-white",
    lastStepBg: "bg-gradient-to-tr from-yellow-400 via-yellow-500 to-yellow-700 text-white",
    ticketBox: "border-yellow-500/50 bg-yellow-50/70",
    ticketLabel: "text-yellow-700",
  },
  blue: {
    flowX: "cp-flow-x-blue",
    flowY: "cp-flow-y-blue",
    shadow: "shadow-[0_14px_30px_-12px_rgba(37,99,235,0.65)]",
    stepBg: "bg-blue-600 text-white",
    lastStepBg: "bg-gradient-to-tr from-blue-500 via-blue-600 to-blue-900 text-white",
    ticketBox: "border-blue-600/40 bg-blue-50/70",
    ticketLabel: "text-blue-800",
  },
  cyan: {
    flowX: "cp-flow-x-cyan",
    flowY: "cp-flow-y-cyan",
    shadow: "shadow-[0_14px_30px_-12px_rgba(6,182,212,0.65)]",
    stepBg: "bg-cyan-500 text-white",
    lastStepBg: "bg-gradient-to-tr from-cyan-300 via-cyan-500 to-cyan-700 text-white",
    ticketBox: "border-cyan-400/50 bg-cyan-50/70",
    ticketLabel: "text-cyan-700",
  },
  orange: {
    flowX: "cp-flow-x-orange",
    flowY: "cp-flow-y-orange",
    shadow: "shadow-[0_14px_30px_-12px_rgba(234,88,12,0.65)]",
    stepBg: "bg-orange-600 text-white",
    lastStepBg: "bg-gradient-to-tr from-orange-400 via-orange-600 to-orange-900 text-white",
    ticketBox: "border-orange-500/45 bg-orange-50/70",
    ticketLabel: "text-orange-700",
  },
};

export default function ProcessTrack({
  data,
  accent = "purple",
}: {
  data: ProcessData;
  accent?: CountryAccent;
}) {
  const theme = PROCESS_ACCENT[accent];
  return (
    <Section tone="tint" id="how-we-work">
      <SectionHead eyebrow={data.eyebrow} title={data.h2} align="center" />

      <ol className="relative mt-16 grid gap-6 lg:grid-cols-5 lg:gap-5">
        <span
          aria-hidden
          className={cx("absolute left-[10%] right-[10%] top-[27px] hidden h-0.5 lg:block", theme.flowX)}
        />
        <span
          aria-hidden
          className={cx("absolute bottom-6 left-[27px] top-6 w-0.5 lg:hidden", theme.flowY)}
        />
        {data.steps.map((s, i) => (
          <li key={s.title} className="relative pl-16 lg:pl-0">
            <Reveal delay={i * 0.08} className="flex h-full flex-col">
              <span
                className={cx(
                  "absolute left-0 top-0 z-10 grid h-14 w-14 place-items-center rounded-2xl font-inter text-lg font-extrabold lg:relative lg:mx-auto",
                  theme.shadow,
                  i === data.steps.length - 1 ? theme.lastStepBg : theme.stepBg
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-1 flex-col rounded-[24px] border border-bx-line bg-white p-6 lg:mt-6">
                <h3 className="font-inter text-xl font-bold text-bx-ink">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bx-muted">{s.text}</p>
                <div className={cx("relative mt-5 rounded-xl border border-dashed p-3.5", theme.ticketBox)}>
                  <span aria-hidden className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-bx-line bg-white" />
                  <span aria-hidden className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-bx-line bg-white" />
                  <p
                    className={cx(
                      "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]",
                      theme.ticketLabel
                    )}
                  >
                    <Ticket className="h-3.5 w-3.5" /> You get
                  </p>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-bx-ink">{s.get}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
