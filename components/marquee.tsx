import { Alert, XMark } from "./icons";

interface TickerProps {
  label: string;
  words: string[];
}

function TickerGroup({
  words,
  hidden = false,
}: {
  words: string[];
  hidden?: boolean;
}) {
  return (
    <div className="ticker-group" aria-hidden={hidden || undefined}>
      {words.map((word, index) => (
        <span className="ticker-word" key={`${word}-${index}`}>
          <XMark className="ticker-x" />
          <span className="ticker-strike">{word}</span>
        </span>
      ))}
    </div>
  );
}

export function Ticker({ label, words }: TickerProps) {
  return (
    <section className="ticker">
      <p className="sr-only">
        {label} {words.join(", ")}
      </p>
      <div className="ticker-marquee" aria-hidden="true">
        <div className="ticker-track">
          <TickerGroup words={words} hidden />
          <TickerGroup words={words} hidden />
        </div>
      </div>
    </section>
  );
}

interface AlertTickerProps {
  items: string[];
}

export function AlertTicker({ items }: AlertTickerProps) {
  const fullLabel = items.join(" · ");
  return (
    <div className="alert-ticker" role="note" aria-label={fullLabel}>
      <div className="alert-ticker-track" aria-hidden="true">
        {[0, 1, 2].map((group) => (
          <div className="alert-ticker-group" key={group}>
            {items.map((item, index) => (
              <span className="alert-ticker-item" key={`${item}-${index}`}>
                <Alert className="alert-ticker-icon" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
