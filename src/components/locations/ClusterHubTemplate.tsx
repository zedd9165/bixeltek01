"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MapPin, Clock } from "lucide-react";
import PillarModalProvider, {
  usePillarModal,
} from "@/components/pillar/PillarModalProvider";
import { Whiteheader } from "@/components/Whiteheader";
import { Footer } from "@/sections/Footer";
import type { ClusterHubData, ClusterStage } from "@/data/cluster-hubs/types";

interface ClusterHubTemplateProps {
  data: ClusterHubData;
}

const STAGE_BADGE_CLASSES: Record<ClusterStage, string> = {
  Build: "border-violet-400/35 bg-violet-500/15 text-violet-200",
  Advertise: "border-sky-400/35 bg-sky-500/15 text-sky-200",
  Convert: "border-amber-400/35 bg-amber-500/15 text-amber-200",
  Capture: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
};

function ClusterHubInner({ data }: ClusterHubTemplateProps) {
  const { openContactModal } = usePillarModal();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const isGreen = data.accentTone === "green";
  const accentBtnClass = isGreen
    ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
    : "bg-violet-600 hover:bg-violet-500 text-white";
  const accentTextClass = isGreen ? "text-emerald-300" : "text-violet-300";
  const accentBorderClass = isGreen
    ? "border-emerald-500/25"
    : "border-violet-500/25";

  const scrollToAuditForm = () => {
    const el = document.getElementById("contact-audit-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      openContactModal();
    }
  };

  return (
    <div className="min-h-screen bg-[#0D051B] text-white flex flex-col">
      <Whiteheader onTalkClick={openContactModal} />

      <main className="flex-1 w-full overflow-x-clip">
        {/* 1. HERO */}
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(124,58,237,0.18),_transparent_60%)]">
          <div className="max-w-6xl mx-auto">
            <p className={`text-xs md:text-sm font-semibold tracking-widest uppercase mb-4 ${accentTextClass}`}>
              {data.hero.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl">
              {data.hero.h1}
            </h1>
            <p className="mt-5 text-xl md:text-2xl font-medium text-white/90 max-w-3xl">
              {data.hero.tagline}
            </p>
            <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {data.hero.supportingLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToAuditForm}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm md:text-base transition ${accentBtnClass}`}
              >
                {data.hero.primaryCtaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 hover:border-white/40 text-sm md:text-base font-medium text-white/90 transition"
              >
                Quick Enquiry Modal
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
              {data.hero.trustItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 ${accentTextClass}`} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. INTRO: 4-STAGE BUILD-TO-CAPTURE MODEL */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10 bg-[#120824]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.intro.heading}
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed max-w-4xl">
              {data.intro.lead}
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.intro.stages.map((item, idx) => (
                <div
                  key={item.stage}
                  className={`rounded-xl border ${accentBorderClass} bg-white/[0.03] p-6`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STAGE_BADGE_CLASSES[item.stage]}`}
                    >
                      {item.stage}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-base text-slate-300 leading-relaxed max-w-4xl">
              {data.intro.localPressure}
            </p>
            <p className={`mt-4 text-sm md:text-base font-medium ${accentTextClass}`}>
              {data.intro.closingNote}
            </p>
          </div>
        </section>

        {/* 3. SERVICES GRID (8 CARDS IN BUILD-TO-CAPTURE ORDER) */}
        <section id="services" className="py-16 md:py-24 px-6 border-b border-white/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.services.heading}
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.services.cards.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/25 transition"
                >
                  <div>
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border mb-4 ${STAGE_BADGE_CLASSES[card.stage]}`}
                    >
                      {card.stage}
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <Link
                    href={card.href}
                    className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${accentTextClass} hover:underline`}
                  >
                    {card.linkLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-sm md:text-base text-slate-200">
                {data.services.closingLine}
              </p>
              <button
                type="button"
                onClick={scrollToAuditForm}
                className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition ${accentBtnClass}`}
              >
                {data.hero.primaryCtaLabel}
              </button>
            </div>
          </div>
        </section>

        {/* 4. INDUSTRIES SECTION */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10 bg-[#120824]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.industries.heading}
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.industries.rows.map((row) => (
                <div
                  key={row.industry}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {row.industry}
                    </h3>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed">
                      <p className="text-slate-300">
                        <span className="font-semibold text-white">Problem: </span>
                        {row.problem}
                      </p>
                      <p className="text-slate-300">
                        <span className="font-semibold text-white">
                          What we build, run &amp; capture:{" "}
                        </span>
                        {row.solution}
                      </p>
                      <p className={accentTextClass}>
                        <span className="font-semibold">Evidence: </span>
                        {row.evidence}
                      </p>
                    </div>
                  </div>
                  {row.href && (
                    <Link
                      href={row.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white hover:underline"
                    >
                      Explore {row.industry}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-8 text-base text-slate-300">
              {data.industries.closingLine}
            </p>
          </div>
        </section>

        {/* 5. AREAS WE SERVE */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.areas.heading}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-4xl">
              {data.areas.intro}
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.areas.clusters.map((area) => (
                <div
                  key={area.cluster}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {area.cluster}
                  </h3>
                  <p className={`mt-2 text-sm font-medium ${accentTextClass}`}>
                    {area.localities}
                  </p>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {area.businessTypes}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-sm text-slate-300 flex flex-wrap items-center gap-2">
              <span>{data.areas.otherCitiesLabel}</span>
              {data.areas.otherCities.map((c, idx) => (
                <React.Fragment key={c.name}>
                  <Link
                    href={c.href}
                    className={`font-medium ${accentTextClass} hover:underline`}
                  >
                    {c.name}
                  </Link>
                  {idx < data.areas.otherCities.length - 1 && (
                    <span className="text-slate-500">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PROOF / RESULTS */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10 bg-[#120824]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.proof.heading}
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.proof.items.map((item) => (
                <div
                  key={item.client}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.stages.map((s) => (
                        <span
                          key={s}
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${STAGE_BADGE_CLASSES[s]}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.client}
                    </h3>
                    <p className="mt-3 text-sm text-slate-300">
                      <span className="font-semibold text-white">
                        Breaking point:{" "}
                      </span>
                      {item.breakingPoint}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      <span className="font-semibold text-white">What we did: </span>
                      {item.whatWeDid}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <p className={`text-sm font-semibold ${accentTextClass}`}>
                      {item.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-slate-400">
              {data.proof.disclaimer}
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-base md:text-lg italic text-white">
                  &ldquo;{data.proof.testimonialQuote}&rdquo;
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  — {data.proof.testimonialAuthor}
                </p>
              </div>
              <Link
                href="/case-studies"
                className={`shrink-0 inline-flex items-center gap-2 text-sm font-semibold ${accentTextClass} hover:underline`}
              >
                Explore all case studies
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. HOW WE WORK */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.howWeWork.heading}
            </h2>
            <p className="mt-4 text-base text-slate-300 max-w-3xl">
              {data.howWeWork.intro}
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-4">
              {data.howWeWork.stages.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className={`text-xs font-mono font-bold ${accentTextClass}`}>
                      STEP {stage.step}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs text-slate-200 leading-relaxed">
                    <span className="font-semibold text-white">You receive: </span>
                    {stage.deliverable}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm md:text-base text-slate-300">
              {data.howWeWork.closingLine}
            </p>
          </div>
        </section>

        {/* 8. PRICING SECTION */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10 bg-[#120824]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.pricing.heading}
            </h2>
            <p className="mt-4 text-base text-slate-300">
              {data.pricing.costLinesIntro}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.pricing.costLines.map((line) => (
                <div
                  key={line.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className={`text-base font-semibold ${accentTextClass}`}>
                    {line.label}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {line.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-semibold text-white">
                  {data.pricing.marketRangeHeading}
                </h3>
                <div className="mt-4 divide-y divide-white/10">
                  {data.pricing.marketRanges.map((row) => (
                    <div
                      key={row.model}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <span className="font-medium text-white">{row.model}</span>
                      <span className="text-slate-300">{row.range}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  {data.pricing.marketSourceNote}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-semibold text-white">
                  {data.pricing.engagementHeading}
                </h3>
                <div className="mt-4 space-y-4">
                  {data.pricing.engagements.map((eng) => (
                    <div key={eng.title}>
                      <h4 className="text-sm font-semibold text-white">
                        {eng.title}
                      </h4>
                      <p className="text-sm text-slate-300 mt-0.5">
                        {eng.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm md:text-base text-slate-200">
                {data.pricing.closingLine}
              </p>
              <button
                type="button"
                onClick={scrollToAuditForm}
                className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition ${accentBtnClass}`}
              >
                {data.hero.primaryCtaLabel}
              </button>
            </div>
          </div>
        </section>

        {/* 9. FAQ SECTION */}
        <section className="py-16 md:py-24 px-6 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              {data.faq.heading}
            </h2>

            <div className="mt-10 space-y-3">
              {data.faq.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm md:text-base font-semibold text-white">
                        {idx + 1}. {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-300 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm md:text-base text-slate-300 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. FINAL CTA & ON-PAGE CONTACT FORM */}
        <section
          id="contact-audit-form"
          className="py-16 md:py-24 px-6 bg-[#120824]"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                {data.contact.heading}
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                {data.contact.body}
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                {data.contact.addressLines.map((line) => (
                  <div key={line} className="flex items-start gap-3">
                    <MapPin className={`w-4 h-4 mt-1 shrink-0 ${accentTextClass}`} />
                    <span>{line}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <Mail className={`w-4 h-4 shrink-0 ${accentTextClass}`} />
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="hover:underline"
                  >
                    {data.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className={`w-4 h-4 shrink-0 ${accentTextClass}`} />
                  <span>{data.contact.hoursNote}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                {submitted ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className={`w-10 h-10 mx-auto ${accentTextClass}`} />
                    <h3 className="text-xl font-semibold text-white">
                      Audit request received
                    </h3>
                    <p className="text-sm text-slate-300">
                      {data.contact.replyNote}
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Your name"
                          className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Business name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Company or clinic name"
                          className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Phone or WhatsApp number *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 / +966"
                          className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Website address
                        </label>
                        <input
                          type="url"
                          placeholder="https://"
                          className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          What feels stuck?
                        </label>
                        <select className="w-full rounded-lg border border-white/15 bg-[#120824] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/40">
                          {data.contact.stuckOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {data.contact.includePreferredLanguage && (
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Preferred language
                        </label>
                        <select className="w-full rounded-lg border border-white/15 bg-[#120824] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/40">
                          <option value="English">English</option>
                          <option value="Arabic">Arabic</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Anything else
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share what you sell and what you have tried so far"
                        className="w-full rounded-lg border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-white/40"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        required
                        type="checkbox"
                        className="mt-0.5 rounded border-white/30"
                      />
                      <span>{data.contact.consentText}</span>
                    </label>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition ${accentBtnClass}`}
                      >
                        {data.contact.primaryCtaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-slate-400">
                        {data.contact.replyNote}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer hidePhoneNumbers />
    </div>
  );
}

export default function ClusterHubTemplate({ data }: ClusterHubTemplateProps) {
  return (
    <PillarModalProvider>
      <ClusterHubInner data={data} />
    </PillarModalProvider>
  );
}

