import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    host: "https://codewithayaan.vercel.app",
    sitemap: "https://codewithayaan.vercel.app/sitemap.xml",
  };
}
