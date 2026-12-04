import type { Locale } from "@repo/design_system/i18n/locale";
import { monthHeader, monthLabelFor } from "@/lib/vl/i18n";
import { genderSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { GenderByMonth } from "@/lib/vl/types";

export const toChart = (rows: GenderByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabelFor(r.year, r.month, locale)),
  series: genderSeries(rows, locale),
});

export const toExcel = (rows: GenderByMonth[], _levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), monthHeader(locale));
