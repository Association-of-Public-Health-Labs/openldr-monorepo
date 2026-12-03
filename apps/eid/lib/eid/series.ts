import { num } from "@repo/design_system/lib/report/format";
import type { Series } from "@repo/design_system/lib/report/series";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import type {
  EquipmentKey,
  LabType,
  RejectionKey,
  TatBracketKey,
  TatKey,
} from "./types";

/** A series of a fixed list: `label` is the Portuguese name, `en` the English one. */
export type SeriesItem<K extends string> = { key: K; label: string; en: string; color: string };

/** The item's name in `locale`. */
export const labelIn = (item: { label: string; en?: string }, locale: Locale = "pt"): string => tr(locale, item.label, item.en);

/** EID brand colour: map shading, KPI accents and one chart series (Testadas). Never on two series of the same chart. */
export const EID_PRIMARY = "#fda92d";
/** Second series colour next to EID_PRIMARY (Negativo, Convencional). */
export const EID_SECONDARY = "#3987e5";

// Colours are the dataviz-skill categorical steps (dark-mode steps, which also pass in
// light mode as one flat hex per series). The last two TAT segments keep VL's tokens
// for the same analysis stages. Validated with scripts/validate_palette.js, both modes.
export const TAT_SEGMENTS: SeriesItem<TatKey>[] = [
  { key: "collection_hub_reception", label: "Colheita na US a Recepção no Hub", en: "HF Collection to Hub Reception", color: "#3987e5" },
  { key: "hub_reception_hub_registration", label: "Recepção ao Registo no Hub", en: "Hub Reception to Hub Registration", color: "#d95926" },
  { key: "hub_registration_lab_reception", label: "Registo no Hub a Recepção no Lab", en: "Hub Registration to Lab Reception", color: "#199e70" },
  { key: "lab_reception_lab_registration", label: "Recepção no Lab ao Registo no Lab", en: "Lab Reception to Lab Registration", color: "#c98500" },
  { key: "lab_registration_analysis", label: "Registo à Análise", en: "Registration to Analysis", color: "#6B53C6" },
  { key: "analysis_validation", label: "Análise à Validação", en: "Analysis to Validation", color: "#00b000" },
];

/**
 * Results colours: red = positive, green = negative, on every EID chart that shows results.
 * The green is the TRL "<7 dias" green (user request); the pair passes every dataviz validator check in light and dark mode.
 */
export const RESULT_COLORS = { positive: "#e85d50", negative: "#199e70" } as const;

export const TAT_BRACKETS: SeriesItem<TatBracketKey>[] = [
  { key: "lt_7", label: "<7 dias", en: "<7 days", color: RESULT_COLORS.negative },
  { key: "between_7_15", label: "7-15 dias", en: "7-15 days", color: "#3987e5" },
  { key: "between_16_21", label: "16-21 dias", en: "16-21 days", color: "#c98500" },
  { key: "gt_21", label: ">21 dias", en: ">21 days", color: "#d55181" },
  { key: "no_dates", label: "Sem datas", en: "No dates", color: "#8a8a85" },
];

export const REJECTION_REASONS: SeriesItem<RejectionKey>[] = [
  { key: "repeat_test", label: "Repetir Teste", en: "Repeat Test", color: "#3987e5" },
  { key: "insufficient_sample", label: "Amostra Insuficiente", en: "Insufficient Sample", color: "#d95926" },
  { key: "request_without_sample", label: "Requisição Sem Amostra", en: "Request Without Sample", color: "#199e70" },
  { key: "technical_problems", label: "Problemas Técnicos", en: "Technical Problems", color: "#c98500" },
  { key: "overlapping_blood", label: "Sangue Sobreposto", en: "Overlapping Blood", color: "#d55181" },
  { key: "duplicate_registration", label: "Registo Duplicado", en: "Duplicate Registration", color: "#008300" },
  { key: "misidentified_sample", label: "Amostra Mal Identificada", en: "Misidentified Sample", color: "#9085e9" },
  { key: "sample_over_30_days", label: "Amostra com +30 dias de Colheita", en: "Sample 30+ Days After Collection", color: "#e66767" },
  { key: "other", label: "Outros Motivos", en: "Other Reasons", color: "#8a8a85" },
];

