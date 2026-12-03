import { num } from "@repo/design_system/lib/report/format";
import { monthLabel } from "@repo/design_system/lib/report/dates";
import { chartToSheet, type ChartModel } from "@repo/design_system/lib/report/series";
import { bracketSeries, EID_PRIMARY, EID_SECONDARY, genderSeries, rejectionSeries, tatSeries } from "./series";
import { withTotalRow } from "./stacked-cards";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import type { TatAvgByFacility, TatAvgByFacilityByMonth, TatDaysByFacility, TatDaysByFacilityByMonth, GenderByFacility, GenderByFacilityByMonth, Month, RegisteredByFacility, RejectedByFacility, RegisteredByFacilityByMonth, TestedByFacility, TestedByFacilityByMonth } from "./types";

type Split = { conventional: number; poc: number };
type TestedSplit = Split & { positive: number; negative: number };

/** Grouped (not stacked) Convencional / PoC columns (ruling C1). */
const splitSeries = (rows: Split[], locale: Locale) => [
  { name: tr(locale, "Convencional", "Conventional"), color: EID_SECONDARY, data: rows.map((r) => num(r.conventional)) },
  { name: "PoC", color: EID_PRIMARY, data: rows.map((r) => num(r.poc)) },
];

const MONTH = (locale: Locale) => tr(locale, "Mês", "Month");

const monthLabels = (rows: Month[], locale: Locale) => rows.map((r) => monthLabel(r.year, r.month, locale));

/** The tested cards plot only the split; Positivas and Negativas go to the Excel (ruling C1). */
const withResult = (chart: ChartModel, rows: TestedSplit[], corner: string, locale: Locale) => {
  const sheet = chartToSheet(chart, corner);
  sheet.rows.push(
    [tr(locale, "Positivas", "Positive"), ...rows.map((r) => num(r.positive))],
    [tr(locale, "Negativas", "Negative"), ...rows.map((r) => num(r.negative))],
  );
  return sheet;
};

export const registeredChart = (rows: RegisteredByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility ?? ""),
  series: splitSeries(rows, locale),
});
export const registeredExcel = (rows: RegisteredByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(registeredChart(rows, locale), levelLabel);

export const registeredMonthChart = (rows: RegisteredByFacilityByMonth[], locale: Locale = "pt"): ChartModel => ({ labels: monthLabels(rows, locale), series: splitSeries(rows, locale) });
export const registeredMonthExcel = (rows: RegisteredByFacilityByMonth[], locale: Locale = "pt") => chartToSheet(registeredMonthChart(rows, locale), MONTH(locale));

export const testedChart = (rows: TestedByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility ?? ""),
  series: splitSeries(rows, locale),
});
export const testedExcel = (rows: TestedByFacility[], levelLabel: string, locale: Locale = "pt") => withResult(testedChart(rows, locale), rows, levelLabel, locale);

export const testedMonthChart = (rows: TestedByFacilityByMonth[], locale: Locale = "pt"): ChartModel => ({ labels: monthLabels(rows, locale), series: splitSeries(rows, locale) });
export const testedMonthExcel = (rows: TestedByFacilityByMonth[], locale: Locale = "pt") => withResult(testedMonthChart(rows, locale), rows, MONTH(locale), locale);

/** Rejected by place (facility rule, R20): nine reasons, then the API `total`, which can exceed their sum (R10). */
export const rejectedFacilityChart = (rows: RejectedByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility ?? ""),
  series: rejectionSeries(rows, locale),
});
export const rejectedFacilityExcel = (rows: RejectedByFacility[], levelLabel: string, locale: Locale = "pt") =>
  withTotalRow(rejectedFacilityChart(rows, locale), levelLabel, "Total", rows.map((r) => num(r.total)));

/** Two stacks, Masculino and Feminino (ruling C2). */
export const genderChart = (rows: GenderByFacility[], locale: Locale = "pt"): ChartModel => ({
  labels: rows.map((r) => r.requesting_facility ?? ""),
  series: genderSeries(rows, locale),
});
export const genderExcel = (rows: GenderByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(genderChart(rows, locale), levelLabel);

export const genderMonthChart = (rows: GenderByFacilityByMonth[], locale: Locale = "pt"): ChartModel => ({ labels: monthLabels(rows, locale), series: genderSeries(rows, locale) });
export const genderMonthExcel = (rows: GenderByFacilityByMonth[], locale: Locale = "pt") => chartToSheet(genderMonthChart(rows, locale), MONTH(locale));

/** Average days per segment, stacked in chain order (legacy 9, 10). */
export const tatAvgChart = (rows: TatAvgByFacility[], locale: Locale = "pt"): ChartModel => ({ labels: rows.map((r) => r.requesting_facility ?? ""), series: tatSeries(rows, locale) });
export const tatAvgExcel = (rows: TatAvgByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(tatAvgChart(rows, locale), levelLabel);
export const tatAvgMonthChart = (rows: TatAvgByFacilityByMonth[], locale: Locale = "pt"): ChartModel => ({ labels: monthLabels(rows, locale), series: tatSeries(rows, locale) });
export const tatAvgMonthExcel = (rows: TatAvgByFacilityByMonth[], locale: Locale = "pt") => chartToSheet(tatAvgMonthChart(rows, locale), MONTH(locale));

/** Samples per day bracket for one chosen segment (legacy 11, 12). */
export const tatDaysChart = (rows: TatDaysByFacility[], locale: Locale = "pt"): ChartModel => ({ labels: rows.map((r) => r.requesting_facility ?? ""), series: bracketSeries(rows, locale) });
export const tatDaysExcel = (rows: TatDaysByFacility[], levelLabel: string, locale: Locale = "pt") => chartToSheet(tatDaysChart(rows, locale), levelLabel);
export const tatDaysMonthChart = (rows: TatDaysByFacilityByMonth[], locale: Locale = "pt"): ChartModel => ({ labels: monthLabels(rows, locale), series: bracketSeries(rows, locale) });
export const tatDaysMonthExcel = (rows: TatDaysByFacilityByMonth[], locale: Locale = "pt") => chartToSheet(tatDaysMonthChart(rows, locale), MONTH(locale));
