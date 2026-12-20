import React, { createContext, useContext, useEffect, useState } from "react";
import { LANGUAGES, translations } from "./translations";
import {
  CONSENT_ACCEPTED,
  readConsent,
  readLanguagePreference,
} from "../Components/consent";

const LanguageContext = createContext(null);

function translate(dictionary, key, params) {
  const value = key
    .split(".")
    .reduce((current, part) => (current == null ? undefined : current[part]), dictionary);

  if (typeof value !== "string") return key;
  if (!params) return value;

  return value.replace(/\{(\w+)\}/g, (match, name) =>
    params[name] == null ? match : String(params[name])
  );
}

function detectLanguage() {
  if (readConsent() === CONSENT_ACCEPTED) {
    const saved = readLanguagePreference();
    if (saved && translations[saved]) return saved;
  }

  const browser = (typeof navigator !== "undefined" && navigator.language
    ? navigator.language
    : "en"
  )
    .slice(0, 2)
    .toLowerCase();

  return translations[browser] ? browser : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(detectLanguage);
  const meta = LANGUAGES.find((option) => option.code === language) || LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = meta.dir;
  }, [language, meta.dir]);

  const value = {
    language,
    setLanguage,
    dir: meta.dir,
    languages: LANGUAGES,
    t: (key, params) => translate(translations[language], key, params),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
