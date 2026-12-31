import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";

// Keep the storage key and theme-color values in sync with public/theme.js.
const STORAGE_KEY = "theme";
const THEME_COLOR = { light: "#CBBFB0", dark: "#1F1C19" };

function savedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
}

export default function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );

  // Follow the system setting until the visitor picks a theme.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (savedTheme()) return;
      const next = media.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    // Safari before 14 only has addListener.
    if (!media.addEventListener) {
      media.addListener(onChange);
      return () => media.removeListener(onChange);
    }
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies to this visit.
    }
    const update = () => {
      applyTheme(next);
      flushSync(() => setTheme(next));
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reducedMotion) {
      document.startViewTransition(update);
    } else {
      update();
    }
  }, [theme]);

  return [theme, toggleTheme];
}
