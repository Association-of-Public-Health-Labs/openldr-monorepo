import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import type { ExcelSheet } from "@repo/design_system/lib/report/export/excel";
import { sum } from "@repo/design_system/lib/report/format";
import type { ChartModel } from "@repo/design_system/lib/report/series";
import type { TestReasonByFacility } from "@/lib/vl/types";
import { PIE_COLORS } from "./constants";

const LABELS: Localized[] = [
  { pt: "Motivo não especificado", en: "Reason not specified" },
  { pt: "Rotina", en: "Routine" },
  { pt: "Falência Terapêutica", en: "Treatment Failure" },
];

/** The API returns one row per location; the legacy card showed national totals of 3 reasons. */
export const toChart = (rows: TestReasonByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: LABELS.map((label) => tr(locale, label)),
  series: [
    {
      name: tr(locale, "Amostras", "Samples"),
      color: PIE_COLORS[0],
      data: [
        sum(rows.map((r) => r.reason_not_specified)),
        sum(rows.map((r) => r.routine)),
        sum(rows.map((r) => r.treatment_failure)),
      ],
    },
  ],
});

export function toExcel(rows: TestReasonByFacility[], _levelLabel: string, locale: Locale = "pt"): ExcelSheet {
  const chart = toChart(rows, locale);
  return { header: ["", ...chart.labels], rows: [[chart.series[0].name, ...chart.series[0].data]] };
}
