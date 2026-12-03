import { MONTHS, formatLongDate } from "@repo/design_system/i18n/format";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import { isLastTwelveMonths } from "@repo/design_system/lib/period";

/** Labels shared by the menus of the summary reports. */
export const MENU_LABELS = {
  EXPORT_EXCEL: { pt: "Exportar para Excel", en: "Export to Excel" },
  EXPORT_IMAGE: { pt: "Exportar imagem", en: "Export image" },
  RESTART: { pt: "Reiniciar o relatório", en: "Reset report" },
} satisfies Record<string, Localized>;

export const LAST_12_MONTHS: Localized = { pt: "Últimos 12 meses", en: "Last 12 months" };

/** "5 de março de 2026" / "5 March 2026" from an ISO date string (read in local time, as before). */
export function formatDateLong(dateString: string, locale: Locale = "pt"): string {
  return formatLongDate(new Date(dateString), locale);
}

/** Month name of a 0-based month index. */
export function monthName(month: number, locale: Locale = "pt"): string {
  return MONTHS[locale][month];
}

/** "à" between the two dates of a card subtitle; "to" in English. */
export function rangeJoiner(locale: Locale = "pt"): string {
  return tr(locale, "à", "to");
}

/** The card subtitle: "Últimos 12 meses" / "Last 12 months" for the default period, else the formatted range. */
export function periodSubtitle(
  start: string,
  end: string,
  formatRange: (start: string, end: string) => string,
  locale: Locale = "pt",
  today?: Date,
): string {
  return isLastTwelveMonths(start, end, today) ? tr(locale, LAST_12_MONTHS) : formatRange(start, end);
}

const MONTH_NAME_INDEX: Record<string, number> = Object.fromEntries([
  ...MONTHS.en.map((name, i) => [name.toLowerCase(), i] as const),
  ...MONTHS.pt.map((name, i) => [name.toLowerCase(), i] as const),
]);

/**
 * A month name from the API (English or Portuguese, any case) as its English label: full ("March")
 * or short ("Mar"). Undefined for names it does not know.
 */
export function englishMonth(monthName: string, short = false): string | undefined {
  const index = MONTH_NAME_INDEX[monthName?.toLowerCase?.() ?? ""];
  if (index === undefined) return undefined;
  return short ? MONTHS.en[index].slice(0, 3) : MONTHS.en[index];
}
