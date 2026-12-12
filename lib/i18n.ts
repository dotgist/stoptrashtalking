import type { Metadata } from "next";
import type { Dictionary, Locale, PageKind } from "./types";
import { locales } from "./types";
import en from "./locales/en";
import tr from "./locales/tr";
import de from "./locales/de";
import pt from "./locales/pt";
import fr from "./locales/fr";
import ar from "./locales/ar";
import ru from "./locales/ru";

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  tr,
  de,
  pt,
  fr,
  ar,
  ru,
};

export const siteUrl = "https://stoptrashtalking.org";
export const defaultLocale: Locale = "en";
export const githubUrl = "https://github.com/dotgist/stoptrashtalking";
export const githubProfileUrl = "https://github.com/dotgist";
export const ogImageUrl = `${siteUrl}/og-image.png`;

const ogLocales: Record<Locale, string> = {
  en: "en_US",
  tr: "tr_TR",
  de: "de_DE",
  pt: "pt_PT",
  fr: "fr_FR",
  ar: "ar_SA",
  ru: "ru_RU",
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getHomePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function getServerPath(locale: Locale): string {
  return locale === defaultLocale ? "/server/" : `/${locale}/server/`;
}

export function getPagePath(locale: Locale, page: PageKind): string {
  return page === "home" ? getHomePath(locale) : getServerPath(locale);
}

export function getDir(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getHomeAnchor(locale: Locale, hash: string): string {
  return `${getHomePath(locale)}#${hash}`;
}

export function languageAlternates(page: PageKind): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = getPagePath(locale, page);
  }
  languages["x-default"] = getPagePath(defaultLocale, page);
  return languages;
}

export function buildMetadata(locale: Locale, page: PageKind): Metadata {
  const dict = getDictionary(locale);
  const isHome = page === "home";
  const title = isHome ? dict.meta.homeTitle : dict.meta.serverTitle;
  const description = isHome
    ? dict.meta.homeDescription
    : dict.meta.serverDescription;
  const path = getPagePath(locale, page);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: "stoptrashtalking",
    authors: [{ name: "dotgist", url: githubProfileUrl }],
    creator: "dotgist",
    publisher: "stoptrashtalking",
    keywords: [
      "stoptrashtalking",
      "stop trash talking",
      "trash talk",
      "gg ez",
      "good game",
      "gaming etiquette",
      "discord",
      "no trash talk",
      "competitive not cruel",
    ],
    category: "games",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: path,
      languages: languageAlternates(page),
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: "stoptrashtalking",
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => ogLocales[item]),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "stop trashtalking. — competitive, not cruel.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    icons: {
      icon: [
        { url: "/logo-32.png", sizes: "32x32", type: "image/png" },
        { url: "/logo-192.png", sizes: "192x192", type: "image/png" },
        { url: "/logo-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: ["/logo-32.png"],
    },
    other: {
      "color-scheme": "light dark",
    },
  };
}

export function copyValue(locale: Locale, page: PageKind): string {
  const path = getPagePath(locale, page);
  return `${siteUrl}${path}`;
}
