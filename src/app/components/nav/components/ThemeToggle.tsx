/**
 * Theme toggle button: switches between light and dark mode.
 * Renders sun icon when current theme is dark (click to switch to light), moon when light (click to switch to dark).
 */

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext";
import { NAV_ELEMENT_SCALE } from "../constants";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  const handleClick = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const btnSize = `calc(2.25rem * ${NAV_ELEMENT_SCALE})`;
  const iconSize = `calc(1.25rem * ${NAV_ELEMENT_SCALE})`;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex shrink-0 items-center justify-center rounded-md border-0 bg-transparent p-2 text-[var(--text)] opacity-90 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      style={{ width: btnSize, height: btnSize }}
    >
      {isDark ? (
        <Sun className="shrink-0" style={{ width: iconSize, height: iconSize }} strokeWidth={2} aria-hidden />
      ) : (
        <Moon className="shrink-0" style={{ width: iconSize, height: iconSize }} strokeWidth={2} aria-hidden />
      )}
    </button>
  );
}
