import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { monthLabelFor } from "@/lib/vl/i18n";
import { vlGetList } from "@/lib/vl/api";
import type { DateRange } from "@repo/design_system/lib/report/dates";
import { labParams } from "@/lib/vl/labs";
import { tatSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TatByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, codes: string[], token: string | null) =>
  vlGetList<TatByMonth>(ENDPOINT, labParams(range, codes), token);

export const toChart = (rows: TatByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: tatSeries(rows, locale),
});

export const toExcel = (rows: TatByMonth[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), tr(locale, "Tempo Resposta", "Turnaround Time"));