export const EQUIPMENT_GROUPS: SeriesItem<EquipmentKey>[] = [
  { key: "CAPCTM", label: "CAPCTM", en: "CAPCTM", color: "#3987e5" },
  { key: "ALINITY", label: "ALINITY", en: "ALINITY", color: "#d95926" },
  { key: "M2000", label: "M2000", en: "M2000", color: "#199e70" },
  { key: "C6800", label: "C6800", en: "C6800", color: "#c98500" },
  { key: "PANTHER", label: "PANTHER", en: "PANTHER", color: "#d55181" },
  { key: "MPIMA", label: "MPIMA", en: "MPIMA", color: "#008300" },
  { key: "MANUAL", label: "Manual", en: "Manual", color: "#9085e9" },
];

export const LAB_TYPE_TABS: { value: LabType; label: string }[] = [
  { value: "conventional", label: "Convencional" },
  { value: "poc", label: "PoC" },
];

/** Lab type names, for display. */
export const LAB_TYPE_LABELS: Record<LabType, Localized> = {
  conventional: { pt: "Convencional", en: "Conventional" },
  poc: { pt: "PoC", en: "PoC" },
};

/** LAB_TYPE_TABS in `locale`. */
export const labTypeTabs = (locale: Locale = "pt"): { value: LabType; label: string }[] =>
  LAB_TYPE_TABS.map((tab) => ({ value: tab.value, label: tr(locale, LAB_TYPE_LABELS[tab.value]) }));

const toSeries = <K extends string, R>(
  list: SeriesItem<K>[],
  rows: R[],
  value: (row: R, key: K) => number | null | undefined,
  locale: Locale,
): Series[] =>
  list.map((item) => ({
    name: labelIn(item, locale),
    color: item.color,
    data: rows.map((row) => num(value(row, item.key))),
  }));

/** Month rows and lab rows alike: only the segment keys are read. */
export const tatSeries = (rows: Record<TatKey, number | null>[], locale: Locale = "pt"): Series[] =>
  toSeries(TAT_SEGMENTS, rows, (r, k) => r[k], locale);

export const bracketSeries = (rows: Record<TatBracketKey, number>[], locale: Locale = "pt"): Series[] =>
  toSeries(TAT_BRACKETS, rows, (r, k) => r[k], locale);

export const rejectionSeries = (rows: Record<RejectionKey, number>[], locale: Locale = "pt"): Series[] =>
  toSeries(REJECTION_REASONS, rows, (r, k) => r[k], locale);

export const equipmentSeries = (rows: Record<EquipmentKey, number>[], locale: Locale = "pt"): Series[] =>
  toSeries(EQUIPMENT_GROUPS, rows, (r, k) => r[k], locale);

/**
 * Gender colours (ruling C2): the legacy blue / red families, with the lightness moved so the set passes the
 * dataviz validator (the legacy #008FFB, #7ac6ff, #FF4560, #FF7A91 failed the band and the normal-vision floor).
 * Positive is the dark step, negative the light step of the same hue.
 */

/** Gender cards: the same result colours for both sexes; the stack (Masculino / Feminino) tells the sex. */
export const GENDER_COLORS = {
  malePositive: RESULT_COLORS.positive,
  maleNegative: RESULT_COLORS.negative,
  femalePositive: RESULT_COLORS.positive,
  femaleNegative: RESULT_COLORS.negative,
} as const;

type GenderCounts = { male_positive: number | null; male_negative: number | null; female_positive: number | null; female_negative: number | null };

/** Two stacks (Masculino, Feminino), each Positivos then Negativos. */
export const GENDER_SERIES_LABELS = {
  malePositive: { pt: "Masculinos Positivos", en: "Male Positive" },
  maleNegative: { pt: "Masculinos Negativos", en: "Male Negative" },
  femalePositive: { pt: "Femininos Positivos", en: "Female Positive" },
  femaleNegative: { pt: "Femininos Negativos", en: "Female Negative" },
  male: { pt: "Masculino", en: "Male" },
  female: { pt: "Feminino", en: "Female" },
} as const satisfies Record<string, Localized>;

export const genderSeries = (rows: GenderCounts[], locale: Locale = "pt"): Series[] => {
  const l = (key: keyof typeof GENDER_SERIES_LABELS) => tr(locale, GENDER_SERIES_LABELS[key]);
  return [
    { name: l("malePositive"), group: l("male"), color: GENDER_COLORS.malePositive, data: rows.map((r) => num(r.male_positive)) },
    { name: l("maleNegative"), group: l("male"), color: GENDER_COLORS.maleNegative, data: rows.map((r) => num(r.male_negative)) },
    { name: l("femalePositive"), group: l("female"), color: GENDER_COLORS.femalePositive, data: rows.map((r) => num(r.female_positive)) },
    { name: l("femaleNegative"), group: l("female"), color: GENDER_COLORS.femaleNegative, data: rows.map((r) => num(r.female_negative)) },
  ];
};
