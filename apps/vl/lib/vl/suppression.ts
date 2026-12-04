import type { Locale } from "@repo/design_system/i18n/locale";

/** Suppression rate and colour bands for the suppression map (see the map spec §4.2). */
export type SuppressionCounts = { suppressed: number; not_suppressed: number };

export type SuppressionBand = {
  id: "low" | "mid" | "good" | "target" | "none";
  /** Portuguese label (the default). */
  label: string;
  /** English label. */
  labelEn: string;
  color: string;
};

// One hue, the VL green, mixed with white: the darker the shade, the higher the suppression
// (100%, 64%, 40% and 20% of #00B000).
const TARGET: SuppressionBand = { id: "target", label: "Meta (≥95%)", labelEn: "Target (≥95%)", color: "#00B000" };
const GOOD: SuppressionBand = { id: "good", label: "Boa (90–94%)", labelEn: "Good (90–94%)", color: "#5CCC5C" };
const MID: SuppressionBand = { id: "mid", label: "Média (80–89%)", labelEn: "Medium (80–89%)", color: "#99DF99" };
const LOW: SuppressionBand = { id: "low", label: "Baixa (<80%)", labelEn: "Low (<80%)", color: "#CCEFCC" };
export const NO_DATA: SuppressionBand = { id: "none", label: "Sem dados", labelEn: "No data", color: "#C4CDD5" };

/** Legend order. */
export const SUPPRESSION_BANDS: SuppressionBand[] = [TARGET, GOOD, MID, LOW, NO_DATA];

/** The band's label in a language. */
export const bandLabel = (band: SuppressionBand, locale: Locale = "pt"): string => (locale === "en" ? band.labelEn : band.label);

export function suppressionRate(row: SuppressionCounts | undefined): number | null {
  if (!row) return null;
  const withResult = row.suppressed + row.not_suppressed;
  return withResult > 0 ? (100 * row.suppressed) / withResult : null;
}

/** Band from the unrounded rate. */
export function suppressionBand(rate: number | null): SuppressionBand {
  if (rate === null) return NO_DATA;
  if (rate >= 95) return TARGET;
  if (rate >= 90) return GOOD;
  if (rate >= 80) return MID;
  return LOW;
}

export const formatRate = (rate: number | null): string => (rate === null ? "—" : `${rate.toFixed(1)}%`);
