import type { Localized } from "@repo/design_system/i18n/locale";
import { TESTED_PATIENTS } from "@/lib/vl/patients";

export const CARD_ID = "vl-tested-by-gender-by-facility";
export const TITLE: Localized = { pt: "Amostras Testadas por Província/sexo", en: "Tested Samples by Province/sex" };
export const ENDPOINT = "/facilities/tested_samples_by_gender_by_facility/";
export const PATIENT_FILTERS = TESTED_PATIENTS;
