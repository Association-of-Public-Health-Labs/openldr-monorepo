import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";
import {
  EID_PRIMARY,
  EID_SECONDARY,
  EQUIPMENT_GROUPS,
  GENDER_COLORS,
  GENDER_SERIES_LABELS,
  LAB_TYPE_LABELS,
  REJECTION_REASONS,
  TAT_BRACKETS,
  TAT_SEGMENTS,
  labelIn,
} from "./series";

/** One row of a card's docs legend. */
export type LegendItem = { label: string; color: string; description: string };

const zip = (items: { label: string; en?: string; color: string }[], descriptions: Localized[], locale: Locale): LegendItem[] =>
  items.map((it, i) => ({ label: labelIn(it, locale), color: it.color, description: tr(locale, descriptions[i]) }));

/** Convencional / PoC split used by the registered and tested cards. */
export const labTypeLegend = (locale: Locale = "pt"): LegendItem[] => [
  {
    label: tr(locale, LAB_TYPE_LABELS.conventional),
    color: EID_SECONDARY,
    description: tr(locale, "Amostras com IsPoc = No.", "Samples with IsPoc = No."),
  },
  {
    label: tr(locale, LAB_TYPE_LABELS.poc),
    color: EID_PRIMARY,
    description: tr(locale, "Amostras marcadas como PoC (IsPoc = Yes).", "Samples flagged as PoC (IsPoc = Yes)."),
  },
];
export const LAB_TYPE_LEGEND: LegendItem[] = labTypeLegend();

export const genderLegend = (locale: Locale = "pt"): LegendItem[] => [
  {
    label: tr(locale, GENDER_SERIES_LABELS.malePositive),
    color: GENDER_COLORS.malePositive,
    description: tr(locale, "Sexo masculino, resultado positivo.", "Male, positive result."),
  },
  {
    label: tr(locale, GENDER_SERIES_LABELS.maleNegative),
    color: GENDER_COLORS.maleNegative,
    description: tr(locale, "Sexo masculino, resultado negativo.", "Male, negative result."),
  },
  {
    label: tr(locale, GENDER_SERIES_LABELS.femalePositive),
    color: GENDER_COLORS.femalePositive,
    description: tr(locale, "Sexo feminino, resultado positivo.", "Female, positive result."),
  },
  {
    label: tr(locale, GENDER_SERIES_LABELS.femaleNegative),
    color: GENDER_COLORS.femaleNegative,
    description: tr(locale, "Sexo feminino, resultado negativo.", "Female, negative result."),
  },
];
export const GENDER_LEGEND: LegendItem[] = genderLegend();

/** Stage descriptions of the clinic average-TAT cards. */
const TAT_SEGMENT_TEXT: Localized[] = [
  { pt: "Dias entre a colheita na unidade sanitária e a recepção no Hub.", en: "Days from collection at the health facility to reception at the Hub." },
  { pt: "Dias entre a recepção e o registo no Hub.", en: "Days from reception to registration at the Hub." },
  { pt: "Dias entre o registo no Hub e a recepção no laboratório.", en: "Days from registration at the Hub to reception at the laboratory." },
  { pt: "Dias entre a recepção e o registo no laboratório.", en: "Days from reception to registration at the laboratory." },
  { pt: "Dias entre o registo no laboratório e a análise.", en: "Days from registration at the laboratory to analysis." },
  { pt: "Dias entre a análise e a validação.", en: "Days from analysis to validation." },
];
export const tatSegmentLegend = (locale: Locale = "pt"): LegendItem[] => zip(TAT_SEGMENTS, TAT_SEGMENT_TEXT, locale);
export const TAT_SEGMENT_LEGEND: LegendItem[] = tatSegmentLegend();

/** Stage descriptions of the Sumário monthly TAT card. */
const TAT_SEGMENT_MEAN_TEXT: Localized[] = [
  { pt: "Dias médios entre a colheita e a recepção no Hub.", en: "Average days from collection to reception at the Hub." },
  { pt: "Dias médios entre a recepção e o registo no Hub.", en: "Average days from reception to registration at the Hub." },
  { pt: "Dias médios entre o registo no Hub e a recepção no laboratório.", en: "Average days from registration at the Hub to reception at the laboratory." },
  { pt: "Dias médios entre a recepção e o registo no laboratório.", en: "Average days from reception to registration at the laboratory." },
  { pt: "Dias médios entre o registo e a análise.", en: "Average days from registration to analysis." },
  { pt: "Dias médios entre a análise e a validação.", en: "Average days from analysis to validation." },
];
export const tatSegmentMeanLegend = (locale: Locale = "pt"): LegendItem[] => zip(TAT_SEGMENTS, TAT_SEGMENT_MEAN_TEXT, locale);
export const TAT_SEGMENT_MEAN_LEGEND: LegendItem[] = tatSegmentMeanLegend();

