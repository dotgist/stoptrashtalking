import type { CSSProperties } from "react";
import type { Locale } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import { Ticker } from "./marquee";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <>
      <section className="hero hero--poster">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <img
          className="hero-engraving hero-engraving--seated"
          src="/engraving-seated.webp"
          alt=""
          width={720}
          height={996}
          fetchPriority="high"
          aria-hidden="true"
        />
        <img
          className="hero-engraving hero-engraving--flying"
          src="/engraving-flying.webp"
          alt=""
          width={720}
          height={846}
          fetchPriority="high"
          aria-hidden="true"
        />
        <div className="container hero-inner">
          <h1 className="gg-ez-display">
            <span className="sr-only">
              {h.hero.titleTop} {h.hero.titleWord}
              {h.hero.titleEnd}
            </span>
            <span aria-hidden="true">
              gg
              <span className="gg-ez-arrow"> &gt; </span>
              <span className="gg-ez-ez">ez</span>
            </span>
          </h1>

          <p className="hero-lead hero-lead--poster" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            {h.hero.lead}
          </p>

          <div className="hero-lines" data-reveal style={{ "--reveal-delay": "160ms" } as CSSProperties}>
            {h.hero.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

        </div>
      </section>

      <Ticker label={h.ticker.label} words={h.ticker.words} />
    </>
  );
}
