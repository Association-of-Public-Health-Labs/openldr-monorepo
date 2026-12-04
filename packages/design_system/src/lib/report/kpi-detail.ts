import { monthLabel } from "./dates";
import type { Locale } from "../../i18n/locale";
import { mean, pct, sum, trendOf, type MonthPair } from "./format";
import type { Cell, ExcelSheet } from "./export/excel";

/** What a KPI tile measures: a count of samples, a rate (%) or a duration (days). */
export type KpiKind = "count" | "rate" | "days";

type Month = { year: number; month: number };

export type KpiDetailInput = {
  kind: KpiKind;
  /** One per bar, aligned with `data`. */
  months: Month[];
  data: number[];
  /** The tile's headline value, as the tile computes it. */
  value: number;
  /** The tile's trend pair (unrounded for a rate). */
  trend: MonthPair | null;
  format: (value: number) => string;
  /** Window start (ISO): its month is partial unless the window starts on the 1st. */
  start?: string;
  /** A count read as a share of another count over the period ("% das registadas"). */
  share?: { label: string; base: number[] };
};

/** A figure for the drawer's summary strip. */
export type KpiFigure = { label: string; value: string; note?: string };

const DASH = "—";

/**
 * Positions of the complete months: not the current month (still filling up, as `completeMonths`)
 * and not a first month the window starts part-way through.
 */
export function completeIndices(months: Month[], today = new Date(), start?: string): number[] {
  const current = today.getFullYear() * 12 + today.getMonth() + 1;
  const [sy, sm, sd] = (start ?? "").slice(0, 10).split("-").map(Number);
  const partialStart = start && sd > 1 ? sy * 12 + sm : null;
  return months.flatMap((m, i) => {
    const key = m.year * 12 + m.month;
    return key < current && key !== partialStart ? [i] : [];
  });
}

/** Highest (or lowest) complete month; ties go to the earliest. */
type MonthValue = { value: number; label: string } | null;

function extreme(input: KpiDetailInput, indices: number[], pick: "max" | "min", locale: Locale): MonthValue {
  let best: number | null = null;
  for (const i of indices) {
    const v = input.data[i];
    if (best === null || (pick === "max" ? v > input.data[best] : v < input.data[best])) best = i;
  }
  return best === null ? null : { value: input.data[best], label: monthLabel(input.months[best].year, input.months[best].month, locale) };
}

function monthFigure(label: string, m: MonthValue, format: (v: number) => string): KpiFigure {
  return m ? { label, value: format(m.value), note: m.label } : { label, value: DASH };
}

/** The strip's figures for a tile; only complete months reach the mean, the highs and the lows. */
export function kpiFigures(input: KpiDetailInput, today = new Date(), locale: Locale = "pt"): KpiFigure[] {
  const done = completeIndices(input.months, today, input.start);
  const high = extreme(input, done, "max", locale);
  const low = extreme(input, done, "min", locale);
  const { format } = input;
  const t = (pt: string, en: string) => (locale === "en" ? en : pt);

  if (input.kind === "rate") {
    return [
      { label: t("Taxa do período", "Period rate"), value: format(input.value), note: t("média das taxas mensais", "mean of the monthly rates") },
      monthFigure(t("Melhor mês", "Best month"), high, format),
      monthFigure(t("Pior mês", "Worst month"), low, format),
      { label: t("Variação", "Change"), value: trendOf(input.trend, "points", { locale })?.value ?? DASH, note: t("vs mês anterior", "vs previous month") },
    ];
  }
  if (input.kind === "days") {
    return [
      { label: t("Média do período", "Period mean"), value: format(input.value), note: t("média dos meses", "mean of the months") },
      monthFigure(t("Mês mais rápido", "Fastest month"), low, format),
      monthFigure(t("Mês mais lento", "Slowest month"), high, format),
    ];
  }

  const figures: KpiFigure[] = [
    { label: t("Total do período", "Period total"), value: format(input.value) },
    {
      label: t("Média mensal", "Monthly mean"),
      value: done.length ? format(Math.round(mean(done.map((i) => input.data[i])))) : DASH,
      note: `${done.length} ${done.length === 1 ? t("mês completo", "complete month") : t("meses completos", "complete months")}`,
    },
    monthFigure(t("Mês mais alto", "Highest month"), high, format),
    monthFigure(t("Mês mais baixo", "Lowest month"), low, format),
  ];
  if (input.share) figures.push({ label: input.share.label, value: `${pct(sum(input.data), sum(input.share.base))}%` });
  return figures;
}

/** Excel sheet: Mês, the value, then any extra columns, one row per month. */
export function kpiSheet(
  valueHeader: string,
  labels: string[],
  data: number[],
  extra: { header: string; values: Cell[] }[] = [],
  locale: Locale = "pt",
): ExcelSheet {
  return {
    header: [locale === "en" ? "Month" : "Mês", valueHeader, ...extra.map((c) => c.header)],
    rows: labels.map((label, i) => [label, data[i] ?? null, ...extra.map((c) => c.values[i] ?? null)]),
  };
}

const MONTH_NOTE: Record<KpiKind, string> = {
  count: "da média mensal e do mês mais alto e mais baixo",
  rate: "do melhor e pior mês",
  days: "do mês mais rápido e mais lento",
};

const MONTH_NOTE_EN: Record<KpiKind, string> = {
  count: "the monthly mean and the highest and lowest months",
  rate: "the best and worst months",
  days: "the fastest and slowest months",
};

/** The tile's own sentences, then the note on incomplete months in the kind's wording. */
export function kpiDocs(kind: KpiKind, tile: string[], locale: Locale = "pt"): string[] {
  if (locale === "en") {
    return [
      ...tile,
      `The current month and the first month, when the period does not start on the 1st, are incomplete: they appear in the chart but are left out of ${MONTH_NOTE_EN[kind]}; the trend compares the last two complete months.`,
    ];
  }
  return [
    ...tile,
    `O mês em curso e o primeiro mês, quando o período não começa no dia 1, estão incompletos: aparecem no gráfico, mas ficam fora ${MONTH_NOTE[kind]}; a tendência compara os dois últimos meses completos.`,
  ];
}
