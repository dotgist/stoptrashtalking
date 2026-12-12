import type { CSSProperties } from "react";
import type { Locale } from "@/lib/types";
import {
  copyValue,
  getDictionary,
  getHomePath,
  getServerPath,
} from "@/lib/i18n";
import {
  Alert,
  ArrowRight,
  Check,
  Discord,
  Shield,
  Sparkle,
} from "./icons";
import { AlertTicker } from "./marquee";
import { CopyButton } from "./copy-button";
import { WebhookSender } from "./webhook-sender";

export function ServerPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const s = dict.server;
  const homePath = getHomePath(locale);
  const serverUrl = copyValue(locale, "server");
  const cardIcons = [Shield, Alert, Sparkle];

  return (
    <>
      <AlertTicker items={s.ticker} />

      <section className="server-hero">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="container server-hero-grid">
          <div className="server-hero-copy">
            <h1 className="hero-title server-hero-title">
              <span className="hero-title-line">
                <span className="hero-title-inner">{s.hero.titleTop}</span>
              </span>
              <span className="hero-title-line">
                <span
                  className="hero-title-inner hero-strike"
                  dir={/[A-Za-z]/.test(s.hero.titleWord) ? "ltr" : undefined}
                >
                  {s.hero.titleWord}
                  <span className="hero-title-dot">{s.hero.titleEnd}</span>
                  <span className="hero-caret" aria-hidden="true" />
                </span>
              </span>
            </h1>

            <p
              className="hero-lead server-hero-lead"
              data-reveal
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              {s.hero.lead}
            </p>

            <div
              className="hero-actions"
              data-reveal
              style={{ "--reveal-delay": "200ms" } as CSSProperties}
            >
              <a className="btn btn-solid" href="#members">
                <span>{s.hero.primary}</span>
                <ArrowRight className="btn-icon" />
              </a>
              <a className="btn btn-outline" href="#owners">
                <span>{s.hero.secondary}</span>
              </a>
            </div>

          </div>

          <div className="server-card-wrap" data-reveal>
            <div className="server-note-card">
              <div className="server-note-top">
                <span className="server-note-channel">
                  <Discord />
                  <span>{s.hero.cardMeta}</span>
                </span>
                <span className="server-note-pin" aria-hidden="true" />
              </div>
              <div className="server-note-warning">
                <Alert />
                <span>{s.hero.cardWarning}</span>
              </div>
              <p className="server-note-title">{s.hero.cardTitle}</p>
              <p className="server-note-body">{s.hero.cardBody}</p>
              <div className="server-note-bottom">
                <span className="server-note-dot" aria-hidden="true" />
                <span>stoptrashtalking.org</span>
                <span className="server-note-spacer" />
                <span aria-hidden="true">gg &gt; ez</span>
              </div>
            </div>
            <span className="server-card-tape" aria-hidden="true">
              {s.hero.cardWarning}
            </span>
          </div>
        </div>
      </section>

      <section className="section signal-section" id="signal">
        <div className="container">
          <header className="signal-head" data-reveal>
            <h2 className="display-title">{s.signal.title}</h2>
            <p className="lead">{s.signal.lead}</p>
          </header>

          <div className="signal-grid">
            {s.signal.cards.map((card, index) => {
              const Icon = cardIcons[index] ?? Shield;
              return (
                <article
                  key={card.title}
                  className="signal-card"
                  data-reveal
                  style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
                >
                  <span className="signal-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="signal-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band members-band" id="members">
        <div className="container">
          <header className="members-head" data-reveal>
            <h2 className="display-title">{s.members.title}</h2>
            <p className="lead">{s.members.lead}</p>
          </header>

          <div className="members-grid">
            {s.members.items.map((item, index) => (
              <article
                key={item.title}
                className="member-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              >
                <span className="member-check" aria-hidden="true">
                  <Check />
                </span>
                <div>
                  <span className="member-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section owners-section" id="owners">
        <div className="container owners-grid">
          <header className="owners-head" data-reveal>
            <h2 className="display-title">{s.owners.title}</h2>
            <p className="lead">{s.owners.lead}</p>
            <a className="text-link" href="#embed">
              {s.embed.title}
              <ArrowRight />
            </a>
          </header>

          <ol className="owner-steps">
            {s.owners.steps.map((step, index) => (
              <li
                key={step.title}
                className="owner-step"
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              >
                <span className="owner-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="embed-section" id="embed">
        <div className="container embed-grid">
          <header className="embed-head" data-reveal>
            <h2 className="display-title">{s.embed.title}</h2>
            <p>{s.embed.lead}</p>
          </header>

          <div className="embed-card" data-reveal>
            <div className="embed-card-top">
              <span>
                <Discord />
                #server-info
              </span>
              <span className="embed-card-tag">webhook</span>
            </div>
            <WebhookSender embed={s.embed} serverUrl={serverUrl} />
          </div>
        </div>
      </section>

      <section className="section honesty-section">
        <div className="container honesty-card" data-reveal>
          <span className="honesty-mark" aria-hidden="true">
            *
          </span>
          <div>
            <h2>{s.disclaimer.title}</h2>
            <p>{s.disclaimer.body}</p>
          </div>
        </div>
      </section>

      <section className="server-cta">
        <div className="container server-cta-inner">
          <div data-reveal>
            <h2 className="display-title">{s.cta.title}</h2>
            <p>{s.cta.body}</p>
          </div>
          <div className="server-cta-actions" data-reveal>
            <a className="btn btn-solid" href={homePath}>
              <span>{s.cta.home}</span>
              <ArrowRight className="btn-icon" />
            </a>
            <CopyButton
              value={serverUrl}
              label={s.cta.copy}
              copiedLabel={s.cta.copied}
              failedLabel={dict.common.copyFailed}
              variant="ghost"
            />
          </div>
        </div>
        <span className="server-cta-url" aria-hidden="true">
          {getServerPath(locale)}
        </span>
      </section>
    </>
  );
}
