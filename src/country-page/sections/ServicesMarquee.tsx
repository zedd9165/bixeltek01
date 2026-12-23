"use client";
// sections/ServicesMarquee.tsx
// Scrollable, auto-scrolling single-row marquee of Bixeltek's services.
// Supports both continuous smooth auto-scroll (pauses on hover/touch) and
// manual horizontal scrolling, with each card linking to its /services/* page.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CtaLink, Eyebrow, Reveal } from "./_shared";

import webDesignImg from "@/assets/web-design-country-card.jpg";
import ecomImg from "@/assets/ecom-country-card.jpg";
import mobileAppImg from "@/assets/mobile-app-country-card.jpg";
import seoImg from "@/assets/why-choose-bixeltek-for-seo.png";
import googleAdsImg from "@/assets/google-ads-hero.png";
import metaAdsImg from "@/assets/meta-ads-controlpanels.png";
import automationImg from "@/assets/automation-hero.jpg";

interface ServiceCardItem {
  title: string;
  category: string;
  description: string;
  href: string;
  image: StaticImageData;
}

const SERVICES: ServiceCardItem[] = [
  {
    title: "Web Design & Development",
    category: "Build",
    description: "Fast, conversion-focused websites built to turn visitors into enquiries.",
    href: "/services/web-design",
    image: webDesignImg,
  },
  {
    title: "Ecommerce Development",
    category: "Build",
    description: "Online stores engineered for UPI, COD controls, shipping, and GST.",
    href: "/services/ecommerce-development",
    image: ecomImg,
  },
  {
    title: "Mobile App Development",
    category: "Build",
    description: "Custom Android and iOS apps built with Flutter, React Native, or native.",
    href: "/services/mobile-app-development",
    image: mobileAppImg,
  },
  {
    title: "SEO Services",
    category: "Grow",
    description: "Search visibility across Google and AI answers that compounds over time.",
    href: "/services/seo-services",
    image: seoImg,
  },
  {
    title: "Google Ads Management",
    category: "Grow",
    description: "High-intent search and shopping campaigns measured on real leads.",
    href: "/services/google-ads",
    image: googleAdsImg,
  },
  {
    title: "Meta Ads Management",
    category: "Grow",
    description: "Instagram and Facebook campaigns built for enquiries and online sales.",
    href: "/services/meta-ads",
    image: metaAdsImg,
  },
  {
    title: "Automation",
    category: "Automate",
    description: "CRM, WhatsApp, and AI workflow automation so enquiries never go cold.",
    href: "/services/automation",
    image: automationImg,
  },
];

export default function ServicesMarquee() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    const speed = 42; // px per second

    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && el) {
        el.scrollLeft += speed * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const items = [...SERVICES, ...SERVICES];

  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-white py-20 font-poppins text-bx-ink lg:py-28">
      <div className="mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <Eyebrow>Services we provide</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
              Comprehensive solutions for digital growth.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-1">
            <p className="text-base leading-relaxed text-bx-muted md:text-lg">
              Every service connects into one system—explore what you need now, and scale cleanly as your business grows.
            </p>
            <div className="mt-6">
              <CtaLink label="View all services" href="/services" source="country-services-marquee" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Single-row scrollable + auto-scrolling marquee: 3 full-image cards per view on desktop */}
      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="mt-12 flex w-full overflow-x-auto bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-14"
        aria-label="Services we provide"
      >
        {items.map((s, idx) => (
          <Link
            key={`${s.href}-${idx}`}
            href={s.href}
            aria-hidden={idx >= SERVICES.length ? true : undefined}
            tabIndex={idx >= SERVICES.length ? -1 : undefined}
            className="group relative mr-2 block h-[480px] w-[86vw] shrink-0 overflow-hidden bg-[#080d14] text-white md:h-[520px] md:w-[calc(50vw-0.5rem)] lg:h-[clamp(480px,calc(100svh-14rem),640px)] lg:w-[calc(33.3333vw-0.5rem)]"
          >
            {/* Full-bleed background image */}
            <Image
              src={s.image}
              alt={s.title}
              fill
              quality={90}
              sizes="(max-width: 768px) 86vw, (max-width: 1024px) 50vw, 34vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Readability overlay: light at top, deeper behind the copy at the bottom */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#080d14]/95 via-[#080d14]/45 to-[#080d14]/10"
            />

            {/* Top row: category + arrow */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-6 lg:p-7">
              <span className="rounded-sm bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-bx-ink">
                {s.category}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-md bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-bx-primary">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Bottom copy */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-8">
              <h3 className="max-w-md font-inter text-[26px] font-extrabold uppercase leading-[1.08] tracking-tight text-white md:text-3xl lg:text-[34px]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85 md:text-base lg:text-[17px]">
                {s.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
