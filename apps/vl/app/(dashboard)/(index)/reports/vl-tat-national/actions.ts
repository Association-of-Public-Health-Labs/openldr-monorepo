import { vlGetList } from "@/lib/vl/api";
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { monthLabelFor } from "@/lib/vl/i18n";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { tatSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TatByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, token: string | null) =>
  vlGetList<TatByMonth>(ENDPOINT, { interval_dates: intervalParam(range) }, token);

export const toChart = (rows: TatByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: tatSeries(rows, locale),
});

export const toExcel = (rows: TatByMonth[], locale: Locale = "pt"): ExcelSheet =>
  chartToSheet(toChart(rows, locale), tr(locale, "Tempo Resposta", "Turnaround Time"));
