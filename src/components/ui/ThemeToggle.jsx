import React, { useEffect, useState } from "react";

const THEME_KEY = "opt01_theme_v1";

function ThemeToggle({ className = "", theme, onToggle }) {
  const [localTheme, setLocalTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  });

  const activeTheme = theme ?? localTheme;
  const isDark = activeTheme === "dark";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
    try {
      localStorage.setItem(THEME_KEY, activeTheme);
    } catch {
      // игнорируем ошибки доступа к localStorage
    }
  }, [activeTheme]);

  const handleClick = (event) => {
    if (typeof onToggle === "function") {
      onToggle(event);
    }
    if (theme === undefined) {
      setLocalTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }
  };

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      aria-pressed={isDark}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
      className={className ? "icon-btn " + className : "icon-btn"}
      onClick={handleClick}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;