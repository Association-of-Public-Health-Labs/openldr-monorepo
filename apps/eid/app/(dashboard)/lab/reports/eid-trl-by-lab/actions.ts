import { bracketSeries } from "@/lib/eid/series";
import { categoryParams, titleFor } from "@/lib/eid/tat-segment";
import { uniqueLabLabels } from "@/lib/eid/lab-labels";
import { labFetch, levelLabel } from "@/lib/eid/lab-cards";
import type { Locale } from "@repo/design_system/i18n/locale";
import type { TatBracketsByLab } from "@/lib/eid/types";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import { ENDPOINT } from "./constants";

export { titleFor };

/** Segment 0 is the API default, so the first request is the cache seed {interval_dates}. */
export const extraParamsFor = categoryParams;

export const fetchData = labFetch<TatBracketsByLab>(ENDPOINT);

export const toChart = (all: TatBracketsByLab[], locale: Locale = "pt"): ChartModel => {
  // A row with no name would be a null category, which crashes ApexCharts.
  const rows = all.filter((r) => r.testing_facility);
  return { labels: uniqueLabLabels(rows, (r) => r.testing_facility as string, (r) => r.testing_facility_code), series: bracketSeries(rows, locale) };
};

export const toExcel = (rows: TatBracketsByLab[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), levelLabel("lab", locale));
