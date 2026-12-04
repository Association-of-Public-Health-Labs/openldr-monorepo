import type { Params } from "@/lib/vl/api";
import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import type { FieldValues, SearchMode as KitSearchMode } from "@repo/design_system/lib/report/patients-search";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import { resultTypeLabels, testReasonLabels, type PatientEndpoint, type ResultType, type TestReason } from "@/lib/vl/patients";

export type SearchMode = "name" | "facility" | "result" | "reason";

export type SearchFilters = {
  firstName: string;
  surname: string;
  facility: string;
  province: string;
  district: string;
  resultType: ResultType | "";
  testReason: TestReason | "";
};

export const EMPTY_FILTERS: SearchFilters = {
  firstName: "",
  surname: "",
  facility: "",
  province: "",
  district: "",
  resultType: "",
  testReason: "",
};

export type SubmittedSearch = { endpoint: PatientEndpoint; params: Params };

type Search = SubmittedSearch | { error: string };

const optionalList = (value: string) => (value.trim() ? [value.trim()] : undefined);

export function buildSearch(mode: SearchMode, f: SearchFilters, range: DateRange, locale: Locale = "pt"): Search {
  const base = { interval_dates: intervalParam(range) };
  switch (mode) {
    case "name":
      if (!f.firstName.trim() && !f.surname.trim()) return { error: tr(locale, "Indique o nome ou o apelido.", "Enter the first name or the surname.") };
      return {
        endpoint: "by_name",
        params: { ...base, first_name: f.firstName.trim() || undefined, surname: f.surname.trim() || undefined },
      };
    case "facility":
      if (!f.facility.trim()) return { error: tr(locale, "Indique o nome da unidade sanitária.", "Enter the name of the health facility.") };
      return {
        endpoint: "by_facility",
        params: { ...base, health_facility: f.facility.trim(), province: optionalList(f.province), district: optionalList(f.district) },
      };
    case "result":
      if (!f.resultType) return { error: tr(locale, "Escolha o tipo de resultado.", "Choose the result type.") };
      return { endpoint: "by_result_type", params: { ...base, result_type: [f.resultType] } };
    case "reason":
      if (!f.testReason) return { error: tr(locale, "Escolha o motivo de teste.", "Choose the test reason.") };
      return { endpoint: "by_test_reason", params: { ...base, test_reason: [f.testReason] } };
  }
}

// Kit field values (keys = DOM ids "p-<key>") → VL filters.
const toFilters = (v: FieldValues): SearchFilters => ({
  firstName: v.first ?? "",
  surname: v.surname ?? "",
  facility: v.facility ?? "",
  province: v.province ?? "",
  district: v.district ?? "",
  resultType: (v.result ?? "") as ResultType | "",
  testReason: (v.reason ?? "") as TestReason | "",
});

const mode = (id: SearchMode, label: string, fields: KitSearchMode["fields"], locale: Locale): KitSearchMode => ({
  id,
  label,
  fields,
  build: (values, range) => buildSearch(id, toFilters(values), range, locale),
});

/** VL's four search tabs, in order, labelled in a language. */
export function searchModes(locale: Locale = "pt"): KitSearchMode[] {
  const t = (pt: string, en: string) => tr(locale, pt, en);
  const resultLabels = resultTypeLabels(locale);
  const reasonLabels = testReasonLabels(locale);
  return [
    mode(
      "name",
      t("Por Nome", "By Name"),
      [
        { kind: "text", key: "first", label: t("Nome", "First name") },
        { kind: "text", key: "surname", label: t("Apelido", "Surname") },
      ],
      locale,
    ),
    mode(
      "facility",
      t("Por US", "By Facility"),
      [
        { kind: "text", key: "facility", label: t("Unidade Sanitária (nome exacto)", "Health Facility (exact name)") },
        { kind: "text", key: "province", label: t("Província (opcional)", "Province (optional)") },
        { kind: "text", key: "district", label: t("Distrito (opcional)", "District (optional)") },
      ],
      locale,
    ),
    mode(
      "result",
      t("Por Resultado", "By Result"),
      [
        {
          kind: "select",
          key: "result",
          label: t("Resultado", "Result"),
          placeholder: t("Escolha…", "Choose…"),
          options: (Object.keys(resultLabels) as ResultType[]).map((k) => ({ value: k, label: resultLabels[k] })),
        },
      ],
      locale,
    ),
    mode(
      "reason",
      t("Por Motivo", "By Reason"),
      [
        {
          kind: "select",
          key: "reason",
          label: t("Motivo de teste", "Test reason"),
          placeholder: t("Escolha…", "Choose…"),
          options: (Object.keys(reasonLabels) as TestReason[]).map((k) => ({ value: k, label: reasonLabels[k] })),
        },
      ],
      locale,
    ),
  ];
}

/** The search tabs in Portuguese (the default). */
export const SEARCH_MODES: KitSearchMode[] = searchModes("pt");
