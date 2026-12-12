import type { CSSProperties } from "react";
import type { ChatLine } from "@/lib/types";
import { Check, XMark } from "./icons";

interface ChatCardProps {
  messages: ChatLine[];
  channel: string;
  live: string;
  variant: "bad" | "good";
  label: string;
}

export function ChatCard({
  messages,
  channel,
  live,
  variant,
  label,
}: ChatCardProps) {
  return (
    <div
      className={`chat-card chat-card--${variant}`}
      role="group"
      aria-label={label}
      data-reveal
    >
      <div className="chat-top">
        <span className="chat-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="chat-channel">{channel}</span>
        <span className="chat-live">
          <i aria-hidden="true" />
          {live}
        </span>
      </div>

      <ol className="chat-lines">
        {messages.map((message, index) => (
          <li
            key={`${message.name}-${message.time}-${index}`}
            className={`chat-line ${message.tone === "bad" ? "is-bad" : ""}`}
            data-reveal
            style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
          >
            <span className="chat-avatar" aria-hidden="true">
              {message.avatar}
            </span>
            <div className="chat-body">
              <div className="chat-meta">
                <strong>{message.name}</strong>
                <time>{message.time}</time>
              </div>
              <p className="chat-text">{message.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={`chat-stamp chat-stamp--${variant}`} aria-hidden="true">
        {variant === "bad" ? <XMark /> : <Check />}
      </div>
    </div>
  );
}
