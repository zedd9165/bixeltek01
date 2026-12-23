import React from "react";
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import Eyebrow from "./Eyebrow";

export interface BuildTimelineItem {
  duration: string;
  scope: string;
  details: string;
}

export interface BuildInclusionItem {
  title: string;
  description: string;
}

export interface BuildDeliveryAndInclusionsProps {
  timelines: BuildTimelineItem[];
  inclusions: BuildInclusionItem[];
  hostingNote: string;
}

export default function BuildDeliveryAndInclusions({
  timelines,
  inclusions,
  hostingNote,
}: BuildDeliveryAndInclusionsProps) {
  return (
    <section
      id="delivery-and-inclusions"
      className="scroll-mt-32 border-t border-gray-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: How long a build takes */}
          <div className="lg:col-span-5">
            <Eyebrow>DELIVERY TIMELINES</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] sm:text-4xl">
              How Long a Build Takes
            </h2>
            <p className="mt-4 font-poppins text-base leading-relaxed text-gray-600">
              Clear milestone timelines agreed before development starts, depending on platform and complexity.
            </p>

            <div className="mt-8 space-y-4">
              {timelines.map((t) => (
                <div
                  key={t.scope}
                  className="flex items-start gap-4 rounded-2xl border border-gray-200/90 bg-[#FAFAFC] p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1B3BD9]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-inter text-lg font-extrabold text-[#1B3BD9]">
                        {t.duration}
                      </span>
                      <span className="font-inter text-base font-bold text-[#08080C]">
                        — {t.scope}
                      </span>
                    </div>
                    <p className="mt-1 font-poppins text-sm leading-relaxed text-gray-600">
                      {t.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: What every build includes */}
          <div className="lg:col-span-7">
            <Eyebrow>STANDARD DELIVERABLES</Eyebrow>
            <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] sm:text-4xl">
              What Every Build Includes
            </h2>
            <p className="mt-4 font-poppins text-base leading-relaxed text-gray-600">
              Every website and store ships production-ready with full asset ownership and post-launch support.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {inclusions.map((inc) => (
                <div
                  key={inc.title}
                  className="rounded-2xl border border-gray-200/90 bg-[#FAFAFC] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <h3 className="font-inter text-base font-bold text-[#08080C]">
                      {inc.title}
                    </h3>
                  </div>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-gray-600">
                    {inc.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3BD9]"
                aria-hidden="true"
              />
              <p className="font-poppins text-sm leading-relaxed text-gray-700">
                <strong className="font-semibold text-[#08080C]">
                  Hosting &amp; maintenance:
                </strong>{" "}
                {hostingNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

