import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { getDictionary, getDir } from "@/lib/i18n";
import { Navbar } from "./navbar";
import { SiteFooter } from "./site-footer";
import { ScrollProgress } from "./scroll-progress";
import { MotionController } from "./motion-controller";

const themeScript = `(function(){var root=document.documentElement;try{var saved=localStorage.getItem("stt-theme");if(saved!=="light"&&saved!=="dark"){saved=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}root.dataset.theme=saved;}catch(e){root.dataset.theme="light";}root.classList.add("js");})();`;

interface SiteFrameProps {
  locale: Locale;
  children: ReactNode;
}

export function SiteFrame({ locale, children }: SiteFrameProps) {
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={getDir(locale)} suppressHydrationWarning>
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
            themeToLight: dict.common.themeToLight,
            themeToDark: dict.common.themeToDark,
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
