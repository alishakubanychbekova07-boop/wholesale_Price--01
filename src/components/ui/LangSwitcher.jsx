import React, { useEffect, useState } from "react";

const STORAGE_KEY = "lang";
const LANGUAGES = [
  { code: "ky", label: "KG" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

function normalizeLang(value) {
  if (value === "kg" || value === "ky") return "ky";
  if (value === "en") return "en";
  return "ru";
}

function LangSwitcher({ value, onChange, className = "" }) {
  const [internalLang, setInternalLang] = useState(() => {
    try {
      return normalizeLang(localStorage.getItem(STORAGE_KEY));
    } catch {
      return "ru";
    }
  });

  const currentLang = normalizeLang(value ?? internalLang);

  useEffect(() => {
    document.documentElement.setAttribute("lang", currentLang);
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {
      // ignore storage errors
    }
  }, [currentLang]);

  const handleSelect = (code) => {
    const next = normalizeLang(code);
    setInternalLang(next);
    if (onChange) {
      onChange(next);
    }
  };

  return (
    <div
      className={className ? "lang-switch " + className : "lang-switch"}
      data-testid="lang-switch"
      role="group"
      aria-label="Выбор языка"
    >
      {LANGUAGES.map((item) => {
        const active = currentLang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={active}
            className={active ? "lang-btn active" : "lang-btn"}
            onClick={() => handleSelect(item.code)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default LangSwitcher;