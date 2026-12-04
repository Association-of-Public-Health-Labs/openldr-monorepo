"use client";

import { useEffect } from "react";
import { LOCALES, type Locale } from "@repo/design_system/i18n/locale";
import { localeStore, useI18n } from "@repo/design_system/i18n/store";

/**
 * PT / EN switch. The home page has no settings drawer; this writes the same shared cookie the
 * dashboards read, so the choice carries over to them.
 */
export function LanguageToggle() {
  const { locale, t } = useI18n();

  // The server renders lang="pt"; follow the stored language once it is read.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div role="group" aria-label={t("Idioma", "Language")} className="flex items-center rounded-lg p-0.5 text-xs font-bold">
      {LOCALES.map((l: Locale) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => localeStore.set(l)}
            className={`rounded-md px-2 py-1 uppercase transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 ${
              active
                ? "bg-[rgba(145,158,171,0.16)] text-[#1C252E] dark:text-white"
                : "text-[#637381] hover:bg-[rgba(145,158,171,0.08)] dark:text-[#919EAB]"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
