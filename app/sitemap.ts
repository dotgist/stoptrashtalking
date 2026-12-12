import type { MetadataRoute } from "next";
import { getPagePath, languageAlternates, siteUrl } from "@/lib/i18n";
import { locales } from "@/lib/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of ["home", "server"] as const) {
    for (const locale of locales) {
      const path = getPagePath(locale, page);
      const languages = Object.fromEntries(
        Object.entries(languageAlternates(page)).map(([lang, value]) => [
          lang,
          `${siteUrl}${value}`,
        ]),
      );

      entries.push({
        url: `${siteUrl}${path}`,
        lastModified: new Date("2026-12-12"),
        changeFrequency: page === "home" ? "monthly" : "yearly",
        priority: page === "home" ? 1 : 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}
