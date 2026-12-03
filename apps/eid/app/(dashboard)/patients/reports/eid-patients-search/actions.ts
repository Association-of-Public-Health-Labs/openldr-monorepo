import { intervalParam, type DateRange } from "@repo/design_system/lib/report/dates";
import type { Field, FieldValues, SearchMode } from "@repo/design_system/lib/report/patients-search";
import { tr, type Locale } from "@repo/design_system/i18n/locale";
import type { Params } from "@/lib/eid/api";

export const RESULT_TYPE_LABEL = {
  positive: "Positivo",
  negative: "Negativo",
  indeterminate: "Indeterminado",
  rejected: "Rejeitada",
  pending: "Pendente",
} as const;

export const RESULT_TYPE_LABEL_EN: Record<keyof typeof RESULT_TYPE_LABEL, string> = {
  positive: "Positive",
  negative: "Negative",
  indeterminate: "Indeterminate",
  rejected: "Rejected",
  pending: "Pending",
};

type ResultType = keyof typeof RESULT_TYPE_LABEL;

const optionalList = (value: string | undefined) => (value?.trim() ? [value.trim()] : undefined);

// Shared by every mode: the same key means the same value across tabs.
const dateBasisField = (t: (pt: string, en: string) => string): Field => ({
  kind: "select",
  key: "date_basis",
  label: t("Data de referência", "Reference date"),
  defaultValue: "",
  options: [
    { value: "", label: t("Registo", "Registration") },
    { value: "analysis", label: t("Análise", "Analysis") },
  ],
});

/** interval_dates, plus date_basis only for Análise (Registo is the API default). */
const baseParams = (v: FieldValues, range: DateRange): Params => ({
  interval_dates: intervalParam(range),
  ...(v.date_basis === "analysis" ? { date_basis: "analysis" } : {}),
});

/** EID's three search tabs, in order, in `locale` (labels and messages only; keys and values never change). */
export function searchModes(locale: Locale = "pt"): SearchMode[] {
  const t = (pt: string, en: string) => tr(locale, pt, en);
  const DATE_BASIS_FIELD = dateBasisField(t);
  return [
    {
      id: "name",
      label: t("Por Nome", "By Name"),
      fields: [{ kind: "text", key: "name", label: t("Nome", "Name") }, DATE_BASIS_FIELD],
      build: (v, range) => {
        const name = (v.name ?? "").trim();
        if (!name) return { error: t("Indique o nome.", "Enter the name.") };
        return { endpoint: "by_name", params: { ...baseParams(v, range), name } };
      },
    },
    {
      id: "facility",
      label: t("Por US", "By HF"),
      fields: [
        { kind: "text", key: "facility", label: t("Unidade Sanitária (nome exacto)", "Health Facility (exact name)") },
        { kind: "text", key: "province", label: t("Província (opcional)", "Province (optional)") },
        { kind: "text", key: "district", label: t("Distrito (opcional)", "District (optional)") },
        {
          kind: "select",
          key: "lab_type",
          label: t("Tipo de laboratório", "Laboratory type"),
          defaultValue: "",
          options: [
            { value: "", label: t("Todos", "All") },
            { value: "conventional", label: t("Convencional", "Conventional") },
            { value: "poc", label: "PoC" },
          ],
        },
        DATE_BASIS_FIELD,
      ],
      build: (v, range) => {
        const facility = (v.facility ?? "").trim();
        if (!facility) return { error: t("Indique o nome da unidade sanitária.", "Enter the name of the health facility.") };
        return {
          endpoint: "by_facility",
          params: {
            ...baseParams(v, range),
            health_facility: facility,
            province: optionalList(v.province),
            district: optionalList(v.district),
            ...(v.lab_type ? { lab_type: v.lab_type } : {}),
          },
        };
      },
    },
    {
      id: "result",
      label: t("Por Resultado", "By Result"),
      fields: [
        {
          kind: "select",
          key: "result",
          label: t("Resultado", "Result"),
          placeholder: t("Escolha…", "Choose…"),
          options: (Object.keys(RESULT_TYPE_LABEL) as ResultType[]).map((k) => ({
            value: k,
            label: t(RESULT_TYPE_LABEL[k], RESULT_TYPE_LABEL_EN[k]),
          })),
        },
        DATE_BASIS_FIELD,
      ],
      build: (v, range) => {
        if (!v.result) return { error: t("Escolha o tipo de resultado.", "Choose the result type.") };
        return { endpoint: "by_result_type", params: { ...baseParams(v, range), result_type: [v.result] } };
      },
    },
  ];
}

export const SEARCH_MODES: SearchMode[] = searchModes();
