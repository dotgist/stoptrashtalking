export const locales = ["en", "tr", "de", "pt", "fr", "ar", "ru"] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
  de: "Deutsch",
  pt: "Português",
  fr: "Français",
  ar: "العربية",
  ru: "Русский",
};

export const localeShortNames: Record<Locale, string> = {
  en: "EN",
  tr: "TR",
  de: "DE",
  pt: "PT",
  fr: "FR",
  ar: "AR",
  ru: "RU",
};

export type PageKind = "home";

export interface ChatLine {
  name: string;
  avatar: string;
  time: string;
  text: string;
  tone?: "bad" | "calm";
}

export interface Step {
  title: string;
  body: string;
}

export interface Dictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
  };
  common: {
    skip: string;
    menu: string;
    close: string;
    language: string;
    copy: string;
    copied: string;
    copyFailed: string;
    backHome: string;
    availableIn: string;
    backToTop: string;
    newTab: string;
  };
  nav: {
  };
  home: {
    hero: {
      titleTop: string;
      titleWord: string;
      titleEnd: string;
      lead: string;
      lines: string[];
    };
    ticker: {
      label: string;
      words: string[];
    };
    footer: {
      statement: string;
      disclaimer: string;
      made: string;
      openSource: string;
      openSourceCta: string;
      madeBy: string;
    };
  };
}
