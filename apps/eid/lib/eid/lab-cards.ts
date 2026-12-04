import { eidGetList } from "@/lib/eid/api";
import { uniqueLabLabels } from "@/lib/eid/lab-labels";
import { tatSeries, RESULT_COLORS } from "@/lib/eid/series";
import type { LabCodes, TatByLab, TestedByLab } from "@/lib/eid/types";
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import type { LabLevel } from "@repo/design_system/lib/report/lab-drill";
import type { Params } from "@repo/design_system/lib/report/params";
import { num } from "@repo/design_system/lib/report/format";
import { chartToSheet, type ChartModel, type Series } from "@repo/design_system/lib/report/series";
import { tr, type Locale } from "@repo/design_system/i18n/locale";

/** Excel corner cell per drill level. */
export const LEVEL_LABELS: Record<LabLevel, string> = {
  lab: "Laboratório",
  province: "Província",
  district: "Distrito",
  health_facility: "Unidade Sanitária",
};
export const LEVEL_LABELS_EN: Record<LabLevel, string> = {
  lab: "Laboratory",
  province: "Province",
  district: "District",
  health_facility: "Health Facility",
};
/** The Excel corner cell of `level` in `locale`. */
export const levelLabel = (level: LabLevel, locale: Locale = "pt"): string => tr(locale, LEVEL_LABELS[level], LEVEL_LABELS_EN[level]);

/**
 * Request builder of the lab cards. `extra` (the card's params plus, with a drill, the drill's) goes after
 * `interval_dates`. The chosen lab codes are added unless the drill already sent `lab_code`
 * (it includes the chosen labs, or the clicked lab's code).
 */
export const labFetch =
  <Row>(endpoint: string) =>
  async (range: DateRange, codes: string[], token: string | null, extra: Params = {}) =>
    labelRows(
      await eidGetList<Row>(
        endpoint,
        { interval_dates: intervalParam(range), ...extra, ...(extra.lab_code || codes.length === 0 ? {} : { lab_code: codes }) },
        token,
      ),
    );

/** Positivo = positive, Negativo = total − positive (never below 0; ✱7). */
export const testedSeries = (rows: { total: number; positive: number }[], locale: Locale = "pt"): Series[] => [
  { name: tr(locale, "Positivo", "Positive"), color: RESULT_COLORS.positive, data: rows.map((r) => num(r.positive)) },
  { name: tr(locale, "Negativo", "Negative"), color: RESULT_COLORS.negative, data: rows.map((r) => Math.max(0, num(r.total) - num(r.positive))) },
];

/**
 * The bar label: the lab at lab level (`testing_facility`), the requesting province/district/facility below.
 * `label` is set by `labelRows` when a lab name repeats (see `uniqueLabLabels`).
 */
type Named = LabCodes & { testing_facility?: string | null; requesting_facility?: string | null; label?: string };
const baseLabel = (r: Named): string => r.requesting_facility || r.testing_facility || "";
export const labelOf = (r: Named): string => r.label || baseLabel(r);
export const codeOf = (r: Named): string | undefined => r.testing_facility_code || undefined;

/** The labels of `rows` (rows with no name already filtered out), with "(code)" on repeated lab names. */
export const labelsOf = (rows: Named[]): string[] => uniqueLabLabels(rows, baseLabel, (r) => r.testing_facility_code);

/** Gives each row whose lab name repeats its disambiguated `label`, so `labelOf` matches the bar label on click. Other rows are returned as they are. */
export const labelRows = <Row>(rows: Row[]): Row[] => {
  const labels = labelsOf(rows as Named[]);
  return rows.map((r, i) => (labels[i] === baseLabel(r as Named) ? r : { ...r, label: labels[i] }));
};

export const toTestedChart = (all: TestedByLab[], locale: Locale = "pt"): ChartModel => {
  // A row with no name would be a null category, which crashes ApexCharts.
  const rows = all.filter((r) => baseLabel(r));
  return { labels: labelsOf(rows), series: testedSeries(rows, locale) };
};

export const toTestedExcel = (rows: TestedByLab[], level: LabLevel = "lab", locale: Locale = "pt") =>
  chartToSheet(toTestedChart(rows, locale), levelLabel(level, locale));

/** Average days per TAT segment, one bar per lab (or province/district/facility when drilled). */
export const toTatChart = (all: TatByLab[], locale: Locale = "pt"): ChartModel => {
  const rows = all.filter((r) => baseLabel(r));
  return { labels: labelsOf(rows), series: tatSeries(rows, locale) };
};

/**
 * One row per bar. Not transposed like the other cards' sheets (one row per series): the Província/Distrito
 * columns belong to each bar, so each bar stays a row. Below lab level the rows carry `province`/`district` (the API adds them), so the sheet
 * gets "Província"/"Distrito" columns after the first one, when any row has a value for them.
 */
export const toTatExcel = (all: TatByLab[], level: LabLevel = "lab", locale: Locale = "pt") => {
  const rows = all.filter((r) => baseLabel(r));
  const chart = toTatChart(rows, locale);
  const extras = [
    { header: tr(locale, "Província", "Province"), value: (r: TatByLab) => r.province ?? "" },
    { header: tr(locale, "Distrito", "District"), value: (r: TatByLab) => r.district ?? "" },
  ].filter((e) => rows.some((r) => e.value(r)));
  return {
    header: [levelLabel(level, locale), ...extras.map((e) => e.header), ...chart.series.map((s) => s.name)],
    rows: rows.map((r, i) => [chart.labels[i], ...extras.map((e) => e.value(r)), ...chart.series.map((s) => s.data[i])]),
  };
};
