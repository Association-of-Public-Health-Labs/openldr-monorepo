import { eidGetList } from "@/lib/eid/api";
import { EID_PRIMARY, RESULT_COLORS } from "@/lib/eid/series";
import type { PositivityByMonth } from "@/lib/eid/types";
import { intervalParam, monthLabel, type DateRange } from "@repo/design_system/lib/report/dates";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { num } from "@repo/design_system/lib/report/format";
import type { ChartModel } from "@repo/design_system/lib/report/series";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, token: string | null) =>
  eidGetList<PositivityByMonth>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

/** Tested as columns (left axis); positivity from the API (positive ÷ tested) as a line on the right axis. num() turns null into 0. */
export const toChart = (rows: PositivityByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabel(r.year, r.month, locale)),
  series: [
    { name: tr(locale, "Testadas", "Tested"), type: "column", yAxis: 0, color: EID_PRIMARY, data: rows.map((r) => num(r.tested)) },
    { name: tr(locale, "Positividade (%)", "Positivity (%)"), type: "line", yAxis: 1, color: RESULT_COLORS.positive, data: rows.map((r) => num(r.positivity)) },
  ],
});

/** Conventional and PoC positives are only exported: they do not add up to `positive` (rows without an analyser). */
export function toExcel(rows: PositivityByMonth[], locale: Locale = "pt"): ExcelSheet {
  const chart = toChart(rows, locale);
  const t = (pt: string, en: string) => tr(locale, pt, en);
  const [tested, rate] = chart.series;
  const col = (pick: (r: PositivityByMonth) => number | null) => rows.map((r) => num(pick(r)));
  return {
    header: [t("Positividade", "Positivity"), ...chart.labels],
    rows: [
      [tested.name, ...tested.data],
      [t("Positivas", "Positive"), ...col((r) => r.positive)],
      [t("Negativas", "Negative"), ...col((r) => r.negative)],
      [t("Indeterminadas", "Indeterminate"), ...col((r) => r.indeterminate)],
      [t("Positivas Convencional", "Positive Conventional"), ...col((r) => r.conventional_positive)],
      [t("Positivas PoC", "Positive PoC"), ...col((r) => r.poc_positive)],
      [rate.name, ...rate.data],
    ],
  };
}
