import React from "react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, CtaButton, Eyebrow, SectionHeading } from "./primitives";

type Step = MetaAdsCityPageData["process"]["steps"][number];
type NoteTone = "peach" | "blue" | "purple" | "mint" | "rose";

/** Supports 3–6 steps. Neighbours never share a colour: orange → blue → purple → mint → rose → repeat */
const TONES: NoteTone[] = ["peach", "blue", "purple", "mint", "rose"];
const MAX_STEPS = 6;

/** Slight tilt per note (deg) – gives the "pinned on a board" feel */
const TILTS = [-3, 2.5, -2, 3, -2.5, 2];

/** Where the pin sits along the top edge (%), varied like the reference */
const PIN_X = [46, 58, 40, 62, 36, 54];

const T = {
  peach: {
    panel: "bg-gradient-to-br from-orange-50 via-[#FFF3E8] to-orange-100/80 border-orange-100",
    pin: "from-orange-300 to-orange-600",
    glow: "shadow-[0_6px_14px_-2px_rgba(234,88,12,0.55)]",
    pill: "bg-white/70 text-orange-700 border-orange-200",
    chip: "bg-white/70 text-orange-800 border-orange-200/70",
    num: "text-orange-500/15",
    stroke: "#FDBA74",
  },
  blue: {
    panel: "bg-gradient-to-br from-blue-50 via-[#E8EEFF] to-indigo-100/80 border-blue-100",
    pin: "from-sky-300 to-blue-600",
    glow: "shadow-[0_6px_14px_-2px_rgba(37,99,235,0.55)]",
    pill: "bg-white/70 text-blue-700 border-blue-200",
    chip: "bg-white/70 text-blue-800 border-blue-200/70",
    num: "text-blue-600/15",
    stroke: "#93C5FD",
  },
  purple: {
    panel: "bg-gradient-to-br from-purple-50 via-[#F3E8FF] to-fuchsia-100/70 border-purple-100",
    pin: "from-violet-300 to-purple-600",
    glow: "shadow-[0_6px_14px_-2px_rgba(147,51,234,0.55)]",
    pill: "bg-white/70 text-purple-700 border-purple-200",
    chip: "bg-white/70 text-purple-800 border-purple-200/70",
    num: "text-purple-600/15",
    stroke: "#C4B5FD",
  },
  mint: {
    panel: "bg-gradient-to-br from-emerald-50 via-[#E6FAF1] to-teal-100/70 border-emerald-100",
    pin: "from-emerald-300 to-emerald-600",
    glow: "shadow-[0_6px_14px_-2px_rgba(5,150,105,0.55)]",
    pill: "bg-white/70 text-emerald-700 border-emerald-200",
    chip: "bg-white/70 text-emerald-800 border-emerald-200/70",
    num: "text-emerald-600/15",
    stroke: "#6EE7B7",
  },
  rose: {
    panel: "bg-gradient-to-br from-rose-50 via-[#FFE8EF] to-pink-100/80 border-rose-100",
    pin: "from-pink-300 to-rose-500",
    glow: "shadow-[0_6px_14px_-2px_rgba(225,29,72,0.5)]",
    pill: "bg-white/70 text-rose-700 border-rose-200",
    chip: "bg-white/70 text-rose-800 border-rose-200/70",
    num: "text-rose-500/15",
    stroke: "#FDA4AF",
  },
} as const;

function Pin({ tone, x }: { tone: NoteTone; x: number }) {
  const t = T[tone];
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-3 z-20 -translate-x-1/2"
      style={{ left: `${x}%` }}
    >
      <span className={`relative block h-6 w-6 rounded-full bg-gradient-to-b ${t.pin} ${t.glow}`}>
        <span className="absolute left-1 top-1 h-2 w-2 rounded-full bg-white/60 blur-[1px]" />
      </span>
    </span>
  );
}

