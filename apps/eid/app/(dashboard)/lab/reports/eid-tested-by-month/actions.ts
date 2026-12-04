import type { TestedByMonth } from "@/lib/eid/types";
import { labFetch, testedSeries } from "@/lib/eid/lab-cards";
import { monthLabel } from "@repo/design_system/lib/report/dates";
import type { Params } from "@repo/design_system/lib/report/params";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { ENDPOINT, TAB_LABELS, type TestedTab } from "./constants";

export const fetchData = labFetch<TestedByMonth>(ENDPOINT);

export const extraParamsFor = (tab: TestedTab): Params => (tab === "all" ? {} : { lab_type: tab });

/** The legacy suffix on the title: " (Convencional)" / " (PoC)". */
export const titleSuffixFor = (tab: TestedTab, locale: Locale = "pt"): string => (tab === "all" ? "" : ` (${tr(locale, TAB_LABELS[tab])})`);

export const toChart = (rows: TestedByMonth[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => monthLabel(r.year, r.month, locale)),
  series: testedSeries(rows, locale),
});

export const toExcel = (rows: TestedByMonth[], locale: Locale = "pt") => chartToSheet(toChart(rows, locale), tr(locale, "Mês", "Month"));
