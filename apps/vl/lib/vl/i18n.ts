import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { MONTHS, MONTHS_SHORT } from "@repo/design_system/i18n/format";
import { formatPeriodPt, formatRangePt, monthLabel, type DateRange } from "@repo/design_system/lib/report/dates";
import { isLastTwelveMonths } from "@repo/design_system/lib/period";

/** "Set/26" / "Sep/26": a chart category for a month. Portuguese is the kit's own label. */
export function monthLabelFor(year: number, month: number, locale: Locale = "pt"): string {
  if (locale === "pt") return monthLabel(year, month);
  return `${MONTHS_SHORT.en[month - 1] ?? String(month)}/${String(year).slice(-2)}`;
}

/** "Mês" / "Month": the corner of the month-by-month sheets. */
export const monthHeader = (locale: Locale = "pt"): string => tr(locale, "Mês", "Month");

/** "01 January 2026": the English twin of the kit's formatDatePt. */
function formatDateEn(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d} ${MONTHS.en[Number(m) - 1]} ${y}`;
}

/** Export subtitle: "01 de janeiro de 2026 à 31 de março de 2026" / "01 January 2026 to 31 March 2026". */
export function formatRange(range: DateRange, locale: Locale = "pt"): string {
  if (locale === "pt") return formatRangePt(range);
  return `${formatDateEn(range.start)} to ${formatDateEn(range.end)}`;
}

/** Card subtitle: "Últimos 12 meses" / "Last 12 months" for the default window, otherwise the dates. */
export function formatPeriod(range: DateRange, locale: Locale = "pt", today?: Date): string {
  if (locale === "pt") return formatPeriodPt(range, today);
  return isLastTwelveMonths(range.start, range.end, today) ? "Last 12 months" : formatRange(range, "en");
}
