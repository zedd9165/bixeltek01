'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MousePointer2, ChevronRight } from 'lucide-react'
import { SiApple, SiFlutter, SiReact } from 'react-icons/si'
import { DiAndroid } from "react-icons/di";
import type { HeroData } from '../../data/types'
import { ICONS } from '../../lib/icons'
import { Button, EyebrowPill, GlowBlob, PlaceholderTag, cx } from '../ui/primitives'

function chipIcon(label: string) {
  const k = label.toLowerCase()
  if (k.includes('android')) return <DiAndroid className="h-[18px] w-[18px] shrink-0" />
  if (k.includes('ios') || k.includes('apple')) return <SiApple className="h-[18px] w-[18px] shrink-0" />
  if (k.includes('flutter')) return <SiFlutter className="h-4 w-4 shrink-0" />
  if (k.includes('react')) return <SiReact className="h-[18px] w-[18px] shrink-0" />
  return null
}

function CursorPill({ label, className, flip }: { label: string; className?: string; flip?: boolean }) {
  const icon = chipIcon(label)
  return (
    <div className={cx('hidden md:block font-poppins tracking-normal', className)}>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: 'spring' }}
        className={cx('flex items-start gap-1.5', flip && 'flex-row-reverse')}>
        <span className="inline-flex items-center gap-2.5 rounded-full bg-bx-primary px-5 py-2.5 text-base font-semibold tracking-wide text-white shadow-lg shadow-bx-primary/30">
          {icon}
          <span>{label}</span>
        </span>
        <MousePointer2 size={18} className={cx('-mt-1 fill-bx-primary text-bx-primary', flip && '-scale-x-100')} />
      </motion.div>
    </div>
  )
}

