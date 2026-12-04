import type { Locale } from "@repo/design_system/i18n/locale";
import { monthHeader, monthLabelFor } from "@/lib/vl/i18n";
import { vlGetList } from "@/lib/vl/api";
import type { DateRange } from "@repo/design_system/lib/report/dates";
import { labParams } from "@/lib/vl/labs";
import { cvSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TestedByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, codes: string[], token: string | null) =>
  vlGetList<TestedByMonth>(ENDPOINT, labParams(range, codes), token);

export const toChart = (rows: TestedByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: cvSeries(rows, locale),
});

export const toExcel = (rows: TestedByMonth[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), monthHeader(locale));
