"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { StorageLike } from "../layout/layoutSettings";
import { browserSettingsStorage } from "../layout/sharedStorage";
import { DEFAULT_LOCALE, INTL_LOCALE, parseLocale, tr, type Locale, type Translatable } from "./locale";

export const LOCALE_KEY = "openldr-locale";

/**
 * The current language. Kept in the shared cookie (like the layout settings) so every dashboard,
 * the sign-in pages and the splash screen show it before Clerk loads; `useSyncUserLocale` then
 * makes it follow the user's Clerk profile.
 */
export function createLocaleStore(storage: () => StorageLike | undefined) {
  let current: Locale | null = null;
  const listeners = new Set<() => void>();

  function get(): Locale {
    if (current === null) {
      let raw: string | null = null;
      try {
        raw = storage()?.getItem(LOCALE_KEY) ?? null;
      } catch {
        raw = null;
      }
      current = parseLocale(raw);
    }
    return current;
  }

  function set(locale: Locale) {
    if (locale === current) return;
    current = locale;
    try {
      storage()?.setItem(LOCALE_KEY, locale);
    } catch {
      // storage blocked: keep the in-memory value
    }
    if (typeof document !== "undefined") document.documentElement.lang = locale;
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return { get, set, subscribe };
}

export const localeStore = createLocaleStore(browserSettingsStorage);

/** The current language outside React (formatters, export helpers). */
export function getLocale(): Locale {
  return localeStore.get();
}

const serverLocale = () => DEFAULT_LOCALE;

export function useLocale(): Locale {
  return useSyncExternalStore(localeStore.subscribe, localeStore.get, serverLocale);
}

export type TFunction = (text: Translatable, en?: string) => string;

/**
 * Translation for a component: `t("Testes registados", "Registered tests")`, or `t(label)` for a
 * `{ pt, en }` label. Portuguese comes first, as the default language.
 */
export function useT(): TFunction {
  const locale = useLocale();
  return useCallback((text: Translatable, en?: string) => tr(locale, text, en), [locale]);
}

/** `{ locale, t, intl }`: intl is the tag for Intl / toLocaleString. */
export function useI18n() {
  const locale = useLocale();
  const t = useT();
  return { locale, t, intl: INTL_LOCALE[locale] };
}
