import type { Locale } from "@repo/design_system/i18n/locale";
import { genderSeries } from "@/lib/vl/series";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import type { GenderByFacility } from "@/lib/vl/types";

export const toChart = (rows: GenderByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility),
  series: genderSeries(rows, locale),
});

export const toExcel = (rows: GenderByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), levelLabel);
