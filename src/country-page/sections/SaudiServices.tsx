"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Megaphone,
  MousePointerClick,
  Search,
  ShoppingBag,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { CtaLink, Eyebrow, Reveal } from "./_shared";

interface ServiceCardItem {
  title: string;
  category: string;
  description: string;
  href: string;
  Icon: LucideIcon;
}

const SERVICES: ServiceCardItem[] = [
  {
    title: "Web Design & Development",
    category: "Build",
    description: "Fast, conversion-focused websites built to turn visitors into enquiries.",
    href: "/services/web-design",
    Icon: Globe,
  },
  {
    title: "Ecommerce Development",
    category: "Build",
    description: "Online stores engineered for mada, Apple Pay, shipping, and local checkout.",
    href: "/services/ecommerce-development",
    Icon: ShoppingBag,
  },
  {
    title: "Mobile App Development",
    category: "Build",
    description: "Custom Android and iOS apps built with Flutter, React Native, or native.",
    href: "/services/mobile-app-development",
    Icon: Smartphone,
  },
  {
    title: "SEO Services",
    category: "Grow",
    description: "Search visibility across Google and AI answers that compounds over time.",
    href: "/services/seo-services",
    Icon: Search,
  },
  {
    title: "Google Ads Management",
    category: "Grow",
    description: "High-intent search and shopping campaigns measured on real leads.",
    href: "/services/google-ads",
    Icon: MousePointerClick,
  },
  {
    title: "Meta Ads Management",
    category: "Grow",
    description: "Instagram and Facebook campaigns built for enquiries and online sales.",
    href: "/services/meta-ads",
    Icon: Megaphone,
  },
  {
    title: "Automation",
    category: "Automate",
    description: "CRM, WhatsApp, and AI workflow automation so enquiries never go cold.",
    href: "/services/automation",
    Icon: Workflow,
  },
];

export default function SaudiServices() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="services" className="scroll-mt-24 bg-white px-6 py-16 font-poppins text-bx-ink lg:py-20">
      <div className="mx-auto w-full lg:max-w-[90%]">
        {/* Header — centered structure matching reference */}
        <Reveal className="mx-auto mb-10 flex flex-col items-center space-y-5 text-center md:w-[85%] lg:mb-16">
          <Eyebrow>Services we provide</Eyebrow>
          <h2 className="font-inter text-3xl font-semibold leading-[120%] tracking-tight text-bx-ink sm:px-8 md:text-5xl">
            Comprehensive solutions for digital growth.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-bx-muted md:text-lg">
            Every service connects into one system—explore what you need now, and scale cleanly as your business grows.
          </p>
          <div className="pt-1">
            <CtaLink label="View all services" href="/services" source="country-services-marquee" />
          </div>
        </Reveal>

        {/* Desktop: expanding horizontal accordion cards */}
        <div className="hidden h-[440px] gap-3 lg:flex 2xl:h-[500px]">
          {SERVICES.map((s, idx) => {
            const isActive = idx === activeIndex;
            const { Icon } = s;
            return (
              <div
                key={s.href}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative cursor-pointer overflow-hidden rounded-3xl transition-all duration-700 ease-in-out ${
                  isActive ? "flex-[3.2]" : "flex-1"
                }`}
              >
                {/* Bixeltek purple gradient background */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-[#670EF7] via-[#5808D8] to-[#0e0b1f]"
                />

                {/* Subtle dot pattern */}
                <div className="pointer-events-none absolute inset-0 opacity-10">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id={`saudi-svc-pattern-${idx}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="20" cy="20" r="1" fill="white" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#saudi-svc-pattern-${idx})`} />
                  </svg>
                </div>

                {/* Decorative watermark icon */}
                <Icon
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-5 text-white/[0.08] transition-all duration-500 ${
                    isActive ? "h-36 w-36 scale-100" : "h-20 w-20 scale-95"
                  }`}
                  strokeWidth={1.25}
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-4 xl:p-6">
                  {/* Foreground icon badge */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3
                      className={`font-inter font-bold text-white transition-all duration-500 ${
                        isActive ? "mb-3 text-2xl 2xl:text-3xl" : "mb-2 text-lg 2xl:text-xl"
                      }`}
                    >
                      {s.title}
                    </h3>

                    <div
                      className={`transition-all duration-500 ${
                        isActive
                          ? "h-auto translate-y-0 opacity-100"
                          : "pointer-events-none h-0 translate-y-4 overflow-hidden opacity-0"
                      }`}
                    >
                      <p className="mb-6 max-w-md font-poppins text-base leading-relaxed text-white/90">
                        {s.description}
                      </p>
                      <Link
                        href={s.href}
                        className="group inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-purple-200"
                      >
                        Discover More
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: horizontal scrollable cards */}
        <div className="flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {SERVICES.map((s) => {
            const { Icon } = s;
            return (
              <div
                key={s.href}
                className="relative h-72 min-w-[300px] shrink-0 overflow-hidden rounded-2xl"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-[#670EF7] via-[#5808D8] to-[#0e0b1f]"
                />
                <Icon
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 h-24 w-24 text-white/[0.08]"
                  strokeWidth={1.25}
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-inter text-2xl font-bold text-white">{s.title}</h3>
                    <p className="mb-4 text-sm text-white/90">{s.description}</p>
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white"
                    >
                      Discover More
                      <ArrowRight className="h-4 w-4 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
