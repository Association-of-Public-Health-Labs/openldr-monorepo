import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { vlGet, type Params } from "./api";
import type { Cell } from "@repo/design_system/lib/report/export/excel";
import {
  MAX_PER_PAGE,
  formatDateTimePt,
  patientCells,
  patientRowKey,
  text,
  type PatientColumn,
  type PatientsPage as KitPatientsPage,
} from "@repo/design_system/lib/report/patients";

export { MAX_PER_PAGE, patientRowKey };

export type PatientEndpoint = "by_name" | "by_facility" | "by_result_type" | "by_test_reason";
export type ResultType = "suppressed" | "not_suppressed";
export type TestReason = "Routine" | "Repeat" | "Suspected treatment failure" | "Reason Not Specified";

export type PatientFilters = {
  date_basis?: "registration" | "analysis";
  result_type?: ResultType[];
  test_reason?: TestReason[];
  pregnant?: boolean;
  breastfeeding?: boolean;
  rejected?: boolean;
  age_range?: [number, number];
};

/** Fields of hiv/vl/patients rows used by the app (the API sends more). */
export type PatientRow = {
  request_id: string | null;
  first_name?: string | null;
  last_name?: string | null;
  nid?: string | null;
  age_in_years?: number | null;
  sex_code?: string | null;
  phone?: string | null;
  province?: string | null;
  district?: string | null;
  health_facility?: string | null;
  specimen_datetime?: string | null;
  registered_datetime?: string | null;
  analysis_datetime?: string | null;
  authorised_datetime?: string | null;
  final_result?: string | null;
  viral_load_result_category?: string | null;
  reason_for_test?: string | null;
};

export type PatientsPage = KitPatientsPage<PatientRow>;

const RESULT_TYPE_EN: Record<ResultType, string> = {
  suppressed: "VL < 1000 (suppressed)",
  not_suppressed: "VL > 1000 (unsuppressed)",
};

const TEST_REASON_EN: Record<TestReason, string> = {
  Routine: "Routine",
  Repeat: "Repeat",
  "Suspected treatment failure": "Suspected treatment failure",
  "Reason Not Specified": "Reason not specified",
};

export const RESULT_TYPE_LABEL: Record<ResultType, string> = {
  suppressed: "CV < 1000 (suprimida)",
  not_suppressed: "CV > 1000 (não suprimida)",
};

export const TEST_REASON_LABEL: Record<TestReason, string> = {
  Routine: "Rotina",
  Repeat: "Repetição",
  "Suspected treatment failure": "Suspeita de falha terapêutica",
  "Reason Not Specified": "Motivo não preenchido",
};

/** Result-type labels in a language. */
export const resultTypeLabels = (locale: Locale = "pt"): Record<ResultType, string> =>
  locale === "en" ? RESULT_TYPE_EN : RESULT_TYPE_LABEL;

/** Test-reason labels in a language. */
export const testReasonLabels = (locale: Locale = "pt"): Record<TestReason, string> =>
  locale === "en" ? TEST_REASON_EN : TEST_REASON_LABEL;

export function patientFilterParams(filters: PatientFilters): Params {
  const params: Params = {};
  if (filters.date_basis) params.date_basis = filters.date_basis;
  if (filters.result_type?.length) params.result_type = filters.result_type;
  if (filters.pregnant) params.pregnant = "true";
  if (filters.breastfeeding) params.breastfeeding = "true";
  if (filters.rejected) params.rejected = "true";
  if (filters.age_range) params.age_range = `${filters.age_range[0]},${filters.age_range[1]}`;
  if (filters.test_reason?.length) params.test_reason = filters.test_reason;
  return params;
}

export const fetchPatients = (
  endpoint: PatientEndpoint,
  params: Params,
  page: number,
  perPage: number,
  token: string | null,
): Promise<PatientsPage> =>
  vlGet<PatientsPage>(
    `/patients/${endpoint}/`,
    { ...params, page, per_page: Math.min(perPage, MAX_PER_PAGE) },
    token,
  );

const date = (v: unknown): string => formatDateTimePt(v as string | null | undefined);

/** Patient list columns, in the legacy Excel order, labelled in a language. */
function buildPatientColumns(locale: Locale): PatientColumn[] {
  const suppressed = tr(locale, "CV Suprimida", "VL Suppressed");
  const notSuppressed = tr(locale, "CV Não Suprimida", "VL Unsuppressed");
  const suppressionLabel = (category: string | null | undefined): string =>
    category === "Suppressed" ? suppressed : category === "Not Suppressed" ? notSuppressed : "";
  const reasons = testReasonLabels(locale);
  return [
    { key: "first_name", label: tr(locale, "Nome", "First name"), format: text },
    { key: "last_name", label: tr(locale, "Apelido", "Surname"), format: text },
    { key: "nid", label: "NID", format: text },
    { key: "age_in_years", label: tr(locale, "Idade", "Age") },
    { key: "sex_code", label: tr(locale, "Sexo", "Sex"), format: text },
    { key: "phone", label: tr(locale, "Contacto", "Contact"), format: text },
    { key: "province", label: tr(locale, "Província", "Province"), format: text },
    { key: "district", label: tr(locale, "Distrito", "District"), format: text },
    { key: "health_facility", label: tr(locale, "Unidade Sanitária", "Health Facility"), format: text },
    { key: "specimen_datetime", label: tr(locale, "Data de Colheita", "Collection Date"), format: date },
    { key: "registered_datetime", label: tr(locale, "Data de Registo", "Registration Date"), format: date },
    { key: "analysis_datetime", label: tr(locale, "Data de Análise", "Analysis Date"), format: date },
    { key: "authorised_datetime", label: tr(locale, "Data de Validação", "Validation Date"), format: date },
    { key: "final_result", label: tr(locale, "Resultado Final", "Final Result"), format: text },
    {
      key: "viral_load_result_category",
      label: tr(locale, "Supressão Viral", "Viral Suppression"),
      format: (v) => suppressionLabel(v as string | null | undefined),
      badge: (label) => (label === suppressed ? "good" : "bad"),
    },
    {
      key: "reason_for_test",
      label: tr(locale, "Motivo de Teste", "Test Reason"),
      format: (v) => (v ? reasons[v as TestReason] ?? String(v) : ""),
    },
  ];
}

/** Patient list columns in Portuguese (the default). */
export const PATIENT_COLUMNS: PatientColumn[] = buildPatientColumns("pt");

const COLUMNS_BY_LOCALE: Record<Locale, PatientColumn[]> = { pt: PATIENT_COLUMNS, en: buildPatientColumns("en") };

/** Patient list columns in a language (the same array per language, so props stay stable). */
export const patientColumns = (locale: Locale = "pt"): PatientColumn[] => COLUMNS_BY_LOCALE[locale] ?? PATIENT_COLUMNS;

export const PATIENT_HEADERS = PATIENT_COLUMNS.map((c) => c.label);

/** Patient list headers in a language (Excel export). */
export const patientHeaders = (locale: Locale = "pt"): string[] => patientColumns(locale).map((c) => c.label);

/** One patient as Excel cells. Pass the locale explicitly (never as a map callback: the index would land in it). */
export const patientToRow = (p: PatientRow, locale: Locale = "pt"): Cell[] => patientCells(patientColumns(locale), p);

/** Tested-type drill-downs: analysis-date window, rows with a result (legacy "ViralLoadResultCategory IS NOT NULL"). */
export const TESTED_PATIENTS: PatientFilters = {
  date_basis: "analysis",
  result_type: ["suppressed", "not_suppressed"],
};