function Note({
  step,
  index,
  total,
}: {
  step: Step;
  index: number;
  total: number;
}) {
  const tone = TONES[index % TONES.length];
  const t = T[tone];
  const tilt = TILTS[index % TILTS.length];
  const pinX = PIN_X[index % PIN_X.length];

  return (
    <div
      className="relative transition-transform duration-300 ease-out [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-8px)]"
      style={{ ["--r" as string]: `${tilt}deg` }}
    >
      <Pin tone={tone} x={pinX} />
      <article className="relative rounded-[28px] border border-gray-100 bg-white p-3 shadow-[0_30px_60px_-28px_rgba(8,8,12,0.35),0_4px_14px_-6px_rgba(8,8,12,0.12)] md:p-3.5">
        {/* white header strip, where the pin lives */}
        <div className="flex items-center justify-between px-3 pb-3 pt-4">
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            Step {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className={`rounded-full border px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-wider ${t.pill}`}>
            {step.phase}
          </span>
        </div>

        {/* pastel note body */}
        <div className={`relative flex min-h-[260px] flex-col overflow-hidden rounded-[20px] border p-5 md:min-h-[300px] md:p-6 ${t.panel}`}>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-6 right-2 select-none font-inter text-[8rem] font-bold leading-none tracking-tighter ${t.num}`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="relative font-inter text-xl font-bold leading-[1.15] tracking-[-0.015em] text-[#08080C] md:text-[22px]">
            {step.title}
          </h3>
          <p className="relative mt-3 font-poppins text-[13.5px] leading-relaxed text-gray-600 md:text-sm">
            {step.description}
          </p>

          <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
            {step.chips.map((c) => (
              <li
                key={c}
                className={`rounded-full border px-2.5 py-1 font-poppins text-[11px] font-medium ${t.chip}`}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

/** Dashed connector between two notes – mobile zig-zag only */
function Connector({ from, to, flip }: { from: NoteTone; to: NoteTone; flip: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="my-1 block h-16 w-full md:hidden"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d={flip ? "M 72 0 C 72 28, 28 12, 28 40" : "M 28 0 C 28 28, 72 12, 72 40"}
        stroke={T[from].stroke}
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * "How we work"
 *  - "pins"     : pinned sticky-notes board (default). Mobile = zig-zag, desktop = 3 per row
 *  - "timeline" : sticky heading + vertical rail
 */
export default function MetaCityProcess({
  data,
  variant = "pins",
}: {
  data: MetaAdsCityPageData["process"];
  variant?: "pins" | "timeline" | string;
}) {
  const steps = data.steps.slice(0, MAX_STEPS);

  if (variant === "timeline") {
    return (
      <section id="process" className="relative border-t border-gray-200 bg-white py-20 text-[#08080C] md:py-28">
        <div className={CONTAINER}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading eyebrow={data.eyebrow} title={data.h2} />
                <div className="mt-9">
                  <CtaButton label={data.cta.label} source="process" />
                </div>
              </div>
            </div>
            <ol className="relative space-y-5 lg:col-span-8">
              <span className="absolute bottom-8 left-[27px] top-8 w-px bg-gradient-to-b from-blue-600 via-blue-300 to-gray-200" aria-hidden="true" />
              {steps.map((s, i) => (
                <li key={s.title} className="group relative pl-[76px]">
                  <span className="absolute left-0 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-white font-inter text-lg font-bold shadow-sm transition-all group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 md:p-8">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-poppins text-[11px] font-bold uppercase tracking-wider text-blue-600">{s.phase}</span>
                    <h3 className="mt-4 font-inter text-xl font-semibold md:text-2xl">{s.title}</h3>
                    <p className="mt-3 max-w-2xl font-poppins text-sm leading-relaxed text-gray-600 md:text-base">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  /* ───────── pinned notes board ───────── */
  // Desktop columns adapt to the step count:
  //  3 → 3 in a row · 4 → 2×2 · 5 → 3 + 2 (centred) · 6 → 3 + 3
  const cols = steps.length === 4 ? 2 : 3;
  const noteWidth =
    cols === 2 ? "calc(50% - 1.1rem)" : "calc(33.333% - 1.4rem)";

  return (
    <section id="process" className="relative overflow-hidden border-t border-gray-200 bg-[#F6F6F8] py-20 text-[#08080C] md:py-28">
      {/* soft board glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.9),transparent)]" />
      <div className={`${CONTAINER} relative`}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-inter text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-4xl md:text-5xl lg:text-[54px]">{data.h2}</h2>
        </div>

        {/*
          Mobile : single column, notes alternate left / right with a dashed connector.
          Desktop: 3 notes per row, last row centred, middle column dropped slightly for a board feel.
        */}
        <ol
          className={`mx-auto mt-16 flex flex-col md:mt-24 md:flex-row md:flex-wrap md:justify-center md:gap-x-8 md:gap-y-12 ${
            cols === 2 ? "md:max-w-4xl" : ""
          }`}
          style={{ ["--note-w" as string]: noteWidth }}
        >
          {steps.map((s, i) => {
            const rightSide = i % 2 === 1;
            const next = steps[i + 1];
            return (
              <React.Fragment key={s.title}>
                <li
                  className={`w-[86%] md:w-[var(--note-w)] ${
                    rightSide ? "ml-auto" : "mr-auto"
                  } md:m-0 ${i % cols === 1 ? "md:mt-12" : ""}`}
                >
                  <Note step={s} index={i} total={steps.length} />
                </li>
                {next && (
                  <li aria-hidden="true" className="md:hidden">
                    <Connector
                      from={TONES[i % TONES.length]}
                      to={TONES[(i + 1) % TONES.length]}
                      flip={rightSide}
                    />
                  </li>
                )}
              </React.Fragment>
            );
          })}
        </ol>

        <div className="mt-14 flex justify-center md:mt-20">
          <CtaButton label={data.cta.label} source="process" />
        </div>
      </div>
    </section>
  );
}