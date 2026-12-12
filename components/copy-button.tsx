"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, XMark } from "./icons";

type CopyState = "idle" | "copied" | "error";

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
}

async function writeClipboard(value: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!copied) throw new Error("copy failed");
}

export function CopyButton({
  value,
  label,
  copiedLabel,
  failedLabel,
  variant = "outline",
  className = "",
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await writeClipboard(value);
      setState("copied");
    } catch {
      setState("error");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  }

  return (
    <button
      type="button"
      className={`btn btn-${variant} copy-btn ${className}`}
      onClick={copy}
      data-state={state}
    >
      <span className="copy-icon" aria-hidden="true">
        {state === "copied" ? (
          <Check />
        ) : state === "error" ? (
          <XMark />
        ) : (
          <Copy />
        )}
      </span>
      <span className="copy-label" aria-live="polite">
        {state === "copied" ? copiedLabel : state === "error" ? failedLabel : label}
      </span>
    </button>
  );
}
