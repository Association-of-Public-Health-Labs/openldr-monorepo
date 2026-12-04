import type { Locale } from "@repo/design_system/i18n/locale";
import { monthHeader, monthLabelFor } from "@/lib/vl/i18n";
import { tatSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TatByMonth } from "@/lib/vl/types";

export const toChart = (rows: TatByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: tatSeries(rows, locale),
});

export const toExcel = (rows: TatByMonth[], _levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), monthHeader(locale));
