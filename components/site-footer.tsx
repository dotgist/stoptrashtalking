"use client";

import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/lib/types";
import { localeNames, locales } from "@/lib/types";
import { getHomePath, getServerPath, githubProfileUrl, githubUrl } from "@/lib/i18n";
import { ArrowUp, ArrowUpRight, Github } from "./icons";
import { Wordmark } from "./wordmark";

interface SiteFooterProps {
  locale: Locale;
  common: Pick<Dictionary["common"], "availableIn" | "backToTop">;
  footer: Dictionary["home"]["footer"];
}

function MadeByLine({ template }: { template: string }) {
  const parts = template.split("{name}");
  return (
    <>
      {parts[0]}
      <a
        className="footer-credit-link"
        href={githubProfileUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        dotgist
      </a>
      {parts[1] ?? ""}
    </>
  );
}

export function SiteFooter({ locale, common, footer }: SiteFooterProps) {
  const pathname = usePathname() ?? "/";
  const isServerPage = /\/server\/?$/.test(pathname);
  const homePath = getHomePath(locale);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-lead footer-lead--centered">
          <a
            className="footer-brand"
            href={homePath}
            aria-label="stoptrashtalking"
          >
            <Wordmark />
          </a>
          <p className="footer-statement">{footer.statement}</p>

          <div className="footer-credit">
            <p className="footer-madeby">
              <MadeByLine template={footer.madeBy} />
            </p>
            <p className="footer-opensource">
              <span>{footer.openSource}</span>
              <a
                className="footer-gh-btn"
                href={githubUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github className="footer-gh-icon" />
                <span>{footer.openSourceCta}</span>
                <ArrowUpRight className="footer-gh-arrow" />
              </a>
            </p>
          </div>

          <a className="to-top" href="#top">
            <span>{common.backToTop}</span>
            <ArrowUp />
          </a>
        </div>
      </div>

      <div className="footer-hands" aria-hidden="true">
        <img
          src="/hands-1000.webp"
          srcSet="/hands-1000.webp 1000w, /hands.webp 1800w"
          sizes="100vw"
          alt=""
          width={2000}
          height={903}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container footer-inner">
        <div className="footer-meta">
          <div className="footer-langs">
            <span className="footer-label">{common.availableIn}</span>
            <div className="footer-lang-list">
              {locales.map((item) => {
                const href = isServerPage
                  ? getServerPath(item)
                  : getHomePath(item);
                return (
                  <a
                    key={item}
                    href={href}
                    lang={item}
                    className={item === locale ? "is-current" : undefined}
                    aria-current={item === locale ? "true" : undefined}
                  >
                    {localeNames[item]}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="footer-small">
            <p>{footer.disclaimer}</p>
            <p>{footer.made}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 stoptrashtalking</span>
          <span className="footer-signature" aria-hidden="true">
            gg &gt; ez
          </span>
          <span>stoptrashtalking.org</span>
        </div>
      </div>
    </footer>
  );
}
