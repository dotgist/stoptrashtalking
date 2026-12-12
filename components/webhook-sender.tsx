"use client";

import { useId, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/types";

type EmbedDict = Dictionary["server"]["embed"];
type SendState = "idle" | "sending" | "sent" | "failed" | "invalid";

interface WebhookSenderProps {
  embed: EmbedDict;
  serverUrl: string;
}

const webhookPattern =
  /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;

function buildMessage(embed: EmbedDict, serverUrl: string, serverName: string) {
  const name = serverName.trim().slice(0, 100) || embed.defaultServer;
  return embed.message
    .replaceAll("{server}", name)
    .replaceAll("{url}", serverUrl);
}

export function WebhookSender({ embed, serverUrl }: WebhookSenderProps) {
  const [url, setUrl] = useState("");
  const [serverName, setServerName] = useState("");
  const [state, setState] = useState<SendState>("idle");
  const baseId = useId();
  const urlId = `${baseId}-url`;
  const nameId = `${baseId}-name`;

  const message = buildMessage(embed, serverUrl, serverName);
  const sending = state === "sending";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const target = url.trim();
    if (!webhookPattern.test(target)) {
      setState("invalid");
      return;
    }

    setState("sending");
    try {
      const response = await fetch(target, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: message }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setState("sent");
      setUrl("");
    } catch {
      setState("failed");
    }
  }

  const statusText =
    state === "sent"
      ? embed.sent
      : state === "failed"
        ? embed.failed
        : state === "invalid"
          ? embed.invalid
          : null;

  return (
    <form
      className="webhook-form"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="webhook-field">
        <label htmlFor={urlId}>{embed.webhookUrlLabel}</label>
        <input
          id={urlId}
          className="webhook-input"
          type="text"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          dir="ltr"
          placeholder={embed.webhookUrlPlaceholder}
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            if (state !== "idle" && state !== "sending") setState("idle");
          }}
        />
      </div>

      <div className="webhook-field">
        <label htmlFor={nameId}>{embed.serverNameLabel}</label>
        <input
          id={nameId}
          className="webhook-input"
          type="text"
          autoComplete="off"
          maxLength={100}
          placeholder={embed.serverNamePlaceholder}
          value={serverName}
          onChange={(event) => setServerName(event.target.value)}
        />
      </div>

      <div className="webhook-field">
        <span className="webhook-preview-label" aria-hidden="true">
          {embed.preview}
        </span>
        <div className="webhook-preview">
          <p>{message}</p>
        </div>
      </div>

      <div className="webhook-actions">
        <button
          type="submit"
          className="btn btn-solid webhook-send"
          disabled={sending}
        >
          <span>{sending ? embed.sending : embed.send}</span>
        </button>
        <span
          className="webhook-status"
          data-state={state === "idle" || state === "sending" ? undefined : state}
          role="status"
          aria-live="polite"
        >
          {statusText}
        </span>
      </div>
    </form>
  );
}
