import type { Locale } from "@repo/design_system/i18n/locale";
import { tatSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { TatByFacility } from "@/lib/vl/types";

export const toChart = (rows: TatByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility),
  series: tatSeries(rows, locale),
});

export const toExcel = (rows: TatByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), levelLabel);
