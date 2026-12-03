// Labels and date formatting shared by the clinic reports, in Portuguese (default) and English.

import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import { MONTHS } from "@repo/design_system/i18n/format";
import { isLastTwelveMonths } from "@repo/design_system/lib/period";

/** Options of every report's card menu. */
export const MENU_LABELS = {
    EXPORT_EXCEL: { pt: "Exportar para Excel", en: "Export to Excel" },
    EXPORT_IMAGE: { pt: "Exportar imagem", en: "Export image" },
    RESTART: { pt: "Reiniciar o relatorio", en: "Reset report" },
} as const satisfies Record<string, Localized>;

/** Card subtitle for the default period. */
export const LAST_12_MONTHS: Localized = { pt: "Últimos 12 meses", en: "Last 12 months" };

/** Name of each level of the facility hierarchy (Excel column header). */
export const FACILITY_TYPE_LABELS: Record<string, Localized> = {
    province: { pt: "Província", en: "Province" },
    district: { pt: "Distrito", en: "District" },
    clinic: { pt: "Unidade Sanitária", en: "Health facility" },
};

/** Header used when the level is unknown. */
export const FACILITY_FALLBACK_LABEL: Localized = { pt: "Unidade", en: "Facility" };

/** "05 de março de 2026" / "05 March 2026". */
export function formatReportDate(dateString: string, locale: Locale = "pt"): string {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = MONTHS[locale][date.getMonth()];
    const year = date.getFullYear();
    return locale === "en" ? `${day} ${month} ${year}` : `${day} de ${month} de ${year}`;
}

/** "à" / "to" between two dates. */
export function rangeConnector(locale: Locale = "pt"): string {
    return tr(locale, "à", "to");
}

/** "05 de março de 2025 à 05 de março de 2026" / "05 March 2025 to 05 March 2026". */
export function formatReportDateRange(startDate: string, endDate: string, locale: Locale = "pt"): string {
    return `${formatReportDate(startDate, locale)} ${rangeConnector(locale)} ${formatReportDate(endDate, locale)}`;
}

/** Card subtitle period: "Últimos 12 meses" / "Last 12 months" for the default period, otherwise the date range. */
export function reportPeriodLabel(startDate: string, endDate: string, locale: Locale = "pt", today?: Date): string {
    return isLastTwelveMonths(startDate, endDate, today)
        ? tr(locale, LAST_12_MONTHS)
        : formatReportDateRange(startDate, endDate, locale);
}
