"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CtaLink, Eyebrow, Reveal } from "@/country-page/sections/_shared";
import type { CityServiceShowcase } from "@/types/cityPage";

import webDesignImg from "@/assets/web-design-country-card.jpg";
import ecomImg from "@/assets/ecom-country-card.jpg";
import mobileAppImg from "@/assets/mobile-app-country-card.jpg";
import seoImg from "@/assets/why-choose-bixeltek-for-seo.png";
import googleAdsImg from "@/assets/google-ads-hero.png";
import metaAdsImg from "@/assets/meta-ads-controlpanels.png";
import automationImg from "@/assets/automation-hero.jpg";

type ServiceKey =
  | "web-design"
  | "ecommerce"
  | "mobile-app"
  | "google-ads"
  | "meta-ads"
  | "seo"
  | "cro"
  | "automation";

const PILLAR_HREFS: Record<ServiceKey, string> = {
  "web-design": "/services/web-design",
  ecommerce: "/services/ecommerce-development",
  "mobile-app": "/services/custom-app-development/mobile-app-development",
  "google-ads": "/services/google-ads",
  "meta-ads": "/services/meta-ads",
  seo: "/services/seo-services",
  cro: "/services/conversion-rate-optimization",
  automation: "/services/automation",
};

const COUNTRY_SERVICE_IMAGES: Partial<Record<ServiceKey, StaticImageData>> = {
  "web-design": webDesignImg,
  ecommerce: ecomImg,
  "mobile-app": mobileAppImg,
  seo: seoImg,
  "google-ads": googleAdsImg,
  "meta-ads": metaAdsImg,
  automation: automationImg,
};

const CITY_SERVICE_HREFS: Record<string, Partial<Record<ServiceKey, string>>> = {
  hyderabad: {
    "web-design": "/web-design-services-hyderabad",
    ecommerce: "/india/hyderabad/ecommerce-development",
    "mobile-app": "/india/hyderabad/mobile-app-development",
    "google-ads": "/google-ads-agency-hyderabad",
    "meta-ads": "/india/hyderabad/meta-ads",
    seo: "/seo-agency-hyderabad",
  },
  bangalore: {
    "web-design": "/bangalore/website-design-company",
    ecommerce: "/india/bangalore/ecommerce-development",
    "mobile-app": "/india/bangalore/mobile-app-development",
    "google-ads": "/bangalore/google-ads-management",
    "meta-ads": "/india/bangalore/meta-ads",
    seo: "/bangalore/seo-services",
  },
  riyadh: {
    "web-design": "/saudi-arabia/riyadh/web-design-services",
    "mobile-app": "/saudi-arabia/riyadh/mobile-app-development",
    "google-ads": "/saudi-arabia/riyadh/google-ads-management",
    "meta-ads": "/saudi-arabia/riyadh/meta-ads",
    seo: "/saudi-arabia/riyadh/seo-services",
  },
  dammam: {
    "web-design": "/saudi-arabia/eastern-province/web-design-services",
    "mobile-app": "/saudi-arabia/dammam/mobile-app-development",
    "google-ads": "/saudi-arabia/eastern-province/google-ads-management",
    "meta-ads": "/saudi-arabia/dammam/meta-ads",
    seo: "/saudi-arabia/eastern-province/seo-services",
  },
  "al-khobar": {
    "web-design": "/saudi-arabia/eastern-province/web-design-services",
    "mobile-app": "/saudi-arabia/khobar/mobile-app-development",
    "google-ads": "/saudi-arabia/eastern-province/google-ads-management",
    "meta-ads": "/saudi-arabia/khobar/meta-ads",
    seo: "/saudi-arabia/eastern-province/seo-services",
  },
  jeddah: {
    "mobile-app": "/saudi-arabia/jeddah/mobile-app-development",
    "meta-ads": "/saudi-arabia/jeddah/meta-ads",
  },
  toronto: {
    "web-design": "/toronto/web-design",
    "mobile-app": "/canada/toronto/mobile-app-development",
    "google-ads": "/toronto/google-ads-management",
    "meta-ads": "/canada/toronto/meta-ads",
    seo: "/toronto/seo-services",
  },
  mississauga: {
    "web-design": "/mississauga/web-design",
    "mobile-app": "/canada/mississauga/mobile-app-development",
    "google-ads": "/mississauga/google-ads",
    "meta-ads": "/canada/mississauga/meta-ads",
    seo: "/mississauga/seo-services",
  },
  vancouver: {
    "web-design": "/vancouver/web-design-services",
    "mobile-app": "/canada/vancouver/mobile-app-development",
    "google-ads": "/vancouver/google-ads",
    "meta-ads": "/canada/vancouver/meta-ads",
    seo: "/vancouver/seo-services",
  },
  delhi: {
    ecommerce: "/india/delhi/ecommerce-development",
    "mobile-app": "/india/delhi/mobile-app-development",
    "meta-ads": "/india/delhi/meta-ads",
  },
  mumbai: {
    ecommerce: "/india/mumbai/ecommerce-development",
    "mobile-app": "/india/mumbai/mobile-app-development",
    "meta-ads": "/india/mumbai/meta-ads",
  },
  chennai: {
    ecommerce: "/india/chennai/ecommerce-development",
    "mobile-app": "/india/chennai/mobile-app-development",
    "meta-ads": "/india/chennai/meta-ads",
  },
  pune: {
    ecommerce: "/india/pune/ecommerce-development",
    "mobile-app": "/india/pune/mobile-app-development",
    "meta-ads": "/india/pune/meta-ads",
  },
};

