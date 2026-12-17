"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Sparkles, Target } from "lucide-react";
import type { CityPageData } from "@/types/cityPage";
import defaultThinkingImg from "@/assets/about-us-image-2.png";

interface CityThinkingSectionProps {
  thinking: CityPageData["thinking"];
}

export default function CityThinkingSection({
  thinking,
}: CityThinkingSectionProps) {
  const reduceMotion = useReducedMotion();
  const hasMissionVision = Boolean(thinking.mission || thinking.vision);

  return (
    <section className="relative w-full overflow-hidden border-b border-neutral-200 bg-white py-20 text-[#08080C] sm:py-24 lg:py-28">
      <div className="mx-auto w-full px-6 md:px-12 lg:max-w-[90%] lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Dark Mission & Vision Frame OR Visual Team/Strategy Image */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:order-2"
          >
            {hasMissionVision ? (
              <div className="space-y-3 rounded-3xl border border-neutral-900 bg-[#08080C] p-3 shadow-[0_24px_60px_-15px_rgba(8,8,12,0.35)] sm:p-4">
                {thinking.mission && (
                  <article className="group relative rounded-2xl border border-white/10 bg-[#11121A] p-6 transition-all duration-300 hover:border-[#8B5CF6]/55 sm:p-8">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#670EF7]/20 text-violet-300 transition-colors group-hover:bg-[#670EF7] group-hover:text-white">
                        <Target className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-poppins text-xs font-bold uppercase tracking-[0.16em] text-violet-300">
                            {thinking.mission.label}
                          </span>
                          <span className="font-inter text-xs font-bold text-white/25">
                            01
                          </span>
                        </div>
                        <p className="mt-2.5 font-inter text-lg font-bold leading-snug text-white sm:text-xl">
                          {thinking.mission.text}
                        </p>
                      </div>
                    </div>
                  </article>
                )}

                {thinking.vision && (
                  <article className="group relative rounded-2xl border border-white/10 bg-[#11121A] p-6 transition-all duration-300 hover:border-[#8B5CF6]/55 sm:p-8">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#670EF7]/20 text-violet-300 transition-colors group-hover:bg-[#670EF7] group-hover:text-white">
                        <Compass className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-poppins text-xs font-bold uppercase tracking-[0.16em] text-violet-300">
                            {thinking.vision.label}
                          </span>
                          <span className="font-inter text-xs font-bold text-white/25">
                            02
                          </span>
                        </div>
                        <p className="mt-2.5 font-inter text-lg font-bold leading-snug text-white sm:text-xl">
                          {thinking.vision.text}
                        </p>
                      </div>
                    </div>
                  </article>
                )}
              </div>
            ) : (
              <div className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-[#0D051B] shadow-[0_24px_60px_-15px_rgba(13,5,27,0.2)]">
                <div className="relative h-[340px] w-full sm:h-[420px]">
                  <Image
                    src={thinking.image ?? defaultThinkingImg}
                    alt={thinking.heading}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D051B]/80 via-[#0D051B]/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-[#0D051B]/80 px-3.5 py-1.5 font-poppins text-xs font-semibold uppercase tracking-wider text-violet-200">
                      {thinking.eyebrow}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Editorial Story */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#670EF7]/20 bg-[#F3EEFF] px-3.5 py-1.5 font-poppins">
              <Sparkles className="h-3.5 w-3.5 text-[#670EF7]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#670EF7]">
                {thinking.eyebrow}
              </span>
            </div>

            <h2 className="mt-5 font-inter text-3xl font-extrabold leading-[1.06] tracking-tight text-[#08080C] sm:text-4xl lg:text-[44px]">
              {thinking.heading}
            </h2>

            <div className="mt-6 max-w-xl space-y-4 font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg">
              {thinking.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
