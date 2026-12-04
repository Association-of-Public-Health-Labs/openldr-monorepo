import { eidGetList } from "@/lib/eid/api";
import type { IndicatorsByMonth } from "@/lib/eid/types";
import { intervalParam, monthLabel, type DateRange } from "@repo/design_system/lib/report/dates";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { DEFAULT_TAB, ENDPOINT, TAB_LABELS, type IndicatorsTab } from "./constants";

export type IndicatorsTable = { columns: string[]; rows: { label: string; values: number[] }[] };

const INDICATORS: { label: string; en: string; key: "registered" | "tested" | "rejected" | "pending" }[] = [
  { label: "Registadas", en: "Registered", key: "registered" },
  { label: "Testadas", en: "Tested", key: "tested" },
  { label: "Rejeitadas", en: "Rejected", key: "rejected" },
  { label: "Pendentes", en: "Pending", key: "pending" },
];

/** The first column's header. */
export const indicatorsHeader = (locale: Locale = "pt") => tr(locale, "Indicadores", "Indicators");

/** The rows are tagged with their tab: the kit keeps the previous data while a new request loads. */
export type KeyIndicatorsData = { labType: IndicatorsTab; rows: IndicatorsByMonth[] };

export const fetchData = async (range: DateRange, labType: IndicatorsTab, token: string | null): Promise<KeyIndicatorsData> => ({
  labType,
  rows: await eidGetList<IndicatorsByMonth>(
    ENDPOINT,
    { interval_dates: intervalParam(range), ...(labType === "all" ? {} : { lab_type: labType }) },
    token,
  ),
});

/** Excel subtitle: the period plus the tab of the rows actually applied (`fallback` before any data). */
export const exportSubtitleFor = (
  base: string,
  data: KeyIndicatorsData | null | undefined,
  fallback: IndicatorsTab = DEFAULT_TAB,
  locale: Locale = "pt",
) => {
  const labType = data?.labType ?? fallback;
  return `${base} | ${TAB_LABELS[labType] ? tr(locale, TAB_LABELS[labType]) : ""}`;
};

export const toTable = (rows: IndicatorsByMonth[], locale: Locale = "pt"): IndicatorsTable => ({
  columns: rows.map((r) => monthLabel(r.year, r.month, locale)),
  rows: INDICATORS.map(({ label, en, key }) => ({ label: tr(locale, label, en), values: rows.map((r) => Number(r[key]) || 0) })),
});

export function toExcel(rows: IndicatorsByMonth[], locale: Locale = "pt"): ExcelSheet {
  const table = toTable(rows, locale);
  return { header: [indicatorsHeader(locale), ...table.columns], rows: table.rows.map((r) => [r.label, ...r.values]) };
}
