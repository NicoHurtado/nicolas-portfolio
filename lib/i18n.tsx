"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "es";

/** A value written once per language. */
export type Localized<T> = Record<Lang, T>;

export const LANGS: Lang[] = ["en", "es"];
export const DEFAULT_LANG: Lang = "en";

const STORAGE_KEY = "lang";

type LangContext = { lang: Lang; setLang: (lang: Lang) => void };

const Ctx = createContext<LangContext>({
  lang: DEFAULT_LANG,
  setLang: () => {},
});

/**
 * The page always renders in English first (server render and first paint).
 * A visitor who switched to Spanish before gets it back after hydration,
 * because the choice is kept in localStorage.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") setLangState(saved);
    } catch {
      /* storage blocked: stay on the default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

/** Picks the current language's version of a localized value. */
export function useL<T>(value: Localized<T>): T {
  return value[useContext(Ctx).lang];
}
