"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { CityFaqItem, CityPageData } from "@/types/cityPage";

interface CityFaqSectionProps {
  faq: CityPageData["faq"];
}

export default function CityFaqSection({ faq }: CityFaqSectionProps) {
  // Single open item across both columns (matches WebDesignFAQPreview)
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqs = faq.items;
  const midpoint = Math.ceil(faqs.length / 2);
  const columns: { items: CityFaqItem[]; offset: number }[] = [
    { items: faqs.slice(0, midpoint), offset: 0 },
    { items: faqs.slice(midpoint), offset: midpoint },
  ];

  return (
    <section
      id="faqs"
      className="scroll-mt-24 relative border-b border-neutral-200 bg-[#F8F9FC] py-24 text-[#08080C]"
    >
      <div className="mx-auto w-full px-6 lg:max-w-[90%]">
        {/* Centered Header (matching WebDesignFAQPreview) */}
        <div className="mx-auto mb-16 max-w-6xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#670EF7]/20 bg-[#F3EEFF] px-3.5 py-1.5 font-poppins text-xs font-semibold uppercase tracking-wider text-[#670EF7]">
            {faq.eyebrow}
          </div>
          <h2 className="font-inter text-3xl font-bold leading-[1.06] tracking-tight text-[#08080C] md:text-4xl lg:text-5xl">
            {faq.heading}
          </h2>
        </div>

        {/* Two-part independent accordion columns */}
        <div className="grid grid-cols-1 items-start gap-x-6 gap-y-4 lg:grid-cols-2">
          {columns.map((column, colIdx) => (
            <div key={colIdx} className="space-y-4">
              {column.items.map((item, i) => {
                const index = column.offset + i;
                const isOpen = openIndex === index;
                const contentId = `city-faq-answer-${index}`;
                const headerId = `city-faq-header-${index}`;

                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
                      isOpen ? "border-[#670EF7]/40" : "border-neutral-200"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={headerId}
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => toggleFAQ(index)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-inter text-base font-bold text-[#08080C] transition-colors hover:text-[#670EF7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#670EF7] md:p-6 md:text-lg"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-neutral-500 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#670EF7]" : ""
                          }`}
                        />
                      </button>
                    </h3>

                    {/* Rendered in HTML for SEO & accessibility */}
                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={headerId}
                      className={`px-5 pb-5 transition-all duration-300 md:px-6 md:pb-6 ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      <p className="border-t border-neutral-100 pt-4 font-poppins text-sm leading-relaxed text-neutral-600 md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
