"use client";

import { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";

import i18n from "./index";

import {
  DEFAULT_LANGUAGE,
  getDirection,
  SUPPORTED_LANGUAGES,
  type Language,
} from "./config";

function syncDocumentLanguage(language: string) {
  const supportedLanguage = language.split("-")[0] as Language;
  const activeLanguage = SUPPORTED_LANGUAGES.includes(supportedLanguage)
    ? supportedLanguage
    : DEFAULT_LANGUAGE;

  document.documentElement.lang = activeLanguage;
  document.documentElement.dir = getDirection(activeLanguage);
  localStorage.setItem("language", activeLanguage);
}

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    const handleLanguageChange = (language: string) =>
      syncDocumentLanguage(language);
    i18n.on("languageChanged", handleLanguageChange);

    const storedLanguage = localStorage.getItem("language");
    const initialLanguage = SUPPORTED_LANGUAGES.includes(
      storedLanguage as Language,
    )
      ? (storedLanguage as Language)
      : DEFAULT_LANGUAGE;

    if (i18n.language !== initialLanguage) {
      i18n.changeLanguage(initialLanguage);
    } else {
      syncDocumentLanguage(initialLanguage);
    }

    return () => i18n.off("languageChanged", handleLanguageChange);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
