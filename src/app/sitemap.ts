import type { MetadataRoute } from "next";
import { PUBLISHED_CASE_SLUGS } from "@/content/cases-data";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = [
    "/",
    "/about",
    "/experience",
    "/education",
    "/stack",
    "/skills",
  ] as const;

  return [
    ...staticPaths.map((path) => ({
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified,
    })),
    ...PUBLISHED_CASE_SLUGS.map((slug) => ({
      url: `${site.url}/cases/${slug}`,
      lastModified,
    })),
  ];
}
