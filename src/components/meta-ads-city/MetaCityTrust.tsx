import React from "react";
import type { MetaAdsCityPageData } from "@/data/meta-ads-city/types";
import { CONTAINER, Eyebrow, Icon, PlaceholderFlag } from "./primitives";

/**
 * Trust factors – stat rail + 4 commitments.
 * Sits directly under the client-logo strip.
 */
export default function MetaCityTrust({ data }: { data: MetaAdsCityPageData["trust"] }) {
  return (
    <section id="trust" className="relative border-t border-gray-200 bg-white py-16 text-[#08080C] md:py-20">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-5 font-inter text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-4xl md:text-5xl lg:text-[54px]">
            {data.title}
          </h2>
        </div>

        {/* stat rail */}
        <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 lg:grid-cols-4">
          {data.stats.map((s, i) => (
            <div
              key={s.label}
              className={`relative p-6 md:p-8 ${i % 2 === 1 ? "border-l" : ""} ${
                i >= 2 ? "border-t lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l" : "lg:border-l-0"} border-gray-200`}
            >
              <PlaceholderFlag show={s.isPlaceholder} />
              <dd className="bg-gradient-to-br from-[#08080C] to-blue-700 bg-clip-text font-inter text-4xl font-bold tracking-tight text-transparent md:text-5xl">
                {s.value}
              </dd>
              <dt className="mt-2 font-poppins text-sm leading-snug text-gray-600">{s.label}</dt>
            </div>
          ))}
        </dl>

        {/* commitments */}
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.factors.map((f) => (
            <div key={f.title} className="group flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                {f.icon && <Icon name={f.icon} className="h-5 w-5" />}
              </span>
              <div>
                <h3 className="font-inter text-base font-semibold leading-snug">{f.title}</h3>
                <p className="mt-1.5 font-poppins text-sm leading-relaxed text-gray-600">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
