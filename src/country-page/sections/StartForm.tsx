"use client";
// sections/StartForm.tsx
// Final CTA (#start, the hero button scrolls here). Uses the shared ContactFromNew
// form from the services section alongside the country-specific intro and returns list.

import type { FinalCtaData } from "../types";
import { Copy, Eyebrow, Reveal } from "./_shared";
import ContactFromNew from "@/components/ContactFormNew";

export default function StartForm({ data }: { data: FinalCtaData; country?: string }) {
  return (
    <section id="start" className="relative scroll-mt-24 overflow-hidden bg-[#08080C] py-20 font-poppins text-white lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(139,69,255,0.3),transparent_55%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B45FF] to-transparent" />

      <div className="relative mx-auto grid w-full items-start gap-12 px-4 md:px-6 lg:max-w-[90%] lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-6">
          <Eyebrow dark>{data.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-inter text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">{data.h2}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"><Copy text={data.body} /></p>

          <ol className="mt-8 space-y-3">
            {data.returns.map((r, i) => (
              <li key={r} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-bx-primary to-fuchsia-500 font-inter font-bold">{i + 1}</span>
                <span className="text-[15px] font-medium text-white/85">{r}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 rounded-2xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-md md:p-8 shadow-2xl">
          <ContactFromNew />
        </Reveal>
      </div>
    </section>
  );
}
