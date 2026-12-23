"use client";
// sections/CountryHero.tsx
// Light hero (same family as the Meta Ads city hero): white canvas with soft colour
// glows and a dotted wash. Right side: a slowly turning Build / Grow / Automate ring
// with four pinned pastel cards around it, one for each India moment the page talks
// about: found nearby, enquiry in your language, paid by UPI, followed up
// automatically. All screens are illustrative.

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BellRing, CheckCheck, IndianRupee, MapPin, Search, Star } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { HeroData, SeoData, Tone } from "../types";
import { CtaLink, Pin, TONE, cx } from "./_shared";

const CARD =
  "relative rounded-2xl border p-4 text-bx-ink lg:shadow-[0_26px_50px_-26px_rgba(8,8,12,0.3),0_2px_8px_-2px_rgba(8,8,12,0.06)]";

function PinCard({ tone, pinX = 50, className, children }: { tone: Tone; pinX?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={cx(CARD, TONE[tone].card, className)}>
      <Pin tone={tone} x={pinX} />
      {children}
    </div>
  );
}

function Ring({ labels }: { labels: string[] }) {
  // three arcs, one per stage, with a small gap between them
  const r = 132;
  const c = 2 * Math.PI * r;
  const seg = c / 3;
  const gap = 14;
  const colors = ["#670EF7", "#F97316", "#059669"];
  return (
    <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2">
      {/* arch glow + outer rings, like the Meta Ads hero stage */}
      <div className="absolute -inset-16 rounded-full bg-gradient-to-b from-[#EFE8FF] via-[#F6F1FF] to-white/0" />
      <div className="absolute -inset-28 rounded-full border border-gray-200/70" />
      <div className="absolute -inset-44 rounded-full border border-gray-100" />
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        aria-hidden
      >
        {colors.map((col, i) => (
          <circle
            key={col}
            cx="150" cy="150" r={r}
            fill="none" stroke={col} strokeWidth="3" strokeLinecap="round"
            strokeDasharray={`${seg - gap} ${c - seg + gap}`}
            strokeDashoffset={-i * seg}
          />
        ))}
        <circle cx="150" cy="150" r="104" fill="none" stroke="#670EF7" strokeOpacity=".15" strokeDasharray="2 6" />
      </motion.svg>
      <div className="absolute inset-[70px] grid place-items-center rounded-full bg-white shadow-[0_30px_60px_-30px_rgb(var(--bx-primary)/.55)] ring-1 ring-bx-line">
        <div className="text-center font-inter font-extrabold leading-[1.05] tracking-tight">
          {labels.map((l, i) => (
            <span key={l} className={cx("block text-[22px]", ["text-bx-primary", "text-orange-500", "text-emerald-600"][i % 3])}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Greeting({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 1800);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="relative inline-flex h-5 min-w-[90px] overflow-hidden align-middle">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={words[i]}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="font-semibold"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

type CountryAccent = "purple" | "green" | "red" | "gold" | "blue" | "cyan" | "orange";

const HERO_ACCENT: Record<CountryAccent, { eyebrow: string; highlight: string; arrow: string }> = {
  purple: { eyebrow: "border-bx-line text-bx-deep", highlight: "text-[#8B45FF]", arrow: "text-bx-primary" },
  green: { eyebrow: "border-green-600/25 text-green-800", highlight: "text-green-700", arrow: "text-green-700" },
  red: { eyebrow: "border-red-600/25 text-red-800", highlight: "text-red-700", arrow: "text-red-700" },
  gold: { eyebrow: "border-yellow-500/40 text-yellow-700", highlight: "text-yellow-500", arrow: "text-yellow-600" },
  blue: { eyebrow: "border-blue-600/25 text-blue-800", highlight: "text-blue-600", arrow: "text-blue-600" },
  cyan: { eyebrow: "border-cyan-400/40 text-cyan-600", highlight: "text-cyan-500", arrow: "text-cyan-500" },
  orange: { eyebrow: "border-orange-500/30 text-orange-700", highlight: "text-orange-600", arrow: "text-orange-600" },
};

export default function CountryHero({
  data,
  breadcrumb,
  accent = "purple",
}: {
  data: HeroData;
  breadcrumb: SeoData["breadcrumb"];
  accent?: CountryAccent;
}) {
  const theme = HERO_ACCENT[accent];
  const v = data.visual;

  const cards = [
    /* found nearby */
    <PinCard key="search" tone="rose" pinX={30} className="w-[250px]">
      <div className="flex items-center gap-2 rounded-xl border border-rose-100 bg-white px-3 py-2">
        <Search className="h-3.5 w-3.5 text-bx-muted" />
        <span className="font-poppins text-[11px]">{v.search.query}</span>
      </div>
      <div className="mt-3 flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-rose-500 text-white"><MapPin className="h-4 w-4" /></span>
        <div className="min-w-0">
          <p className="font-inter text-sm font-bold">{v.search.result}</p>
          <p className="mt-0.5 flex items-center gap-0.5 text-amber-500">
            {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-3 w-3 fill-current" />)}
          </p>
          <p className="mt-1 font-poppins text-[10px] text-rose-900/60">{v.search.meta}</p>
        </div>
      </div>
    </PinCard>,

    /* enquiry in your language */
    <PinCard key="chat" tone="mint" pinX={62} className="w-[240px]">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white"><SiWhatsapp className="h-3.5 w-3.5" /></span>
        <p className="font-poppins text-[11px] font-semibold text-emerald-900/80">{v.chat.name}</p>
      </div>
      <div className="mt-3 space-y-1.5 font-poppins text-[11px]">
        <p className="w-fit rounded-xl rounded-tl-none bg-white px-3 py-1.5 shadow-sm"><Greeting words={v.chat.greetings} /></p>
        <p className="w-[90%] rounded-xl rounded-tl-none bg-white px-3 py-1.5 shadow-sm">{v.chat.reply}</p>
        <p className="ml-auto flex w-fit items-center gap-1 rounded-xl rounded-tr-none bg-emerald-500 px-3 py-1.5 text-white">
          Yes! Sending the link <CheckCheck className="h-3 w-3" />
        </p>
      </div>
    </PinCard>,

    /* paid by UPI */
    <PinCard key="upi" tone="violet" pinX={40} className="w-[220px]">
      <p className="font-poppins text-[11px] text-violet-900/70">{v.payment.label}</p>
      <p className="mt-1 flex items-center gap-1 font-inter text-3xl font-extrabold tracking-tight">
        <IndianRupee className="h-6 w-6 text-bx-primary" />{v.payment.amount.replace("₹", "")}
      </p>
      <p className="mt-1 font-poppins text-[10px] text-violet-900/60">{v.payment.from}</p>
      <div className="mt-3 flex items-center gap-1.5">
        {[1, 1, 1, 1].map((_, i) => <span key={i} className="h-1.5 flex-1 rounded-full bg-bx-primary/70" />)}
      </div>
    </PinCard>,

    /* followed up automatically */
    <PinCard key="remind" tone="peach" pinX={55} className="flex w-[250px] items-start gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-500 text-white"><BellRing className="h-4 w-4" /></span>
      <div>
        <p className="font-inter text-[13px] font-bold">{v.reminder.title}</p>
        <p className="mt-0.5 font-poppins text-[11px] leading-snug text-orange-900/70">{v.reminder.text}</p>
      </div>
    </PinCard>,
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white font-poppins text-bx-ink">
      {/* atmosphere: soft violet / saffron / green glows on white */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(8,8,12,.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-16 -z-10 h-[460px] w-[520px] rounded-full bg-purple-200/50 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute right-[30%] -top-24 -z-10 h-[300px] w-[420px] rounded-full bg-orange-100/70 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 right-[10%] -z-10 h-[340px] w-[440px] rounded-full bg-emerald-100/60 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-24 -z-10 h-[420px] w-[460px] rounded-full bg-blue-100/50 blur-[130px]" />

      <div className="mx-auto grid w-full items-center gap-14 px-4 pb-20 pt-32 md:px-6 lg:max-w-[90%] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-40">
        {/* copy */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 min-w-0">

          <p
            className={cx(
              "inline-flex items-center gap-2.5 rounded-full border bg-white/80 py-1.5 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-sm backdrop-blur",
              theme.eyebrow
            )}
          >
            {data.eyebrow}
          </p>

          <h1 className="mt-6 font-inter text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-bx-ink md:text-6xl xl:text-[4.4rem]">
            {data.h1.includes(data.highlight) ? (
              <>
                {data.h1.slice(0, data.h1.indexOf(data.highlight))}
                <span className={theme.highlight}>{data.highlight}</span>
                {data.h1.slice(data.h1.indexOf(data.highlight) + data.highlight.length)}
              </>
            ) : (
              data.h1
            )}
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-bx-ink/80 md:text-lg">{data.lead}</p>
          {data.body.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 max-w-2xl text-sm leading-relaxed text-bx-muted md:text-[15px]">{p}</p>
          ))}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CtaLink label={data.cta.label} href={data.cta.href} source={data.cta.source} />
          </div>
        </motion.div>

        {/* orbit (lg) */}
        <div className="relative hidden h-[600px] lg:block" aria-hidden>
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
            <Ring labels={data.tagline} />
            {[
              "left-[2%] top-[4%] cp-float",
              "right-0 top-[14%] cp-float-2",
              "left-[0%] bottom-[10%] cp-float-2",
              "right-[2%] bottom-[2%] cp-float",
            ].map((pos, i) => (
              <div key={pos} className={cx("absolute z-10", pos)}>
                {cards[i]}
              </div>
            ))}
          </motion.div>
          <p className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">{v.note}</p>
        </div>

        {/* compact (mobile / tablet) */}
        <div className="relative min-w-0 lg:hidden" aria-hidden>
          <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-3 pt-4 [scrollbar-width:none] md:-mx-6 md:px-6 [&>*]:shrink-0">{cards}</div>
        </div>
      </div>

    </section>
  );
}
