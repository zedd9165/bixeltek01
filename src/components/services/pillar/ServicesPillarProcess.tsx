'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Search, Compass, Target, LineChart, Sparkles } from 'lucide-react';

const steps = [
  {
    step: '01',
    badge: 'Phase 1 • Build',
    title: 'Websites, Stores & Apps Built to Convert',
    description:
      'We design and engineer fast websites, ecommerce storefronts, and custom apps so every visitor understands your offer and can take action immediately.',
    icon: Compass,
    points: ['Custom UI & Mobile-First UX', 'High-Speed Next.js / WordPress / Shopify', 'Clear Enquiry & Checkout Paths'],
  },
  {
    step: '02',
    badge: 'Phase 2 • Advertise',
    title: 'High-Intent Search & Paid Social Acquisition',
    description:
      'We launch Google Ads, Meta Ads, and technical/local SEO to bring qualified buyers directly to the pages and products built to convert them.',
    icon: Target,
    points: ['Google Search & Performance Max', 'Meta Ads & Creative Testing', 'Technical & Local SEO Authority'],
  },
  {
    step: '03',
    badge: 'Phase 3 • Convert',
    title: 'Landing Page Clarity & Conversion Optimization',
    description:
      'We audit where visitors drop off across mobile, desktop, and checkout, refining messaging, forms, and speed so more clicks become real enquiries.',
    icon: Search,
    points: ['Funnel & Drop-Off Diagnostics', 'Landing Page & Checkout CRO', 'Clean Event & Call Tracking'],
  },
  {
    step: '04',
    badge: 'Phase 4 • Capture',
    title: 'CRM Automation, WhatsApp & Attribution',
    description:
      'Every form, phone call, and WhatsApp message flows into your CRM with automated follow-up and closed-loop reporting tied to real revenue.',
    icon: LineChart,
    points: ['CRM & WhatsApp Workflows', 'GA4 & Server-Side CAPI', 'Closed-Loop Revenue Reporting'],
  },
];

const Reveal = ({ children, className = '', right }: { children: React.ReactNode; className?: string; right: boolean }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
        seen ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 translate-y-6 ${right ? 'md:translate-x-10' : 'md:-translate-x-10'}`
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const ServicesPillarProcess = () => {
  return (
    <section className="relative py-20 md:py-28 bg-[#f6f4ff] dark:bg-slate-950 font-['Poppins',sans-serif] overflow-hidden border-t border-slate-200/60 dark:border-white/5">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-300/30 dark:bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 border border-purple-200 dark:border-white/15 text-purple-700 dark:text-purple-300 text-xs font-semibold tracking-wide uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            How Our Services Connect
          </div>
          <h2 className="font-['Inter',sans-serif] text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            From first click to <span className="text-purple-600 dark:text-purple-400">captured customer</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Four connected stages ensure your website, campaigns, analytics, and CRM work as one system.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-purple-200 via-purple-400 to-indigo-200 dark:from-white/5 dark:via-purple-500/40 dark:to-white/5" />

          <div className="space-y-10 md:space-y-16">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isRight = idx % 2 === 1;

              return (
                <Reveal key={s.step} right={isRight} className="relative grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white font-['Inter',sans-serif] text-sm font-extrabold items-center justify-center shadow-lg shadow-purple-500/30 ring-8 ring-[#f6f4ff] dark:ring-slate-950 z-10">
                    {s.step}
                  </div>

                  <div className={isRight ? 'md:col-start-2 md:pl-8' : 'md:col-start-1 md:pr-8'}>
                    <div className="group bg-white dark:bg-white/[0.03] border border-purple-100/80 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300">
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 text-xs font-semibold">
                          <span className="md:hidden font-extrabold">{s.step} •</span>
                          {s.badge}
                        </span>
                        <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-white/10 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="font-['Inter',sans-serif] text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {s.description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2">
                        {s.points.map((pt) => (
                          <li
                            key={pt}
                            className="text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300"
                          >
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
