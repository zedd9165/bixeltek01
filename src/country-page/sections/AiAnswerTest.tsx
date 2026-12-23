"use client";
// sections/AiAnswerTest.tsx
// CONCEPT: "the demo is the explanation". One viewport, white section.
//
//  LEFT                                   RIGHT
//  eyebrow / H2 / lead                    [ Today | With the basics in place ]  <- toggle
//  stat pill (big number + source)        AI window: prompt types, 3 answers; slot 3 is
//  30-second test as a vertical stepper   "Your business?" (missing) or a solid listed card
//                                         Readiness checklist (= "what we do") ticks off
//                                         honest note + CTA

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, ShieldCheck, Sparkles, Timer } from "lucide-react";
import type { AiSearchData } from "../types";
import { CtaLink, Eyebrow, Reveal, SourceLink, cx } from "./_shared";

type Mode = "today" | "ready";

function useTypewriter(text: string, start: boolean) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, [text, start]);
  return out;
}

/** Split on commas that are not inside parentheses. */
function splitTopLevel(s: string) {
  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts.map((p) => p.replace(/^and\s+/i, "").replace(/\.$/, ""));
}

export default function AiAnswerTest({ data }: { data: AiSearchData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const typed = useTypewriter(data.mock.prompt, inView);
  const done = typed.length === data.mock.prompt.length;

  const [mode, setMode] = useState<Mode>("today");
  const touched = useRef(false);
  const ready = mode === "ready";

  // Autoplay once: show "today", then flip to "ready" so the idea is seen without a click.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      if (!touched.current) setMode("ready");
    }, 3200);
    return () => clearTimeout(t);
  }, [done]);

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  // stat -> big number (optional)
  const bigNumber = data.stat?.text.match(/\d[\d,.]*\s*(?:million|billion|crore|lakh)/i)?.[0];

  // whatWeDo -> items + honest note
  const wwd = data.whatWeDo.split(/(?<=\.)\s+/);
  const wwdLead = wwd[0];
  const colon = wwdLead.indexOf(":");
  const items = colon > -1 ? splitTopLevel(wwdLead.slice(colon + 1)) : [];

  const lastIdx = data.mock.answers.length - 1;

  return (
    <section
      id="ai-search"
      className="relative flex scroll-mt-24 flex-col justify-center overflow-hidden bg-white py-20 font-poppins text-bx-ink lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(#1a1440_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto grid w-full items-center gap-10 px-4 md:px-6 lg:max-w-[90%] lg:grid-cols-2 lg:gap-14 lg:px-8">
        {/* ───────── LEFT: the story ───────── */}
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-night md:text-5xl lg:text-6xl">
            {data.h2}
          </h2>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600 lg:text-base">
            {data.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* optional stat */}
          {data.stat && (
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-bx-primary/15 bg-bx-primary/[0.06] p-4">
              {bigNumber && (
                <div className="shrink-0 border-r border-bx-primary/20 pr-4">
                  <p className="font-inter text-3xl font-extrabold leading-none tracking-tight text-bx-primary md:text-4xl">{bigNumber}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">weekly users, India</p>
                </div>
              )}
              <div className="min-w-0">
                <p className="text-[13px] leading-snug text-slate-700">{data.stat.text}</p>
                <div className="mt-1 text-xs">
                  <SourceLink source={data.stat.source} />
                </div>
              </div>
            </div>
          )}

          {/* 30-second test as a stepper */}
          <div className="mt-6">
            <p className="flex items-center gap-2 font-inter text-base font-bold text-bx-night">
              <Timer className="h-4 w-4 text-bx-primary" />
              {data.testTitle}
            </p>
            <ol className="relative mt-3 space-y-2.5">
              <span aria-hidden className="absolute bottom-4 left-[13px] top-4 w-px bg-gradient-to-b from-bx-primary/40 to-bx-pink/40" />
              {data.steps.map((s, i) => (
                <li key={s} className="relative flex gap-3">
                  <span className="relative z-10 grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full bg-bx-night font-inter text-xs font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-snug text-slate-700">{s}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-7">
            <CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} />
          </div>
        </Reveal>

        {/* ───────── RIGHT: the demo ───────── */}
        <Reveal delay={0.1}>
          <div ref={ref} className="relative mx-auto w-full">
            {/* toggle */}
            <div className="mx-auto mb-4 flex w-fit rounded-full border border-slate-200 bg-slate-100 p-1 text-xs font-bold md:text-[13px]" role="tablist" aria-label="AI answer example">
              {(
                [
                  ["today", "Today"],
                  ["ready", "With us"],
                ] as [Mode, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => choose(m)}
                  className={cx(
                    "rounded-full px-4 py-2 transition-all",
                    mode === m ? "bg-bx-night text-white shadow" : "text-slate-500 hover:text-bx-night"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-bx-primary/30 via-fuchsia-400/15 to-bx-pink/25 blur-xl" />

              <div className="relative overflow-hidden rounded-[28px] bg-bx-night shadow-[0_40px_90px_-34px_rgba(26,20,64,0.75)]">
              {/* chrome */}
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3" aria-hidden>
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-bx-primary to-fuchsia-500">
                  <Sparkles className="h-3 w-3 text-white" />
                </span>
                <span className="text-sm font-semibold text-white/85">AI assistant</span>
                <span className="ml-auto text-[10px] font-semibold uppercase tracking-wider text-white/40">Illustrative</span>
              </div>

              <div className="space-y-4 p-5 md:p-6">
                {/* prompt */}
                <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-white px-4 py-2.5 text-[15px] font-semibold text-bx-ink">
                  {typed || " "}
                  {!done && <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-bx-ink align-middle" />}
                </div>

                {/* answers */}
                <ol className="space-y-2.5">
                  {data.mock.answers.map((a, i) => {
                    const isYou = i === lastIdx;
                    return (
                      <motion.li
                        key={a}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={done ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 + i * 0.3 }}
                        className={cx(
                          "flex items-center gap-3 rounded-xl p-3 transition-colors duration-500",
                          !isYou && "border border-white/10 bg-white/[0.07]",
                          isYou && !ready && "border-2 border-dashed border-bx-pink bg-bx-pink/10",
                          isYou && ready && "border-2 border-solid border-emerald-400 bg-emerald-400/15"
                        )}
                      >
                        <span
                          className={cx(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-lg font-inter text-sm font-bold transition-colors duration-500",
                            !isYou && "bg-white/15 text-white",
                            isYou && !ready && "bg-bx-pink text-bx-night",
                            isYou && ready && "bg-emerald-400 text-bx-night"
                          )}
                        >
                          {i + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          {!isYou && <span className="text-sm font-medium leading-snug text-white/85">{a}</span>}
                          {isYou && (
                            <AnimatePresence mode="wait" initial={false}>
                              {!ready ? (
                                <motion.div key="missing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                  <p className="text-sm font-bold text-white">{a}</p>
                                  <p className="text-xs text-bx-pink">Not mentioned, or described wrongly</p>
                                </motion.div>
                              ) : (
                                <motion.div key="listed" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                  <p className="text-sm font-bold text-white">Your business</p>
                                  <p className="text-xs text-emerald-300">Accurate details, real reviews, clear service pages</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>

                        {isYou && !ready && (
                          <span className="relative ml-auto flex h-3 w-3 shrink-0">
                            <span className="absolute inset-0 animate-ping rounded-full bg-bx-pink/80" />
                            <span className="relative h-3 w-3 rounded-full bg-bx-pink" />
                          </span>
                        )}
                        {isYou && ready && (
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400 text-bx-night">
                            <Check className="h-4 w-4" />
                          </span>
                        )}
                      </motion.li>
                    );
                  })}
                </ol>

                {/* readiness checklist = what we do */}
                {items.length > 0 && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">What we do about it</p>
                    <ul className="mt-2.5 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                      {items.map((item, i) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className={cx(
                              "mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border transition-all duration-500",
                              ready ? "border-emerald-400 bg-emerald-400 text-bx-night" : "border-white/25 text-transparent"
                            )}
                            style={{ transitionDelay: ready ? `${i * 120}ms` : "0ms" }}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span className={cx("text-xs leading-snug transition-colors duration-500", ready ? "text-white" : "text-white/55")}>
                            <span className="first-letter:uppercase">{item}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            </div>

            <div className="relative z-10 mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-bx-primary">
                How we help
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {data.whatWeDo}
              </p>
              {data.disclaimer && (
                <p className="mt-3 border-t border-slate-200/80 pt-3 text-xs leading-relaxed text-slate-500">
                  {data.disclaimer}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}