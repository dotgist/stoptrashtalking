interface WordmarkProps {
  className?: string;
}

/**
 * The wordmark: "trash" stays hollow, everything else is solid.
 * Inherits colour and font size from its container so it works on
 * the light header, the black footer and the dark theme alike.
 */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={`wordmark ${className ?? ""}`}
      aria-hidden="true"
      dir="ltr"
    >
      <span>stop</span>
      <span className="wordmark-outline">trash</span>
      <span>talking</span>
      <span className="wordmark-dot">.</span>
    </span>
  );
}
