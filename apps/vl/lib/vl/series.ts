import { num } from "@repo/design_system/lib/report/format";
import type { Series } from "@repo/design_system/lib/report/series";
import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import type { CvCounts, GenderCounts, TatValues } from "./types";

export const TAT_SEGMENTS: { key: keyof TatValues; name: Localized; color: string }[] = [
  { key: "collection_reception", name: { pt: "Colheita à Recepção", en: "Collection to Reception" }, color: "#fb8c00" },
  { key: "reception_registration", name: { pt: "Recepção ao Registo", en: "Reception to Registration" }, color: "#ef5350" },
  { key: "registration_analysis", name: { pt: "Registo à Análise", en: "Registration to Analysis" }, color: "#6B53C6" },
  { key: "analysis_validation", name: { pt: "Análise à Validação", en: "Analysis to Validation" }, color: "#00b000" },
];

export const tatSeries = (rows: TatValues[], locale: Locale = "pt"): Series[] =>
  TAT_SEGMENTS.map((segment) => ({
    name: tr(locale, segment.name),
    color: segment.color,
    data: rows.map((row) => num(row[segment.key])),
  }));

export const cvSeries = (rows: CvCounts[], locale: Locale = "pt"): Series[] => [
  { name: tr(locale, "CV > 1000", "VL > 1000"), color: "#fb8c00", data: rows.map((r) => num(r.not_suppressed)) },
  { name: tr(locale, "CV < 1000", "VL < 1000"), color: "#ef5350", data: rows.map((r) => num(r.suppressed)) },
];

export function genderSeries(rows: GenderCounts[], locale: Locale = "pt"): Series[] {
  const men = tr(locale, "Homens", "Men");
  const women = tr(locale, "Mulheres", "Women");
  const vl = tr(locale, "CV", "VL");
  return [
    { name: `${men} (${vl} < 1000)`, group: men, color: "#00b000", data: rows.map((r) => num(r.male_suppressed)) },
    { name: `${men} (${vl} > 1000)`, group: men, color: "rgba(0,176,0,0.4)", data: rows.map((r) => num(r.male_not_suppressed)) },
    { name: `${women} (${vl} < 1000)`, group: women, color: "#e74c3c", data: rows.map((r) => num(r.female_suppressed)) },
    { name: `${women} (${vl} > 1000)`, group: women, color: "rgba(231,76,60,0.4)", data: rows.map((r) => num(r.female_not_suppressed)) },
  ];
}

const TAT_DESCRIPTIONS: Record<keyof TatValues, Localized> = {
  collection_reception: { pt: "Dias médios entre a colheita e a recepção.", en: "Average days between collection and reception." },
  reception_registration: { pt: "Dias médios entre a recepção e o registo.", en: "Average days between reception and registration." },
  registration_analysis: { pt: "Dias médios entre o registo e a análise.", en: "Average days between registration and analysis." },
  analysis_validation: { pt: "Dias médios entre a análise e a validação.", en: "Average days between analysis and validation." },
};

/** The four TAT stages as a docs legend (label, colour, description). */
export const tatDocsLegend = (locale: Locale = "pt") =>
  TAT_SEGMENTS.map((segment) => ({
    label: tr(locale, segment.name),
    color: segment.color,
    description: tr(locale, TAT_DESCRIPTIONS[segment.key]),
  }));