export default function Hero({ data }: { data: HeroData; breadcrumb?: { label: string; href: string }[] }) {
  const [tab, setTab] = useState(0)
  const v = data.visual
  const LeftIcon = ICONS[v.leftCard.icon], RightIcon = ICONS[v.rightCard.icon], AppIcon = ICONS[v.appIcon]
  return (
    <section className="relative overflow-hidden bg-bx-tint px-4 pb-0 pt-28 sm:px-6 lg:pt-36">
      {/* backdrop: grid + violet horizon like the SaaS reference */}
      <div aria-hidden className="bx-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <GlowBlob className="-left-24 top-[55%] h-[360px] w-[440px] bg-bx-primary/15" />
      <GlowBlob className="-right-20 top-[48%] h-[380px] w-[440px] bg-bx-primary/20" />
      <GlowBlob className="left-1/2 top-[70%] h-[220px] w-[480px] -translate-x-1/2 bg-bx-pink/20" />

      <div className="relative mx-auto max-w-6xl text-center">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><EyebrowPill e={data.eyebrow} /></motion.div>

        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
          className="relative mx-auto mt-6 max-w-4xl text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-bx-ink sm:text-6xl lg:text-[4.4rem]">
          <span>{data.title.rest} </span>
          <span className="relative mt-2 inline-block rounded-2xl bg-gradient-to-br from-bx-primary to-bx-deep px-4 pb-1 text-white shadow-[0_18px_50px_-12px_rgb(var(--bx-primary)/.7)] sm:rounded-3xl sm:px-6">
            {data.title.highlight}
          </span>
          <CursorPill label={data.chips[0]} className="absolute -left-28 top-1/2 -translate-y-1/2 xl:-left-36" />
          <CursorPill label={data.chips[1]} flip className="absolute -right-24 top-1/2 -translate-y-1/2 xl:-right-32" />
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-bx-muted sm:text-lg">{data.intro}</motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button cta={data.primary} size="lg" />
          {data.secondary && <Button cta={data.secondary} variant="ghost" size="lg" />}
        </motion.div>

        {/* Mobile Platform Pills (clean row below CTA on < md) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:hidden">
          {data.chips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 rounded-full bg-bx-primary px-3.5 py-1.5 font-poppins text-xs font-semibold text-white shadow-sm"
            >
              {chipIcon(chip)}
              <span>{chip}</span>
            </span>
          ))}
        </div>

        {/* phone stage */}
        <div className="relative mx-auto mt-12 h-[440px] max-w-3xl md:mt-16 md:h-[470px]">
          <PlaceholderTag show={v.placeholder} className="absolute left-1/2 top-0 z-30 -translate-x-1/2" />
          <div className="absolute left-1/2 top-4 w-[250px] -translate-x-1/2 sm:w-[270px]">
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-[520px] overflow-hidden rounded-[42px] border-[7px] border-bx-ink bg-white shadow-[0_40px_80px_-20px_rgb(var(--bx-ink)/.45)]">
            {v.screenImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={v.screenImage}
                alt={v.screenAlt ?? 'Mobile application screen preview'}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <>
                <div className="mx-auto mt-2 flex items-center justify-between px-6 text-[10px] font-bold text-bx-ink"><span>9:41</span>
                  <span className="h-5 w-20 rounded-full bg-bx-ink" /><span>●●●</span></div>
                <div className="relative mt-14 grid place-items-center">
                  <span className="absolute h-44 w-44 rounded-full border border-bx-line bg-bx-tint" />
                  <span className="absolute h-44 w-44 animate-pulseRing rounded-full border border-bx-primary/40" />
                  <span className="relative grid h-24 w-24 place-items-center rounded-[28px] bg-gradient-to-br from-bx-primary to-bx-deep text-white shadow-xl shadow-bx-primary/40"><AppIcon size={40} /></span>
                </div>
                <div className="mt-24 space-y-2 px-5">{[70, 52, 38].map((w) => <div key={w} className="h-2 rounded-full bg-bx-line" style={{ width: `${w}%` }} />)}</div>
              </>
            )}
          </motion.div>
          </div>

          {/* left card */}
          <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 }}
            className="absolute left-0 top-44 z-20 hidden w-[240px] md:block lg:w-[260px] animate-floaty rounded-2xl border border-white bg-white/95 p-4 text-left shadow-[0_24px_60px_-18px_rgb(var(--bx-ink)/.3)] backdrop-blur">
            <div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-full bg-bx-primary text-white"><LeftIcon size={16} /></span><b className="text-sm text-bx-ink">{v.leftCard.title}</b></div>
            <div role="tablist" className="mt-3 flex rounded-full bg-bx-tint p-1">
              {v.leftCard.tabs.map((t, i) => (
                <button key={t.label} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
                  className={cx('flex-1 rounded-full py-1 text-[11px] font-semibold transition', tab === i ? 'bg-white text-bx-deep shadow' : 'text-bx-muted')}>{t.label}</button>
              ))}
            </div>
            <ul className="mt-3 space-y-3">
              {v.leftCard.tabs[tab].rows.map((r) => (
                <li key={r.label} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-bx-soft text-bx-primary"><ChevronRight size={14} /></span><span className="text-xs font-semibold text-bx-ink">{r.label}</span></span>
                  <span className={cx('text-[11px] font-bold', r.tone === 'up' ? 'text-emerald-500' : 'text-bx-muted')}>{r.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* right card */}
          <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.05 }}
            className="absolute right-0 top-24 z-20 hidden w-[235px] md:block lg:w-[250px] animate-floaty rounded-2xl border border-white bg-white/95 p-4 text-left shadow-[0_24px_60px_-18px_rgb(var(--bx-ink)/.3)] backdrop-blur [animation-delay:1.5s] ">
            <div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-full bg-bx-primary text-white"><RightIcon size={16} /></span><b className="text-sm text-bx-ink">{v.rightCard.title}</b></div>
            <div className="mt-3 rounded-xl border border-bx-line p-3">
              <div className="flex items-end justify-between"><span className="text-[11px] text-bx-muted">{v.rightCard.progressLabel}</span><b className="whitespace-nowrap text-base text-bx-ink">{v.rightCard.value}</b></div>
              <div className="mt-2 h-5 overflow-hidden rounded-md bg-bx-tint">
                <motion.div initial={{ width: 0 }} animate={{ width: `${v.rightCard.progress}%` }} transition={{ delay: 1.4, duration: 1.2 }} className="grid h-full place-items-center rounded-md bg-bx-primary text-[10px] font-bold text-white">{v.rightCard.progress}%</motion.div>
              </div>
              <ul className="mt-3 space-y-1.5">{v.rightCard.checks.map((c) => <li key={c} className="flex items-center gap-1.5 text-[11px] text-bx-muted"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{c}</li>)}</ul>
            </div>
          </motion.div>

          <CursorPill label={data.chips[2]} className="absolute bottom-24 right-0 z-30 md:flex lg:right-14" />
          <CursorPill label={data.chips[3]} flip className="absolute bottom-6 left-4 z-30 md:flex lg:left-16" />
        </div>
      </div>
    </section>
  )
}
