import { vlGetList } from "@/lib/vl/api";
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import { INTL_LOCALE, tr, type Locale } from "@repo/design_system/i18n/locale";
import { monthLabelFor } from "@/lib/vl/i18n";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { num, sum } from "@repo/design_system/lib/report/format";
import type { ChartModel } from "@repo/design_system/lib/report/series";
import { formatRate, suppressionRate } from "@/lib/vl/suppression";
import type { SuppressionByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, token: string | null) =>
  vlGetList<SuppressionByMonth>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

/** Suppressed ÷ tests with a result, as on the map card; one decimal, 0 for months without results. */
const monthRate = (row: SuppressionByMonth) => {
  const rate = suppressionRate({ suppressed: num(row.suppressed), not_suppressed: num(row.not_suppressed) });
  return rate === null ? 0 : Math.round(rate * 10) / 10;
};

/** Tests as stacked columns (suppressed + not suppressed), the suppression rate as a line on the right axis. */
export const toChart = (rows: SuppressionByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: [
    { name: tr(locale, "Suprimidas", "Suppressed"), color: "#00B000", data: rows.map((r) => num(r.suppressed)) },
    { name: tr(locale, "Não suprimidas", "Unsuppressed"), color: "#EF5350", data: rows.map((r) => num(r.not_suppressed)) },
    { name: tr(locale, "Taxa de supressão", "Suppression rate"), type: "line", yAxis: 1, color: "#006C9C", data: rows.map(monthRate) },
  ],
});

/** Short counts for the legend, as Minimals' "1.23k" ("1,4 M" in pt-PT). */
export const compact = (value: number, locale: Locale = "pt") =>
  new Intl.NumberFormat(INTL_LOCALE[locale], { notation: "compact", maximumFractionDigits: 1 }).format(value);

export type LegendTotal = { name: string; color: string; value: string };

/** The period's totals shown above the chart, one per series. */
export function toTotals(rows: SuppressionByMonth[], locale: Locale = "pt"): LegendTotal[] {
  const [suppressed, notSuppressed, rate] = toChart(rows, locale).series;
  const s = sum(rows.map((r) => r.suppressed));
  const ns = sum(rows.map((r) => r.not_suppressed));
  return [
    { name: suppressed.name, color: suppressed.color, value: compact(s, locale) },
    { name: notSuppressed.name, color: notSuppressed.color, value: compact(ns, locale) },
    { name: rate.name, color: rate.color, value: formatRate(suppressionRate({ suppressed: s, not_suppressed: ns })) },
  ];
}

export function toExcel(rows: SuppressionByMonth[], locale: Locale = "pt"): ExcelSheet {
  const chart = toChart(rows, locale);
  const [suppressed, notSuppressed, rate] = chart.series;
  return {
    header: [tr(locale, "Supressão Viral", "Viral Suppression"), ...chart.labels],
    rows: [
      [suppressed.name, ...suppressed.data],
      [notSuppressed.name, ...notSuppressed.data],
      [tr(locale, "Amostras testadas", "Tested samples"), ...rows.map((r) => num(r.total))],
      [tr(locale, "Taxa de supressão (%)", "Suppression rate (%)"), ...rate.data],
    ],
  };
}
