import React from "react";
import { IoMdCheckmark } from "react-icons/io";

const PricingTable = () => {
  const data = [
    { category: "Ad Spends", plans: ["₹2,00,000 - ₹5,00,000", "₹5,00,000 - ₹8,00,000", "₹8,00,000+"] },
    { category: "Google / YouTube / Meta / Snapchat / Native Platforms", header: true },
    { category: "Creation of campaign & ad groups", plans: [true, true, true] },
    { category: "Keyword research & strategizing", plans: [true, true, true] },
    { category: "Sharing of all tracking codes", plans: [true, true, true] },
    { category: "Ad group & campaign optimization", plans: [true, true, true] },
    { category: "Reports", header: true },
    { 
      category: "Weekly Reports", 
      plans: [
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"]
      ] 
    },
    { 
      category: "Fortnightly Reports", 
      plans: [
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"]
      ] 
    },
    { 
      category: "Monthly Reports", 
      plans: [
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"],
        ["Impressions", "Clicks", "CPC", "CTR", "Conversion Rate", "Cost Per Conversion", "ROAS"]
      ] 
    },
    { category: "Revenue Channel Wise", plans: [true, true, true] },
    { category: "Strategy for Coming Month/Quarter", plans: [true, true, true] },
    { category: "Creative", header: true },
    { category: "Ad Copies", plans: ["2 Videos - 1 Static creative", "3 Videos - 2 Static creatives", "As Per Requirement"] },
    { category: "Static creatives", plans: ["₹2,000 + GST", "₹2,000 + GST", "₹2,000 + GST"] },
    { category: "Videos*", plans: ["₹3,500 + GST", "₹3,500 + GST", "₹3,500 + GST"] },
  ];

  return (
    <section className="w-full py-4 sm:p-4">
      <h2 className="text-2xl sm:text-4xl text-white mb-2">Pricing Plans</h2>
      <p className="text-xs text-neutral-400 mb-3 md:hidden">
        Swipe horizontally to compare Basic, Standard, and Premium tiers.
      </p>
      <div className="w-full overflow-x-auto rounded-xl border border-neutral-800/80">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="bg-transparent text-gray-200 border-b border-gray-700">
              <th className="p-3 text-left">Service</th>
              <th className="p-3 text-center">Basic</th>
              <th className="p-3 text-center">Standard</th>
              <th className="p-3 text-center">Premium</th>
            </tr>
          </thead>
          <tbody>
            {data
              .filter((item) => item.category.trim().length > 0)
              .map((item, index) =>
                item.header ? (
                  <tr key={index} className="text-white font-semibold">
                    <td
                      colSpan={4}
                      className="p-3 text-left bg-white rounded-2xl text-purple-500 font-sofiasanscondensed text-xl sm:text-2xl"
                    >
                      {item.category}
                    </td>
                  </tr>
                ) : (
                  <tr key={index} className="text-white border-b border-gray-700 text-sm sm:text-lg font-sans">
                    <td className="p-3">{item.category}</td>
                    {item.plans ? (
                      item.plans.map((plan, i) => (
                        <td key={i} className="p-3 text-center">
                          <div className="flex items-center justify-center h-full min-h-[50px]">
                            {Array.isArray(plan) ? (
                              <div className="flex flex-col gap-1 text-center">
                                {plan.map((metric, metricIndex) => (
                                  <span key={metricIndex} className="block">
                                    {metric}
                                  </span>
                                ))}
                              </div>
                            ) : plan === true ? (
                              <>
                                <IoMdCheckmark className="text-blue-500 text-xl" aria-hidden="true" />
                                <span className="sr-only">Included</span>
                              </>
                            ) : plan === false || plan === "" || plan === null || plan === undefined ? (
                              <span className="text-neutral-500">
                                <span aria-hidden="true">—</span>
                                <span className="sr-only">Not included</span>
                              </span>
                            ) : (
                              plan
                            )}
                          </div>
                        </td>
                      ))
                    ) : null}
                  </tr>
                )
              )}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs sm:text-sm text-neutral-400">
        * Videos pricing applies per additional edited ad video beyond the deliverables included in your plan; custom on-site shoots or complex productions are scoped separately.
      </p>
    </section>
  );
};

export default PricingTable;
