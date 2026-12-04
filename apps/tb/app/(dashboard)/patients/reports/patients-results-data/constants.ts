import { getLastTwelveMonths } from "./actions";
import type { Localized } from "@repo/design_system/i18n/locale";

export const API_CONFIG = {
  PATIENTS_BY_FACILITY: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/patients/by_facility/`,
  PATIENTS_BY_NAME: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/patients/by_name/`,
  PATIENTS_BY_SAMPLE_TYPE: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/patients/by_sample_type/`,
  PATIENTS_BY_RESULT_TYPE: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/patients/by_result_type/`,
  TIMEOUT: 30000,
} as const;

export const DEFAULTS = {
  TIME_INTERVAL: getLastTwelveMonths(),
  SEARCH_MODE: "facility" as const,
  GENEXPERT_RESULT_TYPE: "All" as const,
  PER_PAGE: 50,
  REPORT_NAME: "Resultados de Pacientes",
  REPORT_NAME_EN: "Patient Results",
} as const;

export const SEARCH_TABS = [
  { value: "facility", label: { pt: "Por US", en: "By Facility" }, subtitlePrefix: { pt: "US", en: "Facility" } },
  { value: "name", label: { pt: "Por Nome", en: "By Name" }, subtitlePrefix: { pt: "Nome", en: "Name" } },
  { value: "sample_type", label: { pt: "Por Amostra", en: "By Sample" }, subtitlePrefix: { pt: "Amostra", en: "Sample" } },
  { value: "result_type", label: { pt: "Por Resultado", en: "By Result" }, subtitlePrefix: { pt: "Resultado", en: "Result" } },
] as const satisfies readonly { value: string; label: Localized; subtitlePrefix: Localized }[];

export const GENEXPERT_OPTIONS = [
  { value: "All", label: { pt: "Todos", en: "All" } },
  { value: "Ultra 6 Cores", label: { pt: "Ultra 6 Cores", en: "Ultra 6 Colors" } },
  { value: "XDR 10 Cores", label: { pt: "XDR 10 Cores", en: "XDR 10 Colors" } },
] as const;

export const SAMPLE_TYPE_OPTIONS = [
  { value: "sputum", label: { pt: "Escarro", en: "Sputum" } },
  { value: "feces", label: { pt: "Fezes", en: "Stool" } },
  { value: "urine", label: { pt: "Urina", en: "Urine" } },
  { value: "blood", label: { pt: "Sangue", en: "Blood" } },
] as const;

export const RESULT_TYPE_OPTIONS = [
  { value: "detected", label: { pt: "Detectado", en: "Detected" } },
  { value: "not_detected", label: { pt: "Não Detectado", en: "Not Detected" } },
  { value: "indeterminate", label: { pt: "Indeterminado", en: "Indeterminate" } },
  { value: "error", label: { pt: "Erro", en: "Error" } },
  { value: "invalid", label: { pt: "Inválido", en: "Invalid" } },
] as const;

export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;
