import type { Locale } from "@repo/design_system/i18n/locale";
import { cvSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TestedByFacility } from "@/lib/vl/types";

export const toChart = (rows: TestedByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility),
  series: cvSeries(rows, locale),
});

export const toExcel = (rows: TestedByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), levelLabel);