const TAT_BRACKET_TEXT: Localized[] = [
  { pt: "Amostras em que a etapa demorou menos de 7 dias.", en: "Samples where the stage took less than 7 days." },
  { pt: "Amostras em que a etapa demorou entre 7 e 15 dias.", en: "Samples where the stage took between 7 and 15 days." },
  { pt: "Amostras em que a etapa demorou entre 16 e 21 dias.", en: "Samples where the stage took between 16 and 21 days." },
  { pt: "Amostras em que a etapa demorou mais de 21 dias.", en: "Samples where the stage took more than 21 days." },
  { pt: "Amostras em que falta uma das duas datas da etapa.", en: "Samples missing one of the two dates of the stage." },
];
export const tatBracketLegend = (locale: Locale = "pt"): LegendItem[] => zip(TAT_BRACKETS, TAT_BRACKET_TEXT, locale);
export const TAT_BRACKET_LEGEND: LegendItem[] = tatBracketLegend();

const EQUIPMENT_TEXT: Localized[] = [
  { pt: "Códigos ALINA, AL-IM, ALINB, ALIND e ALINK.", en: "Codes ALINA, AL-IM, ALINB, ALIND and ALINK." },
  { pt: "Códigos ALNTA, ALNTY e ALNTB.", en: "Codes ALNTA, ALNTY and ALNTB." },
  { pt: "Códigos M2000, M200A, M200B e M200C.", en: "Codes M2000, M200A, M200B and M200C." },
  { pt: "Códigos C6800, C6800A, C6800B e C680A.", en: "Codes C6800, C6800A, C6800B and C680A." },
  { pt: "Códigos PNTHA, PNTHR e PNTHC.", en: "Codes PNTHA, PNTHR and PNTHC." },
  { pt: "Códigos MPIMA e PIMA.", en: "Codes MPIMA and PIMA." },
  {
    pt: "Códigos MANUA, MGIT e SYSMX, e amostras com o código de equipamento vazio ou em branco.",
    en: "Codes MANUA, MGIT and SYSMX, and samples with an empty or blank equipment code.",
  },
];
export const equipmentLegend = (locale: Locale = "pt"): LegendItem[] => zip(EQUIPMENT_GROUPS, EQUIPMENT_TEXT, locale);
export const EQUIPMENT_LEGEND: LegendItem[] = equipmentLegend();

/** Where a "default" rejection legend is shown; only the closing "Outros" note differs. */
export type RejectionScope = "summary" | "lab" | "province";

const OTHERS_NOTE: Record<RejectionScope, Localized> = {
  summary: {
    pt: "Qualquer outro código de rejeição (por exemplo COM, INLS, FDR, REJOL e PRTLA).",
    en: "Any other rejection code (for example COM, INLS, FDR, REJOL and PRTLA).",
  },
  lab: {
    pt: "Qualquer outro código de rejeição, incluindo REJOL e PRTLA (nos cartões de laboratório contam como Outros).",
    en: "Any other rejection code, including REJOL and PRTLA (on the laboratory cards they count as Other).",
  },
  province: {
    pt: "Qualquer outro código de rejeição, incluindo REJOL e PRTLA (neste cartão contam como Outros).",
    en: "Any other rejection code, including REJOL and PRTLA (on this card they count as Other).",
  },
};

const REJECTION_COMMON: Localized[] = [
  { pt: "Códigos INS e UNS.", en: "Codes INS and UNS." },
  { pt: "Códigos RSA, NSRP e SDBSA.", en: "Codes RSA, NSRP and SDBSA." },
];
const REJECTION_TAIL: Localized[] = [
  { pt: "Código SASOB.", en: "Code SASOB." },
  { pt: "Código DUPRG.", en: "Code DUPRG." },
  { pt: "Código NAME.", en: "Code NAME." },
  { pt: "Código AM30D.", en: "Code AM30D." },
];

/**
 * Rejection reasons. "default" counts REJOL and PRTLA as Outros; "facility" (the
 * clinic by-month card) shows them as Repetir Teste and Problemas Técnicos.
 */
export function rejectionLegend(variant: "default" | "facility", scope: RejectionScope = "summary", locale: Locale = "pt"): LegendItem[] {
  if (variant === "facility") {
    return zip(
      REJECTION_REASONS,
      [
        { pt: "Códigos REPIT, SPUN2 e REJOL.", en: "Codes REPIT, SPUN2 and REJOL." },
        ...REJECTION_COMMON,
        { pt: "Códigos ERRTC, ACC, PROBT e PRTLA.", en: "Codes ERRTC, ACC, PROBT and PRTLA." },
        ...REJECTION_TAIL,
        { pt: "Qualquer outro código de rejeição.", en: "Any other rejection code." },
      ],
      locale,
    );
  }
  return zip(
    REJECTION_REASONS,
    [
      { pt: "Códigos REPIT e SPUN2.", en: "Codes REPIT and SPUN2." },
      ...REJECTION_COMMON,
      { pt: "Códigos ERRTC, ACC e PROBT.", en: "Codes ERRTC, ACC and PROBT." },
      ...REJECTION_TAIL,
      OTHERS_NOTE[scope],
    ],
    locale,
  );
}
