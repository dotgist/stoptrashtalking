"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/lib/types";
import { getHomeAnchor, getHomePath, getServerPath } from "@/lib/i18n";
import { ArrowRight, Close, Menu } from "./icons";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

interface NavbarProps {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Pick<
    Dictionary["common"],
    "menu" | "close" | "language" | "themeToLight" | "themeToDark"
  >;
}

export function Navbar({ locale, nav, common }: NavbarProps) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const homePath = getHomePath(locale);
  const serverPath = getServerPath(locale);
  const isServerPage = /\/server\/?$/.test(pathname);
  const whyHref = getHomeAnchor(locale, "why");
  const examplesHref = getHomeAnchor(locale, "examples");
  const faqHref = getHomeAnchor(locale, "faq");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const links = [
    { href: whyHref, label: nav.why, index: "01" },
    { href: examplesHref, label: nav.examples, index: "02" },
    { href: faqHref, label: nav.faq, index: "03" },
    { href: serverPath, label: nav.servers, index: "04" },
  ];

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-shell">
        <a
          className="brand"
          href={homePath}
          aria-label="stoptrashtalking"
        >
          <Wordmark />
        </a>

        <nav className="desktop-nav" aria-label={nav.servers}>
          <a href={whyHref}>{nav.why}</a>
          <a href={examplesHref}>{nav.examples}</a>
          <a href={faqHref}>{nav.faq}</a>
          <a
            href={serverPath}
            className={isServerPage ? "is-active" : undefined}
            aria-current={isServerPage ? "page" : undefined}
          >
            {nav.servers}
          </a>
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher locale={locale} label={common.language} />
          <ThemeToggle toLight={common.themeToLight} toDark={common.themeToDark} />
          <a className="btn btn-solid btn-sm nav-cta" href={serverPath}>
            <span>{nav.cta}</span>
            <ArrowRight className="btn-icon" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className={`icon-btn menu-toggle ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? common.close : common.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-icon" aria-hidden="true">
              <Menu className="menu-open-icon" />
              <Close className="menu-close-icon" />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu-inner">
          <nav aria-label={common.menu}>
            {links.map((link, i) => (
              <a
                key={link.href + link.index}
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                className="mobile-link"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                style={{ "--menu-delay": `${i * 55 + 40}ms` } as CSSProperties}
              >
                <span className="mobile-link-index" aria-hidden="true">
                  {link.index}
                </span>
                <span>{link.label}</span>
                <ArrowRight className="mobile-link-arrow" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-bottom">
            <a
              className="btn btn-solid mobile-cta"
              href={serverPath}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span>{nav.cta}</span>
              <ArrowRight className="btn-icon" />
            </a>
            <span className="mobile-menu-tag" aria-hidden="true">
              gg &gt; ez
            </span>
          </div>
        </div>
        <div className="mobile-menu-watermark" aria-hidden="true">
          gg
        </div>
      </div>
    </header>
  );
}
