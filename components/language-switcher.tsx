"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { locales, localeNames, localeShortNames, type Locale } from "@/lib/types";
import { getHomePath } from "@/lib/i18n";
import { Check, ChevronDown, Globe } from "./icons";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  variant?: "compact" | "inline";
}

export function LanguageSwitcher({
  locale,
  label,
  variant = "compact",
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      className={`lang-switcher lang-switcher--${variant}`}
      ref={rootRef}
    >
      <button
        ref={buttonRef}
        type="button"
        className="icon-btn lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={
          variant === "inline"
            ? `${localeNames[locale]}: ${label}`
            : `${localeShortNames[locale]}: ${label}`
        }
        title={label}
        onClick={() => setOpen((value) => !value)}
      >
        {variant === "inline" ? (
          <span className="lang-trigger-inner">
            <Globe />
            <span>{localeNames[locale]}</span>
            <ChevronDown className="chevron" />
          </span>
        ) : (
          <>
            <Globe />
            <span className="lang-code">{localeShortNames[locale]}</span>
            <ChevronDown className="chevron" />
          </>
        )}
      </button>

      <div
        className={`lang-menu ${open ? "is-open" : ""}`}
        role="listbox"
        aria-label={label}
        aria-hidden={!open}
      >
        {locales.map((item) => {
          const href = getHomePath(item);
          const selected = item === locale;
          return (
            <a
              key={item}
              href={href}
              role="option"
              aria-selected={selected}
              lang={item}
              className={`lang-option ${selected ? "is-selected" : ""}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="lang-option-name">{localeNames[item]}</span>
              <span className="lang-option-code">
                {selected ? <Check /> : localeShortNames[item]}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
