"use client";

import type { Dictionary, Locale } from "@/lib/types";
import { getHomePath } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { Wordmark } from "./wordmark";

interface NavbarProps {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Pick<Dictionary["common"], "menu" | "close" | "language">;
}

export function Navbar({ locale, common }: NavbarProps) {
  const homePath = getHomePath(locale);

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a className="brand" href={homePath} aria-label="stoptrashtalking">
          <Wordmark />
        </a>

        <div className="nav-actions">
          <LanguageSwitcher locale={locale} label={common.language} />
        </div>
      </div>
    </header>
  );
}
