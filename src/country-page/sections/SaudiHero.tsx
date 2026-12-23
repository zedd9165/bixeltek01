"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { HeroData } from "../types";

const HERO_SLIDES = [
  {
    src: "/videos/gas.mp4",
    label: "Oil & Gas Industry",
    eyebrow: "BIXELTEK | OIL & GAS · SAUDI ARABIA",
    h1: "Your next energy buyer is searching. Will they find you or your competitor?",
    lead: "We build Arabic and English websites and B2B portals for Saudi oil and gas suppliers, bring in qualified procurement buyers through search and Google Ads, and automate RFQ follow-up before enquiries go cold.",
  },
  {
    src: "/videos/industry.mp4",
    label: "Steel Industry",
    eyebrow: "BIXELTEK | STEEL INDUSTRY · SAUDI ARABIA",
    h1: "Turn steel and fabrication enquiries into quotable orders faster.",
    lead: "We structure searchable product catalogues and technical spec pages for Saudi steel manufacturers and distributors, capture active B2B demand, and route every quotation request straight to your sales team.",
  },
  {
    src: "/videos/construction.mp4",
    label: "Construction",
    eyebrow: "BIXELTEK | CONSTRUCTION · SAUDI ARABIA",
    h1: "Win more contracting and infrastructure projects across Saudi Arabia.",
    lead: "We build high-trust bilingual websites showcasing your capabilities and past projects, attract project owners and contractors actively searching online, and automate tender and site-visit follow-up.",
  },
  {
    src: "/videos/logistics.mp4",
    label: "Logistics",
    eyebrow: "BIXELTEK | LOGISTICS · SAUDI ARABIA",
    h1: "Capture freight, warehousing, and fleet demand across the Kingdom.",
    lead: "We help Saudi logistics and supply-chain companies convert search traffic into direct quote requests with bilingual service pages, targeted ad campaigns, and instant CRM and WhatsApp lead routing.",
  },
];

const SLIDE_DURATION_MS = 3000;

export default function SaudiHero({ data }: { data: HeroData }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goToSlide = useCallback((index: number) => {
    const nextIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(nextIndex);
    setProgress(0);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    const start = performance.now();
    const interval = setInterval(() => {
      const elapsed = performance.now() - start;
      if (elapsed >= SLIDE_DURATION_MS) {
        clearInterval(interval);
        goToSlide(activeIndex + 1);
      } else {
        setProgress((elapsed / SLIDE_DURATION_MS) * 100);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [activeIndex, goToSlide]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="relative md:pt-0 min-h-screen flex flex-col justify-end text-white overflow-hidden bg-black">
      {HERO_SLIDES.map((video, idx) => (
        <video
          key={video.src}
          ref={(el) => {
            videoRefs.current[idx] = el;
          }}
          src={video.src}
          className={`absolute top-0 left-0 w-full h-full object-cover brightness-[0.85] transition-opacity duration-700 ease-in-out ${
            idx === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          autoPlay={idx === 0}
          loop
          muted
          playsInline
          preload="auto"
        />
      ))}

      {/* Dark scrim for text contrast */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/75 via-black/50 to-black/30 z-10 pointer-events-none" />

      {/* Hero text & CTAs — matches reference structure and updates per active video */}
      <div
        key={activeSlide.src}
        className="relative z-20 px-4 lg:px-12 pb-32 w-full max-w-[90%] mx-auto transition-opacity duration-500 opacity-100 text-left"
      >
        <div className="space-y-2 md:space-y-6 max-w-4xl">
          <div className="space-y-2">
            <h2 className="text-sm sm:text-base font-light tracking-[0.2em] uppercase text-white font-poppins">
              {activeSlide.eyebrow}
            </h2>
            <h1 className="text-3xl sm:text-5xl font-light md:leading-tight text-white font-inter">
              <span className="block">{activeSlide.h1}</span>
            </h1>
          </div>

          <p className="text-md sm:text-lg leading-relaxed text-white/90 max-w-2xl font-poppins">
            {activeSlide.lead}
          </p>

          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <a
              href={data.cta.href}
              className="group inline-flex items-center justify-center gap-3 bg-white text-black font-medium px-8 py-4 hover:bg-white/90 transition-all duration-300 rounded-full"
            >
              {data.cta.label}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
            {data.secondary && (
              <a
                href={data.secondary.href}
                className="inline-flex items-center justify-center gap-3 border-2 border-white text-white font-medium px-8 py-4 hover:bg-white hover:text-black transition-all duration-300 rounded-full"
              >
                {data.secondary.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom 4-slide progress switcher */}
      <div className="relative z-20">
        <div className="max-w-[90%] mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-4 gap-x-8">
            {HERO_SLIDES.map((video, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={video.src}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Play ${video.label} video`}
                  className="relative group text-left md:py-6 px-4 transition-all duration-300 cursor-pointer"
                >
                  <div className="absolute bottom-20 left-0 w-[80%] h-0.5 bg-white/15">
                    <div
                      className={`h-full bg-white transition-all ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        width: isActive ? `${progress}%` : "0%",
                        transition: "width 0.05s linear, opacity 0.3s",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
