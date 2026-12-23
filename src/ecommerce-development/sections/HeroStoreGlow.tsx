"use client";
// sections/HeroStoreGlow.tsx
// Centered editorial hero with an interactive fanned deck of e-commerce project
// cards, floating speech-bubble tags, and Framer Motion spring animations.

import { useState } from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { HeroData, SeoMeta } from "../types";
import { BookButton, Highlight, PlaceholderTag, cx, type OnBook } from "./_shared";

// 7 e-commerce project screenshots from src/assets/ecom-projects
import urbanStreetwearImg from "@/assets/ecom-projects/Urban Streetwear Neon Editorial.png";
import minimalistAudioImg from "@/assets/ecom-projects/Minimalist Audio Headphones Hero Shot.png";
import bloomPetalImg from "@/assets/ecom-projects/Bloom & Petal Floral Shop Banner.png";
import luxeSkincareImg from "@/assets/ecom-projects/LuxeSkin Naturally_ Premium Skincare Glow.png";
import artisanCoffeeImg from "@/assets/ecom-projects/Artisan Coffee Subscription Showcase.png";
import modernHomeImg from "@/assets/ecom-projects/Modern Living Made Easy.png";
import activewearCoImg from "@/assets/ecom-projects/Activewear Co. Move Better Campaign.png";

type ProjectCard = {
  id: string;
  title: string;
  category: string;
  image: StaticImageData;
  rotate: number;
  yOffset: number;
  zIndex: number;
  hideOnMobile?: boolean;
};

const ECOM_PROJECTS: ProjectCard[] = [
  {
    id: "p1",
    title: "Urban Streetwear",
    category: "Shopify Plus",
    image: urbanStreetwearImg,
    rotate: -9,
    yOffset: 16,
    zIndex: 10,
    hideOnMobile: true, // keeps mobile clean with a 5-card fan
  },
  {
    id: "p2",
    title: "Minimalist Audio",
    category: "Headless Commerce",
    image: minimalistAudioImg,
    rotate: -5,
    yOffset: 4,
    zIndex: 12,
  },
  {
    id: "p3",
    title: "Bloom & Petal",
    category: "D2C Florist",
    image: bloomPetalImg,
    rotate: -2,
    yOffset: 10,
    zIndex: 14,
  },
  {
    id: "p4",
    title: "Luxe Skincare",
    category: "Custom Storefront",
    image: luxeSkincareImg,
    rotate: 1,
    yOffset: 0,
    zIndex: 18,
  },
  {
    id: "p5",
    title: "Artisan Coffee",
    category: "Subscription Store",
    image: artisanCoffeeImg,
    rotate: 4,
    yOffset: 6,
    zIndex: 15,
  },
  {
    id: "p6",
    title: "Modern Home",
    category: "WooCommerce",
    image: modernHomeImg,
    rotate: 7,
    yOffset: 12,
    zIndex: 13,
  },
  {
    id: "p7",
    title: "Activewear Co.",
    category: "Shopify",
    image: activewearCoImg,
    rotate: 10,
    yOffset: 4,
    zIndex: 11,
    hideOnMobile: true,
  },
];

/* ───────── floating speech-bubble pill ───────── */
function FloatingTag({
  label,
  className,
  tailAlign = "left",
  delay = 0,
}: {
  label: string;
  className?: string;
  tailAlign?: "left" | "right";
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cx("pointer-events-none absolute z-30 select-none", className)}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay }}
        className="relative rounded-full px-3.5 py-1.5 font-poppins text-[11px] font-semibold tracking-tight text-white shadow-lg sm:px-4 sm:py-2 sm:text-xs"
      >
        {label}
        {/* speech bubble pointer */}
        <span
          aria-hidden
          className={cx(
            "absolute -bottom-1 h-2.5 w-2.5 rotate-45 bg-inherit",
            tailAlign === "left" ? "left-5" : "right-5"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

export default function HeroStoreGlow({
  data,
  breadcrumb,
  onBook,
}: {
  data: HeroData;
  breadcrumb: SeoMeta["breadcrumb"];
  onBook: OnBook;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative isolate overflow-hidden bg-[#F7F8FA] font-poppins text-[#141417]">
      {/* subtle studio light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(255,255,255,0.95),transparent_75%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-20 pt-28 text-center sm:px-6 md:pb-24 md:pt-36">

        {/* ───── centered headline ───── */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl font-inter text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#111115] sm:text-5xl md:text-6xl lg:text-[4.15rem]"
        >
          <Highlight text={data.h1} highlight={data.highlight} />
        </motion.h1>

        {/* ───── fanned e-com project deck ───── */}
        <div className="relative my-10 w-full max-w-5xl py-8 sm:my-12 md:my-14">
        
          {/* cards row */}
          <div className="flex items-center justify-center px-2">
            {ECOM_PROJECTS.map((project, idx) => {
              const isHovered = hoveredId === project.id;
              const isAnyHovered = hoveredId !== null;

              return (
                <motion.div
                  key={project.id}
                  initial={{
                    opacity: 0,
                    y: 48,
                    scale: 0.82,
                    rotate: 0,
                  }}
                  animate={{
                    opacity: isAnyHovered && !isHovered ? 0.88 : 1,
                    y: isHovered ? project.yOffset - 22 : project.yOffset,
                    scale: isHovered ? 1.1 : 1,
                    rotate: isHovered ? 0 : project.rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    delay: isAnyHovered ? 0 : 0.12 + idx * 0.055,
                  }}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  onTap={() => setHoveredId(isHovered ? null : project.id)}
                  style={{ zIndex: isHovered ? 40 : project.zIndex }}
                  className={cx(
                    "group relative shrink-0 cursor-pointer overflow-hidden rounded-[20px] border border-white/80 bg-white shadow-[0_20px_45px_-18px_rgba(15,23,42,0.28)] sm:rounded-[24px]",
                    // responsive card sizing
                    "h-[116px] w-[104px] sm:h-[164px] sm:w-[152px] md:h-[188px] md:w-[176px] lg:h-[212px] lg:w-[200px]",
                    // tight overlap for the fanned deck look
                    idx !== 0 && "-ml-7 sm:-ml-9 md:-ml-8 lg:-ml-7",
                    // hide outer 2 cards on small phones so the 5-card fan never overflows
                    project.hideOnMobile && "hidden sm:block"
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 120px, (max-width: 1024px) 180px, 210px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={idx >= 2 && idx <= 4}
                  />

                  {/* hover caption overlay */}
                  <div
                    className={cx(
                      "absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/35 to-transparent p-2.5 text-left transition-opacity duration-300 sm:p-3.5",
                      isHovered ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <span className="text-[9px] font-medium uppercase tracking-wider text-white/75 sm:text-[10px]">
                      {project.category}
                    </span>
                    <span className="flex items-center justify-between font-inter text-[11px] font-bold text-white sm:text-xs">
                      {project.title}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ───── subtitle ───── */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="max-w-3xl text-sm leading-relaxed text-neutral-500 sm:text-base"
        >
          {data.body[0]}
        </motion.p>

        {/* ───── CTAs ───── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <BookButton
            label={data.cta.label}
            source={data.cta.source}
            onBook={onBook}
            variant="primary"
          />
        </motion.div>

        {/* ───── subtle trust line ───── */}
        {data.trustLine && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex items-center justify-center gap-2 text-xs text-neutral-400 sm:text-sm"
          >
            <BadgeCheck className="h-4 w-4 text-bx-primary" aria-hidden />
            {data.trustLine}
          </motion.p>
        )}
      </div>
    </section>
  );
}