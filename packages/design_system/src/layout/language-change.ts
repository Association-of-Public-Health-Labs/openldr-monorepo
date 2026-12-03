"use client";

import { createContext, useContext } from "react";
import type { Locale } from "../i18n/locale";
import { localeStore } from "../i18n/store";

/** How the settings drawer saves a language; set by `DashboardShell`'s `onLanguageChange`. */
export const LanguageChangeContext = createContext<((locale: Locale) => void) | undefined>(undefined);

/** The setter for the language switch: the shell's handler, or this browser only. */
export function useLanguageChange(): (locale: Locale) => void {
  return useContext(LanguageChangeContext) ?? localeStore.set;
}
