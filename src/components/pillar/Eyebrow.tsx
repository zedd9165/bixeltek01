import React from "react";

/** Small section label: a square marker + text. Text is rendered exactly as passed in. */
export default function Eyebrow({
  children,
  dark = false,
  accentTone = "violet",
}: {
  children: React.ReactNode;
  dark?: boolean;
  accentTone?: "violet" | "indigo" | "green";
}) {
  const isGreen = accentTone === "green";
  const textClass = dark
    ? isGreen
      ? "text-green-400"
      : "text-violet-300"
    : isGreen
      ? "text-green-700"
      : "text-[#670EF7]";
  const dotClass = dark
    ? isGreen
      ? "bg-green-400"
      : "bg-violet-300"
    : isGreen
      ? "bg-green-700"
      : "bg-[#670EF7]";

  return (
    <div
      className={`inline-flex items-center gap-2.5 text-[13px] font-semibold font-poppins ${textClass}`}
    >
      <span className={`h-2 w-2 rotate-45 ${dotClass}`} />
      {children}
    </div>
  );
}
