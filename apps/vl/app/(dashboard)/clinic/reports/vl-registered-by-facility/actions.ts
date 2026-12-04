import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { chartToSheet, singleSeries, type ChartModel } from "@repo/design_system/lib/report/series";
import type { RegisteredByFacility } from "@/lib/vl/types";

export const toChart = (rows: RegisteredByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility),
  series: singleSeries(tr(locale, "Amostras Registadas", "Registered Samples"), "#ef5350", rows.map((r) => r.total)),
});

export const toExcel = (rows: RegisteredByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(toChart(rows, locale), levelLabel);
