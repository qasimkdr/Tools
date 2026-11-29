import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    // Both files are identical; sitemap-v2.xml is a fresh URL for Search Console (scripts/publish-sitemap-copy.mjs).
    sitemap: [abs("/sitemap.xml"), abs("/sitemap-v2.xml")],
  };
}
