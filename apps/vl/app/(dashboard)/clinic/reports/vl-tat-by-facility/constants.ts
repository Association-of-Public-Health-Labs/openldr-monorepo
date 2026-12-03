import type { Localized } from "@repo/design_system/i18n/locale";
import { TESTED_PATIENTS } from "@/lib/vl/patients";

export const CARD_ID = "vl-tat-by-facility";
export const TITLE: Localized = { pt: "Tempo de Resposta por Província", en: "Turnaround Time by Province" };
export const ENDPOINT = "/facilities/tat_by_facility/";
export const PATIENT_FILTERS = TESTED_PATIENTS;
