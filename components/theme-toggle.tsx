"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "./icons";

type Theme = "light" | "dark";

interface ThemeToggleProps {
  toLight: string;
  toDark: string;
}

export function ThemeToggle({ toLight, toDark }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("stt-theme", next);
    } catch {
      /* Storage can be unavailable; the visual switch still works. */
    }
  }

  const label = mounted
    ? theme === "dark"
      ? toLight
      : toDark
    : toDark;

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle-icons" aria-hidden="true">
        <Sun className="theme-icon theme-icon-sun" />
        <Moon className="theme-icon theme-icon-moon" />
      </span>
    </button>
  );
}
