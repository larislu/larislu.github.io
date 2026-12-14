import { useEffect, useState } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import styles from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

// public/index.html also reads this key, to apply the theme before first paint.
const STORAGE_KEY = "theme";
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return darkQuery.matches ? "dark" : "light";
}

// Follows the system theme until the user picks one, then remembers that choice.
export default function ThemeToggle() {
  const [stored, setStored] = useState<Theme | null>(readStoredTheme);
  const [system, setSystem] = useState<Theme>(systemTheme);
  const theme = stored ?? system;

  useEffect(() => {
    const onChange = () => setSystem(systemTheme());
    darkQuery.addEventListener("change", onChange);
    return () => darkQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (stored) document.documentElement.dataset.theme = stored;
    else delete document.documentElement.dataset.theme;
  }, [stored]);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setStored(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (e.g. private mode); the choice lasts for this session only.
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={styles.switch}
      onClick={toggle}
    >
      <span className={styles.thumb}>
        <RiSunLine className={styles.sun} size={16} aria-hidden="true" />
        <RiMoonLine className={styles.moon} size={16} aria-hidden="true" />
      </span>
    </button>
  );
}
