import { eidGetList } from "@/lib/eid/api";
import { bracketSeries } from "@/lib/eid/series";
import { categoryParams, titleFor } from "@/lib/eid/tat-segment";
import type { TatBracketsByMonth } from "@/lib/eid/types";
import { intervalParam, monthLabel, type DateRange } from "@repo/design_system/lib/report/dates";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { ENDPOINT } from "./constants";

export { titleFor };

/** Segment 0 is the API default, so it sends no `category` (hits the cache seed). */
export const fetchData = (range: DateRange, category: number, token: string | null) =>
  eidGetList<TatBracketsByMonth>(
    ENDPOINT,
    { interval_dates: intervalParam(range), ...categoryParams(category) },
    token,
  );

export const toChart = (rows: TatBracketsByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabel(r.year, r.month, locale)),
  series: bracketSeries(rows, locale),
});

export const toExcel = (rows: TatBracketsByMonth[], locale: Locale = "pt"): ExcelSheet =>
  chartToSheet(toChart(rows, locale), tr(locale, "Tempo Resposta", "Turnaround Time"));