function normalizeServiceKey(cardId: string): ServiceKey | null {
  const id = cardId.toLowerCase();
  if (id.includes("web-design") || id.includes("website")) return "web-design";
  if (id.includes("ecom") || id.includes("online-store")) return "ecommerce";
  if (id.includes("mobile-app") || id === "apps" || id.includes("app-dev")) return "mobile-app";
  if (id.includes("google-ads")) return "google-ads";
  if (id.includes("meta-ads") || id.includes("social-ads")) return "meta-ads";
  if (id.includes("seo")) return "seo";
  if (id.includes("cro") || id.includes("tracking")) return "cro";
  if (id.includes("automation") || id.includes("follow-up") || id.includes("crm")) return "automation";
  return null;
}

function resolveCityServiceHref(citySlug: string, cardId: string, fallbackHref: string): string {
  const key = normalizeServiceKey(cardId);
  if (!key) return fallbackHref;
  const cityOverrides = CITY_SERVICE_HREFS[citySlug.toLowerCase()];
  return cityOverrides?.[key] ?? PILLAR_HREFS[key];
}

interface CityServicesMarqueeProps {
  showcase: CityServiceShowcase;
  citySlug: string;
}

export default function CityServicesMarquee({ showcase, citySlug }: CityServicesMarqueeProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    const speed = 42;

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

  const cards = showcase.cards.map((card) => {
    const key = normalizeServiceKey(card.id);
    return {
      ...card,
      resolvedHref: resolveCityServiceHref(citySlug, card.id, card.href),
      resolvedImage: (key && COUNTRY_SERVICE_IMAGES[key]) || card.image,
    };
  });
  const items = [...cards, ...cards];

  return (
    <section
      id={showcase.id || "services"}
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 font-poppins text-bx-ink lg:py-28"
    >
      <div className="mx-auto w-full px-4 md:px-6 lg:max-w-[90%] lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <Eyebrow>{showcase.eyebrow || "Services we provide"}</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.1] tracking-tight text-bx-ink md:text-5xl lg:text-6xl">
              {showcase.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-1">
            {showcase.description && (
              <p className="text-base leading-relaxed text-bx-muted md:text-lg">
                {showcase.description}
              </p>
            )}
            <div className="mt-6">
              <CtaLink label="View all services" href="/services" source={`city-${citySlug}-services-marquee`} />
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="mt-12 flex w-full overflow-x-auto bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-14"
        aria-label={showcase.heading}
      >
        {items.map((card, idx) => (
          <Link
            key={`${card.id}-${idx}`}
            href={card.resolvedHref}
            aria-hidden={idx >= cards.length ? true : undefined}
            tabIndex={idx >= cards.length ? -1 : undefined}
            className="group relative mr-2 block h-[480px] w-[86vw] shrink-0 overflow-hidden bg-[#080d14] text-white md:h-[520px] md:w-[calc(50vw-0.5rem)] lg:h-[clamp(480px,calc(100svh-14rem),640px)] lg:w-[calc(33.3333vw-0.5rem)]"
          >
            <Image
              src={card.resolvedImage}
              alt={card.imageAlt || card.title}
              fill
              quality={90}
              sizes="(max-width: 768px) 86vw, (max-width: 1024px) 50vw, 34vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#080d14]/95 via-[#080d14]/45 to-[#080d14]/10"
            />

            <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-6 lg:p-7">
              <span className="rounded-sm bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-bx-ink">
                {card.tag || "Service"}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-md bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-bx-primary">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-8">
              <h3 className="max-w-md font-inter text-[26px] font-extrabold uppercase leading-[1.08] tracking-tight text-white md:text-3xl lg:text-[34px]">
                {card.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/85 md:text-base lg:text-[17px]">
                {card.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
