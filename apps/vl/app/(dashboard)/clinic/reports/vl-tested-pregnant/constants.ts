import type { Localized } from "@repo/design_system/i18n/locale";
import { TESTED_PATIENTS, type PatientFilters } from "@/lib/vl/patients";

export const CARD_ID = "vl-tested-pregnant";
export const TITLE: Localized = { pt: "Amostras Testadas (Mulheres Grávidas)", en: "Tested Samples (Pregnant Women)" };
export const ENDPOINT = "/facilities/tested_samples_pregnant_by_facility/";
export const PATIENT_FILTERS: PatientFilters = { ...TESTED_PATIENTS, pregnant: true };
