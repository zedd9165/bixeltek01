"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { usePillarModal } from "@/components/pillar/PillarModalProvider";
import type { CityCta } from "@/types/cityPage";

interface CityActionButtonProps {
  cta: CityCta;
  variant?: "primary-dark" | "primary-light" | "secondary-dark" | "link-dark" | "link-light";
  className?: string;
}

export default function CityActionButton({
  cta,
  variant = "primary-dark",
  className = "",
}: CityActionButtonProps) {
  const { openContactModal } = usePillarModal();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  if (variant === "primary-dark") {
    const inner = (
      <>
        <span>{cta.label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080C] text-white transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
        </span>
      </>
    );
    const base =
      "group inline-flex items-center justify-center gap-3 rounded-full bg-white py-3 pl-6 pr-3 text-sm font-semibold text-[#08080C] transition-all duration-300 hover:shadow-[0_4px_30px_rgba(103,14,247,0.5)] font-poppins cursor-pointer " +
      className;

    if (cta.kind === "modal") {
      return (
        <button type="button" onClick={openContactModal} className={base}>
          {inner}
        </button>
      );
    }
    return (
      <Link
        href={cta.href || "/contact-us"}
        onClick={cta.kind === "scroll" && cta.href ? (e) => handleScroll(e, cta.href!) : undefined}
        className={base}
      >
        {inner}
      </Link>
    );
  }

  if (variant === "primary-light") {
    const inner = (
      <>
        <span>{cta.label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#670EF7] transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
        </span>
      </>
    );
    const base =
      "group inline-flex items-center justify-center gap-3 rounded-full bg-[#08080C] py-3 pl-6 pr-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#670EF7] font-poppins cursor-pointer " +
      className;

    if (cta.kind === "modal") {
      return (
        <button type="button" onClick={openContactModal} className={base}>
          {inner}
        </button>
      );
    }
    return (
      <Link href={cta.href || "/contact-us"} className={base}>
        {inner}
      </Link>
    );
  }

  if (variant === "secondary-dark") {
    const base =
      "group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-neutral-200 transition-colors hover:border-white/40 hover:bg-white/[0.08] hover:text-white font-poppins cursor-pointer " +
      className;
    if (cta.kind === "modal") {
      return (
        <button type="button" onClick={openContactModal} className={base}>
          <span>{cta.label}</span>
          <ArrowDownRight className="h-4 w-4 text-violet-300" />
        </button>
      );
    }
    return (
      <Link
        href={cta.href || "#"}
        onClick={cta.kind === "scroll" && cta.href ? (e) => handleScroll(e, cta.href!) : undefined}
        className={base}
      >
        <span>{cta.label}</span>
        <ArrowDownRight className="h-4 w-4 text-violet-300 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      </Link>
    );
  }

  // link-dark / link-light
  const isDark = variant === "link-dark";
  const linkBase = `group inline-flex items-center gap-2 text-sm font-semibold font-poppins transition-colors cursor-pointer ${
    isDark
      ? "text-violet-300 hover:text-white"
      : "text-[#670EF7] hover:text-[#08080C]"
  } ${className}`;

  if (cta.kind === "modal") {
    return (
      <button type="button" onClick={openContactModal} className={linkBase}>
        <span>{cta.label}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    );
  }
  return (
    <Link href={cta.href || "/contact-us"} className={linkBase}>
      <span>{cta.label}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
