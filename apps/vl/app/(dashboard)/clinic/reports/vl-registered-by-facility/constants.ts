import type { Localized } from "@repo/design_system/i18n/locale";
import type { PatientFilters } from "@/lib/vl/patients";

export const CARD_ID = "vl-registered-by-facility";
export const TITLE: Localized = { pt: "Amostras Registadas por Província", en: "Registered Samples by Province" };
export const ENDPOINT = "/facilities/registered_samples/";
export const PATIENT_FILTERS: PatientFilters = { date_basis: "registration" };
