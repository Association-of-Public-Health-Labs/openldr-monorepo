import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { monthHeader, monthLabelFor } from "@/lib/vl/i18n";
import { vlGetList } from "@/lib/vl/api";
import type { DateRange } from "@repo/design_system/lib/report/dates";
import { labParams } from "@/lib/vl/labs";
import { chartToSheet, singleSeries, type ChartModel } from "@repo/design_system/lib/report/series";
import type { RejectedByMonth } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, codes: string[], token: string | null) =>
  vlGetList<RejectedByMonth>(ENDPOINT, labParams(range, codes), token);

export const toChart = (rows: RejectedByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: singleSeries(tr(locale, "Amostras Rejeitadas", "Rejected Samples"), "#fb8c00", rows.map((r) => r.total)),
});

export const toExcel = (rows: RejectedByMonth[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), monthHeader(locale));
