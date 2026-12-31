import type { MetadataRoute } from "next";
import { studies } from "@/content/site";

const BASE = "https://quanter-site.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/competitions", "/live", "/code", "/method"].map((p) => ({ url: `${BASE}${p}` })),
    ...studies.map((s) => ({ url: `${BASE}/research/${s.slug}`, lastModified: s.updated })),
  ];
}
