import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { vlGetList } from "@/lib/vl/api";
import type { DateRange } from "@repo/design_system/lib/report/dates";
import { labParams, withLab } from "@/lib/vl/labs";
import { chartToSheet, singleSeries, type ChartModel } from "@repo/design_system/lib/report/series";
import type { RejectedByLab } from "@/lib/vl/types";
import { ENDPOINT } from "./constants";

export const fetchData = (range: DateRange, codes: string[], token: string | null) =>
  vlGetList<RejectedByLab>(ENDPOINT, labParams(range, codes), token);

export const toChart = (all: RejectedByLab[], locale: Locale = "pt"): ChartModel => {
  const rows = withLab(all);
  return {
    labels: rows.map((r) => r.testing_facility),
    series: singleSeries(tr(locale, "Amostras Rejeitadas", "Rejected Samples"), "#ef5350", rows.map((r) => r.total)),
  };
};

export const toExcel = (rows: RejectedByLab[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), tr(locale, "Laboratório", "Laboratory"));
