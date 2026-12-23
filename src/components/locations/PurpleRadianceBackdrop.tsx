import React from "react";

/**
 * GPU-friendly dark-purple gradient backdrop with Bixeltek's `#670EF7` / `#8C45FF`
 * volumetric radiance rendered via smooth radial gradients (no heavy CSS blur passes).
 */
export default function PurpleRadianceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      style={{
        backgroundImage: [
          "radial-gradient(60% 55% at 38% 15%, rgba(140, 69, 255, 0.24) 0%, rgba(103, 14, 247, 0.08) 45%, transparent 75%)",
          "radial-gradient(50% 50% at 85% 90%, rgba(140, 69, 255, 0.2) 0%, rgba(103, 14, 247, 0.06) 50%, transparent 75%)",
          "linear-gradient(135deg, #0D051B 0%, #190934 45%, #230D4A 75%, #0B0417 100%)",
        ].join(", "),
      }}
    />
  );
}
