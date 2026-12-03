import { vlGetList } from "@/lib/vl/api";
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import { monthLabelFor } from "@/lib/vl/i18n";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import type { IndicatorsByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export type IndicatorsTable = { columns: string[]; rows: { label: string; values: number[] }[] };

const INDICATORS: { label: Localized; key: keyof IndicatorsByMonth }[] = [
  { label: { pt: "Amostras Registadas", en: "Registered Samples" }, key: "registered" },
  { label: { pt: "Amostras Testadas", en: "Tested Samples" }, key: "tested" },
  { label: { pt: "Amostras com CV<1000", en: "Samples with VL<1000" }, key: "suppressed" },
  { label: { pt: "Amostras não validadas", en: "Non-validated samples" }, key: "non_validated" },
  { label: { pt: "Amostras Rejeitadas", en: "Rejected Samples" }, key: "rejected" },
];

/** First column header of the table and sheet. */
export const indicatorsHeader = (locale: Locale = "pt"): string => tr(locale, "Indicadores", "Indicators");

export const fetchData = (range: DateRange, token: string | null) =>
  vlGetList<IndicatorsByMonth>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

export const toTable = (rows: IndicatorsByMonth[], locale: Locale = "pt"): IndicatorsTable => ({
  columns: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  rows: INDICATORS.map(({ label, key }) => ({ label: tr(locale, label), values: rows.map((r) => Number(r[key]) || 0) })),
});

export function toExcel(rows: IndicatorsByMonth[], locale: Locale = "pt"): ExcelSheet {
  const table = toTable(rows, locale);
  return { header: [indicatorsHeader(locale), ...table.columns], rows: table.rows.map((r) => [r.label, ...r.values]) };
}
