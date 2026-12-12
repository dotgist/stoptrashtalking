import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { getDictionary, getDir } from "@/lib/i18n";
import { Navbar } from "./navbar";
import { SiteFooter } from "./site-footer";
import { ScrollProgress } from "./scroll-progress";
import { MotionController } from "./motion-controller";

const themeScript = `(function(){document.documentElement.classList.add("js");})();`;

interface SiteFrameProps {
  locale: Locale;
  children: ReactNode;
}

export function SiteFrame({ locale, children }: SiteFrameProps) {
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={getDir(locale)} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div id="top" />
        <ScrollProgress />
        <a className="skip-link" href="#main">
          {dict.common.skip}
        </a>
        <Navbar
          locale={locale}
          nav={dict.nav}
          common={{
            menu: dict.common.menu,
            close: dict.common.close,
            language: dict.common.language,
          }}
        />
        <main id="main" className="site-main">
          {children}
        </main>
        <SiteFooter
          locale={locale}
          common={{
            availableIn: dict.common.availableIn,
            backToTop: dict.common.backToTop,
          }}
          footer={dict.home.footer}
        />
        <MotionController />
      </body>
    </html>
  );
}
