import React from "react";
import { ArrowRight, CheckCircle2, Lock, ShieldAlert, Workflow } from "lucide-react";
import Eyebrow from "./Eyebrow";

export interface ExampleWorkflowItem {
  tag: string;
  title: string;
  before: string;
  after: string;
  outcome: string;
}

export interface AutomateReliabilityItem {
  title: string;
  description: string;
}

export interface AutomateExampleWorkflowsProps {
  workflows: ExampleWorkflowItem[];
  reliability: AutomateReliabilityItem[];
}

export default function AutomateExampleWorkflows({
  workflows,
  reliability,
}: AutomateExampleWorkflowsProps) {
  return (
    <section
      id="example-workflows"
      className="scroll-mt-32 border-t border-gray-200 bg-[#FAFAFC] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:max-w-[90%] lg:px-8">
        <div className="max-w-3xl">
          <Eyebrow>EXAMPLE WORKFLOWS</Eyebrow>
          <h2 className="mt-4 font-inter text-3xl font-bold leading-[1.15] tracking-tight text-[#08080C] md:text-4xl lg:text-5xl">
            Example Workflows: Before &amp; After Automation
          </h2>
          <p className="mt-4 font-poppins text-base leading-relaxed text-gray-600 md:text-lg">
            Real workflows we run—including our own internal SalesGrid CRM stack—showing how connecting systems removes manual copying and speeds up replies.
          </p>
        </div>

        {/* 3 Before/After Workflow Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {workflows.map((wf) => (
            <article
              key={wf.title}
              className="flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B3BD9] font-poppins">
                    <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                    {wf.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-inter text-xl font-bold leading-snug text-[#08080C]">
                  {wf.title}
                </h3>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-3.5">
                    <p className="font-poppins text-[11px] font-bold uppercase tracking-wider text-rose-700">
                      Before
                    </p>
                    <p className="mt-1 font-poppins text-sm leading-relaxed text-gray-700">
                      {wf.before}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5">
                    <p className="font-poppins text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      After
                    </p>
                    <p className="mt-1 font-poppins text-sm leading-relaxed text-gray-700">
                      {wf.after}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 font-poppins text-xs font-semibold text-[#1B3BD9]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{wf.outcome}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Data Access, Security, Failure Handling & Pricing */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {reliability.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200/90 bg-white p-6"
            >
              <div className="flex items-center gap-2.5">
                {idx === 0 ? (
                  <Lock className="h-5 w-5 shrink-0 text-[#1B3BD9]" aria-hidden="true" />
                ) : idx === 1 ? (
                  <ShieldAlert className="h-5 w-5 shrink-0 text-[#1B3BD9]" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#1B3BD9]" aria-hidden="true" />
                )}
                <h3 className="font-inter text-base font-bold text-[#08080C]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 font-poppins text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
