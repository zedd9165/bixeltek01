"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePillarModal } from "@/components/pillar/PillarModalProvider";
import type { CityCta, CityPageData } from "@/types/cityPage";

const HERO_VIDEOS = [
  { src: "/videos/gas.mp4", label: "Energy & Gas" },
  { src: "/videos/industry.mp4", label: "Saudi Industry" },
  { src: "/videos/construction.mp4", label: "Construction" },
  { src: "/videos/logistics.mp4", label: "Logistics" },
];

const SLIDE_DURATION_MS = 3000;

interface SaudiCityHeroProps {
  hero: CityPageData["hero"];
}

function HeroCta({
  cta,
  variant,
  onOpenModal,
}: {
  cta: CityCta;
  variant: "primary" | "secondary";
  onOpenModal: () => void;
}) {
  const className =
    variant === "primary"
      ? "group inline-flex items-center justify-center gap-3 bg-white text-black font-medium px-8 py-4 hover:bg-white/90 transition-all duration-300 rounded-full cursor-pointer"
      : "inline-flex items-center justify-center gap-3 border-2 border-white text-white font-medium px-8 py-4 hover:bg-white hover:text-black transition-all duration-300 rounded-full cursor-pointer";

  const content = (
    <>
      {cta.label}
      {variant === "primary" && (
        <ArrowRight
          className="w-5 h-5 group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (cta.kind === "modal") {
    return (
      <button type="button" onClick={onOpenModal} className={className}>
        {content}
      </button>
    );
  }

  if (cta.kind === "scroll") {
    const href = cta.href || "#";
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.getElementById(href.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    return (
      <a href={href} onClick={handleScroll} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={cta.href || "/contact-us"} className={className}>
      {content}
    </Link>
  );
}

export default function SaudiCityHero({ hero }: SaudiCityHeroProps) {
  const { openContactModal } = usePillarModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goToSlide = useCallback((index: number) => {
    const nextIndex = (index + HERO_VIDEOS.length) % HERO_VIDEOS.length;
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

  const slides =
    hero.slides && hero.slides.length === HERO_VIDEOS.length
      ? hero.slides
      : HERO_VIDEOS.map(() => ({
          eyebrow: hero.eyebrow,
          h1: hero.h1,
          body: hero.body,
        }));

  const activeSlide = slides[activeIndex];

  return (
    <section className="relative md:pt-0 min-h-screen flex flex-col justify-end text-white overflow-hidden bg-black">
      {HERO_VIDEOS.map((video, idx) => (
        <video
          key={video.src}
          ref={(el) => {
            videoRefs.current[idx] = el;
          }}
          src={video.src}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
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
      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10 pointer-events-none" />

      {/* Hero text & CTAs — matches SaudiHero reference structure and updates per active video */}
      <div
        key={`${activeIndex}-${activeSlide.eyebrow}`}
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
            {activeSlide.body}
          </p>

          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <HeroCta
              cta={hero.primaryCta}
              variant="primary"
              onOpenModal={openContactModal}
            />
            {hero.secondaryCta && (
              <HeroCta
                cta={hero.secondaryCta}
                variant="secondary"
                onOpenModal={openContactModal}
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom 3-slide progress switcher */}
      <div className="relative z-20">
        <div className="max-w-[90%] mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-4 gap-x-8">
            {HERO_VIDEOS.map((video, idx) => {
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
