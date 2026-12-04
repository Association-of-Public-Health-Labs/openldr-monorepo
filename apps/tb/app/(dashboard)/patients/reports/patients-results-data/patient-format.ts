import { INTL_LOCALE, tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";

// Portuguese (and English) labels for the values the patients API returns as stored in the LIMS (mostly English).
// The groups follow the API's FINAL_RESULT_*_VALUES lists (api_openldr_python/utilities/utils.py).

export type ResultTone = "detected" | "not_detected" | "indeterminate" | "error" | "invalid" | "other";

export type ResultLabel = { label: string; tone: ResultTone };

const RESULTS: Record<string, { label: Localized; tone: ResultTone }> = {
  // Detected
  "detected": { label: { pt: "MTB Detectado", en: "MTB Detected" }, tone: "detected" },
  "mtb detected": { label: { pt: "MTB Detectado", en: "MTB Detected" }, tone: "detected" },
  "mtb detected hi": { label: { pt: "MTB Detectado Alto", en: "MTB Detected High" }, tone: "detected" },
  "mtb detected high": { label: { pt: "MTB Detectado Alto", en: "MTB Detected High" }, tone: "detected" },
  "mtb detected medium": { label: { pt: "MTB Detectado Médio", en: "MTB Detected Medium" }, tone: "detected" },
  "mtb detected low": { label: { pt: "MTB Detectado Baixo", en: "MTB Detected Low" }, tone: "detected" },
  "mtb detected very low": { label: { pt: "MTB Detectado Muito Baixo", en: "MTB Detected Very Low" }, tone: "detected" },
  "mtb detected muito baixo": { label: { pt: "MTB Detectado Muito Baixo", en: "MTB Detected Very Low" }, tone: "detected" },
  "mtb detectado alto": { label: { pt: "MTB Detectado Alto", en: "MTB Detected High" }, tone: "detected" },
  "mtb detectado medio": { label: { pt: "MTB Detectado Médio", en: "MTB Detected Medium" }, tone: "detected" },
  "mtb detectado baixo": { label: { pt: "MTB Detectado Baixo", en: "MTB Detected Low" }, tone: "detected" },
  "mtb detectado muito baixo": { label: { pt: "MTB Detectado Muito Baixo", en: "MTB Detected Very Low" }, tone: "detected" },
  "mtb detectado baixissimo": { label: { pt: "MTB Detectado Baixíssimo", en: "MTB Detected Very Very Low" }, tone: "detected" },
  "traços de mtb detectados": { label: { pt: "Traços de MTB Detectados", en: "MTB Trace Detected" }, tone: "detected" },
  "trace": { label: { pt: "Traços de MTB Detectados", en: "MTB Trace Detected" }, tone: "detected" },
  // Not detected
  "not detected": { label: { pt: "MTB Não Detectado", en: "MTB Not Detected" }, tone: "not_detected" },
  "mtb not detected": { label: { pt: "MTB Não Detectado", en: "MTB Not Detected" }, tone: "not_detected" },
  "ndet": { label: { pt: "MTB Não Detectado", en: "MTB Not Detected" }, tone: "not_detected" },
  "micobacterias não tb": { label: { pt: "Micobactérias Não TB", en: "Non-TB Mycobacteria" }, tone: "not_detected" },
  "micno": { label: { pt: "Micobactérias Não TB", en: "Non-TB Mycobacteria" }, tone: "not_detected" },
  "amk resistance not detected": { label: { pt: "Resistência à AMK Não Detectada", en: "AMK Resistance Not Detected" }, tone: "not_detected" },
  "cap resistance not detected": { label: { pt: "Resistência à CAP Não Detectada", en: "CAP Resistance Not Detected" }, tone: "not_detected" },
  // Indeterminate
  "indeterminate": { label: { pt: "Indeterminado", en: "Indeterminate" }, tone: "indeterminate" },
  "mtb indeterminate": { label: { pt: "MTB Indeterminado", en: "MTB Indeterminate" }, tone: "indeterminate" },
  "resistance indeterminate": { label: { pt: "Resistência Indeterminada", en: "Resistance Indeterminate" }, tone: "indeterminate" },
  "rif resistance indeterminate": { label: { pt: "Resistência à RIF Indeterminada", en: "RIF Resistance Indeterminate" }, tone: "indeterminate" },
  // Errors
  "error": { label: { pt: "Erro", en: "Error" }, tone: "error" },
  "no result": { label: { pt: "Sem Resultado", en: "No Result" }, tone: "error" },
  "nores": { label: { pt: "Sem Resultado", en: "No Result" }, tone: "error" },
  "not applicable": { label: { pt: "Não Aplicável", en: "Not Applicable" }, tone: "error" },
  "insufficient sample": { label: { pt: "Amostra Insuficiente", en: "Insufficient Sample" }, tone: "error" },
  "ins": { label: { pt: "Amostra Insuficiente", en: "Insufficient Sample" }, tone: "error" },
  "instrument out of order": { label: { pt: "Equipamento Avariado", en: "Instrument Out of Order" }, tone: "error" },
  // Invalid
  "invalid": { label: { pt: "Inválido", en: "Invalid" }, tone: "invalid" },
  "invalido": { label: { pt: "Inválido", en: "Invalid" }, tone: "invalid" },
  "inválido": { label: { pt: "Inválido", en: "Invalid" }, tone: "invalid" },
  "not viscous/watery": { label: { pt: "Amostra Aquosa / Pouco Viscosa", en: "Watery / Not Viscous Sample" }, tone: "invalid" },
  "very viscous": { label: { pt: "Amostra Muito Viscosa", en: "Very Viscous Sample" }, tone: "invalid" },
};

/** "MTB Not Detected" → "MTB Não Detectado"; an unknown value is shown as it comes. */
export function resultLabel(value: string | null | undefined, locale: Locale = "pt"): ResultLabel {
  if (!value) return { label: "", tone: "other" };
  const known = RESULTS[value.trim().toLowerCase()];
  return known ? { label: tr(locale, known.label), tone: known.tone } : { label: value, tone: "other" };
}

const SEX: Record<string, Localized> = {
  M: { pt: "Masculino", en: "Male" },
  F: { pt: "Feminino", en: "Female" },
  U: { pt: "Desconhecido", en: "Unknown" },
};

export function sexLabel(code: string | null | undefined, locale: Locale = "pt"): string {
  if (!code) return "";
  const known = SEX[code.trim().toUpperCase()];
  return known ? tr(locale, known) : code;
}

/** Dates in the table and the Excel file: 03/10/2026 (dd/mm/yyyy in both languages). */
export function formatDay(iso: string | null | undefined, locale: Locale = "pt"): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(INTL_LOCALE[locale]);
}
