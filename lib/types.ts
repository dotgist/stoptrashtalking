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

export type PageKind = "home" | "server";

export interface ChatLine {
  name: string;
  avatar: string;
  time: string;
  text: string;
  tone?: "bad" | "calm";
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface Principle {
  k: string;
  title: string;
  body: string;
}

export interface Step {
  title: string;
  body: string;
}

export interface Swap {
  bad: string;
  good: string;
}

export interface Dictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    serverTitle: string;
    serverDescription: string;
  };
  common: {
    skip: string;
    menu: string;
    close: string;
    language: string;
    themeToLight: string;
    themeToDark: string;
    copy: string;
    copied: string;
    copyFailed: string;
    backHome: string;
    availableIn: string;
    backToTop: string;
    newTab: string;
  };
  nav: {
    why: string;
    examples: string;
    faq: string;
    servers: string;
    cta: string;
  };
  home: {
    hero: {
      eyebrow: string;
      titleTop: string;
      titleWord: string;
      titleEnd: string;
      lead: string;
      body: string;
      primary: string;
      secondary: string;
      scroll: string;
      badgeA: string;
      badgeB: string;
      stats: { value: string; label: string }[];
    };
    ticker: {
      label: string;
      words: string[];
    };
    why: {
      eyebrow: string;
      title: string;
      lead: string;
      body: string;
      quote: string;
      cards: Principle[];
    };
    examples: {
      eyebrow: string;
      title: string;
      lead: string;
      dontTitle: string;
      dontNote: string;
      doTitle: string;
      doNote: string;
      dontChat: ChatLine[];
      doChat: ChatLine[];
      channel: string;
      live: string;
    };
    swaps: {
      eyebrow: string;
      title: string;
      lead: string;
      note: string;
      rows: Swap[];
    };
    serverTeaser: {
      eyebrow: string;
      title: string;
      body: string;
      button: string;
      note: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      items: FAQItem[];
    };
    cta: {
      eyebrow: string;
      title: string;
      body: string;
      copy: string;
      copied: string;
      button: string;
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
  server: {
    hero: {
      eyebrow: string;
      titleTop: string;
      titleWord: string;
      titleEnd: string;
      lead: string;
      badgeA: string;
      badgeB: string;
      primary: string;
      secondary: string;
      cardTitle: string;
      cardBody: string;
      cardMeta: string;
      cardWarning: string;
    };
    ticker: string[];
    signal: {
      eyebrow: string;
      title: string;
      lead: string;
      note: string;
      cards: Step[];
    };
    members: {
      eyebrow: string;
      title: string;
      lead: string;
      items: Step[];
    };
    owners: {
      eyebrow: string;
      title: string;
      lead: string;
      steps: Step[];
    };
    embed: {
      eyebrow: string;
      title: string;
      lead: string;
      snippet: string;
      copy: string;
      copied: string;
      hint: string;
      webhookUrlLabel: string;
      webhookUrlPlaceholder: string;
      serverNameLabel: string;
      serverNamePlaceholder: string;
      send: string;
      sending: string;
      sent: string;
      failed: string;
      invalid: string;
      preview: string;
      defaultServer: string;
      message: string;
    };
    disclaimer: {
      title: string;
      body: string;
    };
    cta: {
      title: string;
      body: string;
      home: string;
      copy: string;
      copied: string;
    };
  };
}
