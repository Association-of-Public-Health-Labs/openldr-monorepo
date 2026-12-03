import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { monthHeader, monthLabelFor } from "@/lib/vl/i18n";
import { chartToSheet, singleSeries, type ChartModel } from "@repo/design_system/lib/report/series";
import type { RejectedByMonth } from "@/lib/vl/types";

export const toChart = (rows: RejectedByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: singleSeries(tr(locale, "Amostras Rejeitadas", "Rejected Samples"), "#ef5350", rows.map((r) => r.total)),
});

export const toExcel = (rows: RejectedByMonth[], _levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), monthHeader(locale));
