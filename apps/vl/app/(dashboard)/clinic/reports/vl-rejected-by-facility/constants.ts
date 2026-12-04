import type { Localized } from "@repo/design_system/i18n/locale";
import type { PatientFilters } from "@/lib/vl/patients";

export const CARD_ID = "vl-rejected-by-facility";
export const TITLE: Localized = { pt: "Amostras Rejeitadas por Província", en: "Rejected Samples by Province" };
export const ENDPOINT = "/facilities/rejected_samples_by_facility/";
export const PATIENT_FILTERS: PatientFilters = { rejected: true };
