import type { Localized } from "@repo/design_system/i18n/locale";
import type { AgeRange } from "@/lib/vl/age";
import { TESTED_PATIENTS, type PatientFilters } from "@/lib/vl/patients";

export const CARD_ID = "vl-tested-by-age";
export const TITLE: Localized = { pt: "Amostras Testadas por idade", en: "Tested Samples by age" };
export const ENDPOINT = "/facilities/tested_samples_by_age_by_facility/";
export const patientFiltersFor = (age: AgeRange): PatientFilters => ({ ...TESTED_PATIENTS, age_range: age });
