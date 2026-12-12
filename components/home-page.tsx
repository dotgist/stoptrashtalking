import type { CSSProperties } from "react";
import type { Locale } from "@/lib/types";
import { copyValue, getDictionary, getServerPath, siteUrl } from "@/lib/i18n";
import { ArrowRight, ArrowUpRight, Check, Discord, Quote, XMark } from "./icons";
import { Ticker } from "./marquee";
import { ChatCard } from "./chat-card";
import { Faq } from "./faq";
import { CopyButton } from "./copy-button";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const h = dict.home;
  const serverPath = getServerPath(locale);
  const copyTarget = copyValue(locale, "server");

  return (
    <>
      <section className="hero">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="container hero-inner">
          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-inner">{h.hero.titleTop}</span>
            </span>
            <span className="hero-title-line">
              <span
                className="hero-title-inner hero-strike"
                dir={/[A-Za-z]/.test(h.hero.titleWord) ? "ltr" : undefined}
              >
                {h.hero.titleWord}
                <span className="hero-title-dot">{h.hero.titleEnd}</span>
                <span className="hero-caret" aria-hidden="true" />
              </span>
            </span>
          </h1>

          <div className="hero-lower">
            <div className="hero-copy">
              <p className="hero-lead" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
                {h.hero.lead}
              </p>
              <p className="hero-body" data-reveal style={{ "--reveal-delay": "200ms" } as CSSProperties}>
                {h.hero.body}
              </p>
              <div className="hero-actions" data-reveal style={{ "--reveal-delay": "280ms" } as CSSProperties}>
                <a className="btn btn-solid" href={`#why`}>
                  <span>{h.hero.primary}</span>
                  <ArrowRight className="btn-icon" />
                </a>
                <a className="btn btn-outline" href={serverPath}>
                  <Discord className="btn-icon btn-icon-left" />
                  <span>{h.hero.secondary}</span>
                </a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-score">
                <span className="hero-score-top">gg</span>
                <span className="hero-score-mid" />
                <span className="hero-score-bottom">ez</span>
              </div>
              <div className="hero-seal">
                <svg viewBox="0 0 140 140">
                  <defs>
                    <path
                      id="seal-circle"
                      d="M70,70 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0"
                    />
                  </defs>
                  <text>
                    <textPath href="#seal-circle">
                      GG &gt; EZ · NO TRASH TALK · GG &gt; EZ · NO TRASH TALK ·
                    </textPath>
                  </text>
                  <path
                    className="seal-arrow"
                    d="M61 70h18M73 64l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="hero-spark hero-spark-a">✳</span>
              <span className="hero-spark hero-spark-b">＋</span>
            </div>
          </div>

        </div>
      </section>

      <Ticker label={h.ticker.label} words={h.ticker.words} />

      <section className="section why-section" id="why">
        <div className="container why-grid">
          <header className="section-head" data-reveal>
            <h2 className="display-title">{h.why.title}</h2>
            <span className="section-head-mark" aria-hidden="true">
              (
            </span>
          </header>
          <div className="why-copy">
            <p className="lead" data-reveal>
              {h.why.lead}
            </p>
            <p data-reveal style={{ "--reveal-delay": "80ms" } as CSSProperties}>
              {h.why.body}
            </p>
          </div>
        </div>

        <figure className="container why-quote" data-reveal>
          <Quote className="quote-icon" aria-hidden="true" />
          <blockquote>{h.why.quote}</blockquote>
        </figure>

        <div className="container principles">
          {h.why.cards.map((card, index) => (
            <article
              className="principle-card"
              key={card.k}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            >
              <div className="principle-top">
                <span className="principle-index">{card.k}</span>
                <span className="principle-plus" aria-hidden="true" />
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band examples-band" id="examples">
        <div className="container">
          <header className="examples-head" data-reveal>
            <h2 className="display-title">{h.examples.title}</h2>
            <p className="lead">{h.examples.lead}</p>
          </header>

          <div className="examples-grid">
            <article className="example-column example-column--bad">
              <div className="example-head" data-reveal>
                <span className="verdict verdict--bad" aria-hidden="true">
                  <XMark />
                </span>
                <div>
                  <h3>{h.examples.dontTitle}</h3>
                  <p>{h.examples.dontNote}</p>
                </div>
              </div>
              <ChatCard
                messages={h.examples.dontChat}
                channel={h.examples.channel}
                live={h.examples.live}
                variant="bad"
                label={h.examples.dontTitle}
              />
            </article>

            <div className="example-divider" aria-hidden="true">
              <ArrowRight />
            </div>

            <article className="example-column example-column--good">
              <div className="example-head" data-reveal>
                <span className="verdict verdict--good" aria-hidden="true">
                  <Check />
                </span>
                <div>
                  <h3>{h.examples.doTitle}</h3>
                  <p>{h.examples.doNote}</p>
                </div>
              </div>
              <ChatCard
                messages={h.examples.doChat}
                channel={h.examples.channel}
                live={h.examples.live}
                variant="good"
                label={h.examples.doTitle}
              />
            </article>
          </div>
        </div>
      </section>

      <section className="section swaps-section" id="swaps">
        <div className="container swaps-grid">
          <header className="swaps-head" data-reveal>
            <h2 className="display-title">{h.swaps.title}</h2>
            <p className="lead">{h.swaps.lead}</p>
            <p className="swaps-note">{h.swaps.note}</p>
          </header>

          <div className="swap-list">
            {h.swaps.rows.map((row, index) => (
              <div
                className="swap-row"
                key={row.bad}
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <span className="swap-bad">
                  <XMark aria-hidden="true" />
                  {row.bad}
                </span>
                <span className="swap-arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
                <span className="swap-good">
                  <Check aria-hidden="true" />
                  {row.good}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="server-band" id="server">
        <div className="container server-band-inner">
          <div className="server-band-copy" data-reveal>
            <h2 className="display-title">{h.serverTeaser.title}</h2>
            <p>{h.serverTeaser.body}</p>
            <div className="server-band-actions">
              <a className="btn btn-inverse" href={serverPath}>
                <span>{h.serverTeaser.button}</span>
                <ArrowUpRight className="btn-icon" />
              </a>
            </div>
          </div>

          <div className="server-sticker" data-reveal aria-hidden="true">
            <div className="server-sticker-top">
              <Discord />
              <span>#rules</span>
              <span className="server-sticker-pin" />
            </div>
            <p className="server-sticker-url">stoptrashtalking.org/server</p>
            <div className="server-sticker-bottom">
              <span>gg</span>
              <span className="server-sticker-arrow">→</span>
              <span className="server-sticker-ez">ez</span>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-pin" id="faq">
        <div className="faq-pin-sticky">
          <div className="container faq-grid">
            <header className="faq-head" data-reveal>
              <h2 className="display-title">{h.faq.title}</h2>
              <span className="faq-aside-mark" aria-hidden="true">
                ?
              </span>
            </header>
            <Faq items={h.faq.items} />
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-copy" data-reveal>
            <h2 className="display-title">{h.cta.title}</h2>
            <p className="lead">{h.cta.body}</p>
            <p className="cta-url" aria-hidden="true">
              {siteUrl.replace("https://", "")}/server
            </p>
          </div>
          <div className="cta-actions" data-reveal>
            <CopyButton
              value={copyTarget}
              label={h.cta.copy}
              copiedLabel={h.cta.copied}
              failedLabel={dict.common.copyFailed}
              variant="solid"
            />
            <a className="text-link" href={serverPath}>
              {h.cta.button}
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
