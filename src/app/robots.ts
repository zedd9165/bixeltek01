import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isPreview =
    (process.env.VERCEL_ENV === "preview" ||
      process.env.VERCEL_URL?.includes("vercel.app")) &&
    process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "true";

  if (isPreview) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/temp/",
        "/preview/",
        "/temp2/",
        "/hyd-2",
        "/riyadh-2",
        "/sisco/",
      ],
    },
    sitemap: "https://bixeltek.com/sitemap.xml",
  };
}
